import type { VercelRequest, VercelResponse } from '@vercel/node'
import { randomInt } from 'node:crypto'
import { constantTimeEqual, hashCode, newId } from '../_lib/crypto'
import { adminKey, INTAKE_BUCKET } from '../_lib/env'
import { clampText, json, methodNotAllowed, readBody } from '../_lib/http'
import { serviceClient } from '../_lib/supabase'

const APPLICATION_STATUSES = [
  'INVITED',
  'IN_PROGRESS',
  'SUBMITTED',
  'REVIEWING',
  'ACCEPTED',
  'DECLINED',
  'ACTIVE',
  'COMPLETED',
]

/** Omits I, O, 0, and 1 so a code can be read aloud or copied from a message. */
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

function generateCode(): string {
  let body = ''
  for (let i = 0; i < 8; i += 1) {
    body += CODE_ALPHABET[randomInt(0, CODE_ALPHABET.length)]
  }
  return `WCG-ENT-${body.slice(0, 4)}-${body.slice(4)}`
}

/**
 * Admin auth is a single server-side secret compared in constant time. The OS
 * session is client-side and therefore cannot be trusted to protect private
 * artist submissions — this key is checked on the server for every request.
 */
function isAuthorized(req: VercelRequest): boolean {
  const expected = adminKey()
  if (!expected) return false
  const provided = req.headers['x-wcg-admin-key']
  if (typeof provided !== 'string') return false
  return constantTimeEqual(provided, expected)
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (!isAuthorized(req)) {
    // Deliberately identical whether the key is wrong or unset.
    return json(res, 401, { error: 'unauthorized' })
  }

  const supabase = serviceClient()
  if (!supabase) {
    return json(res, 503, {
      error: 'store_not_configured',
      message: 'Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to use the Entertainment admin.',
    })
  }

  /* --------------------------------------------------------------- GET */
  if (req.method === 'GET') {
    const resource = typeof req.query.resource === 'string' ? req.query.resource : 'applications'
    const id = typeof req.query.id === 'string' ? req.query.id : undefined

    if (resource === 'codes') {
      const { data, error } = await supabase
        .from('ent_access_codes')
        .select('id, label, status, artist_name, notes, created_at, expires_at, use_count, max_uses, last_used_at')
        .order('created_at', { ascending: false })

      if (error) return json(res, 503, { error: 'load_failed' })
      // code_hash is never selected, so no code material can leave the server.
      return json(res, 200, { codes: data ?? [] })
    }

    if (resource === 'applications' && id) {
      const { data, error } = await supabase
        .from('ent_artist_applications')
        .select('*')
        .eq('id', id)
        .maybeSingle()

      if (error) return json(res, 503, { error: 'load_failed' })
      if (!data) return json(res, 404, { error: 'not_found' })

      // Private bucket: mint short-lived signed URLs so the reviewer can open
      // attachments without the bucket ever becoming public.
      const assets = Array.isArray(data.uploaded_assets) ? data.uploaded_assets : []
      const signed = await Promise.all(
        assets.map(async (asset: { path: string; label?: string }) => {
          const { data: url } = await supabase.storage
            .from(INTAKE_BUCKET)
            .createSignedUrl(asset.path, 60 * 10)
          return { ...asset, signedUrl: url?.signedUrl ?? null }
        })
      )

      return json(res, 200, { application: { ...data, uploaded_assets: signed } })
    }

    if (resource === 'applications') {
      const { data, error } = await supabase
        .from('ent_artist_applications')
        .select(
          'id, artist_name, email, location, status, current_chapter, case_study_consent, created_at, updated_at, submitted_at'
        )
        .order('updated_at', { ascending: false })

      if (error) return json(res, 503, { error: 'load_failed' })
      return json(res, 200, { applications: data ?? [] })
    }

    if (resource === 'talent') {
      const { data, error } = await supabase
        .from('ent_talent')
        .select('*')
        .order('updated_at', { ascending: false })
      if (error) return json(res, 503, { error: 'load_failed' })
      return json(res, 200, { talent: data ?? [] })
    }

    if (resource === 'projects') {
      const { data, error } = await supabase
        .from('ent_projects')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) return json(res, 503, { error: 'load_failed' })
      return json(res, 200, { projects: data ?? [] })
    }

    return json(res, 400, { error: 'unknown_resource' })
  }

  /* -------------------------------------------------------------- POST */
  if (req.method === 'POST') {
    const body = readBody<Record<string, unknown>>(req)
    const action = typeof body.action === 'string' ? body.action : ''

    if (action === 'create-code') {
      const code = generateCode()
      const maxUses =
        typeof body.maxUses === 'number' && body.maxUses > 0 ? Math.floor(body.maxUses) : 1
      const expiresAt = typeof body.expiresAt === 'string' && body.expiresAt ? body.expiresAt : null

      const { error } = await supabase.from('ent_access_codes').insert({
        id: newId('code'),
        label: clampText(body.label, 120) || 'Invitation',
        code_hash: hashCode(code),
        status: 'active',
        artist_name: clampText(body.artistName, 200) || null,
        notes: clampText(body.notes, 1000) || null,
        max_uses: maxUses,
        expires_at: expiresAt,
      })

      if (error) return json(res, 503, { error: 'create_failed' })

      // The only time the plaintext exists outside the invitation. It is not
      // stored anywhere and cannot be retrieved again.
      return json(res, 200, { code, oneTimeDisplay: true })
    }

    if (action === 'revoke-code') {
      const id = typeof body.id === 'string' ? body.id : ''
      if (!id) return json(res, 400, { error: 'missing_id' })
      const { error } = await supabase
        .from('ent_access_codes')
        .update({ status: 'revoked' })
        .eq('id', id)
      if (error) return json(res, 503, { error: 'update_failed' })
      return json(res, 200, { revoked: true })
    }

    if (action === 'reactivate-code') {
      const id = typeof body.id === 'string' ? body.id : ''
      if (!id) return json(res, 400, { error: 'missing_id' })
      const { error } = await supabase
        .from('ent_access_codes')
        .update({ status: 'active' })
        .eq('id', id)
      if (error) return json(res, 503, { error: 'update_failed' })
      return json(res, 200, { reactivated: true })
    }

    if (action === 'set-application-status') {
      const id = typeof body.id === 'string' ? body.id : ''
      const status = typeof body.status === 'string' ? body.status : ''
      if (!id || !APPLICATION_STATUSES.includes(status)) {
        return json(res, 400, { error: 'invalid_request' })
      }
      const { error } = await supabase
        .from('ent_artist_applications')
        .update({
          status,
          reviewed_at: new Date().toISOString(),
          ...(typeof body.internalNotes === 'string'
            ? { internal_notes: clampText(body.internalNotes, 4000) }
            : {}),
        })
        .eq('id', id)
      if (error) return json(res, 503, { error: 'update_failed' })
      return json(res, 200, { updated: true })
    }

    return json(res, 400, { error: 'unknown_action' })
  }

  return methodNotAllowed(res, ['GET', 'POST'])
}

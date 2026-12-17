import type { VercelRequest, VercelResponse } from '@vercel/node'
import { newId } from '../_lib/crypto'
import { INTAKE_BUCKET } from '../_lib/env'
import { clampText, json, methodNotAllowed, readBody, requireSession } from '../_lib/http'
import { serviceClient } from '../_lib/supabase'

const MAX_BYTES = 25 * 1024 * 1024
const MAX_ASSETS_PER_APPLICATION = 40

const ALLOWED_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
  'image/heic',
  'image/avif',
  'application/pdf',
  'audio/mpeg',
  'audio/wav',
  'audio/mp4',
  'audio/aac',
  'audio/ogg',
  'audio/flac',
  'video/mp4',
  'video/webm',
  'video/quicktime',
])

interface StoredAsset {
  id: string
  label: string
  path: string
  sizeLabel: string
  contentType: string
  uploadedAt: string
}

function safeFileName(input: string): string {
  const trimmed = input.trim().slice(-120)
  const cleaned = trimmed.replace(/[^a-zA-Z0-9._-]/g, '_').replace(/_{2,}/g, '_')
  return cleaned.length > 0 ? cleaned : 'upload'
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/**
 * Uploads never pass through this function — the file itself would blow the
 * serverless body limit. Instead we mint a short-lived signed upload URL scoped
 * to a path inside the application's own folder, and the browser PUTs directly
 * to Supabase Storage. The bucket is private with no anon policies, so a signed
 * URL is the only way in and it cannot be pointed at another application.
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  const session = requireSession(req)
  if (!session) {
    return json(res, 401, { error: 'session_invalid' })
  }

  const supabase = serviceClient()
  if (!supabase || session.cid === 'env') {
    return json(res, 503, {
      error: 'store_not_configured',
      message: 'Uploads require Supabase storage to be configured.',
    })
  }

  /* ------------------------------------------------- POST: mint a URL */
  if (req.method === 'POST') {
    const body = readBody<{ fileName?: unknown; contentType?: unknown; size?: unknown }>(req)

    const contentType = typeof body.contentType === 'string' ? body.contentType : ''
    const size = typeof body.size === 'number' ? body.size : -1
    const fileName = typeof body.fileName === 'string' ? body.fileName : ''

    if (!ALLOWED_TYPES.has(contentType)) {
      return json(res, 415, {
        error: 'unsupported_type',
        message: 'Images, PDFs, audio, and video files are accepted.',
      })
    }
    if (size <= 0 || size > MAX_BYTES) {
      return json(res, 413, {
        error: 'file_too_large',
        message: 'Files must be under 25 MB.',
      })
    }

    const { data: application } = await supabase
      .from('ent_artist_applications')
      .select('uploaded_assets')
      .eq('id', session.aid)
      .maybeSingle<{ uploaded_assets: StoredAsset[] }>()

    if (!application) return json(res, 404, { error: 'not_found' })
    if ((application.uploaded_assets ?? []).length >= MAX_ASSETS_PER_APPLICATION) {
      return json(res, 409, {
        error: 'too_many_files',
        message: `A maximum of ${MAX_ASSETS_PER_APPLICATION} files can be attached.`,
      })
    }

    // Path is derived from the session, not from client input, so a caller
    // cannot write into another artist's folder.
    const path = `applications/${session.aid}/${Date.now()}_${safeFileName(fileName)}`

    const { data, error } = await supabase.storage
      .from(INTAKE_BUCKET)
      .createSignedUploadUrl(path)

    if (error || !data) {
      return json(res, 503, { error: 'upload_unavailable' })
    }

    return json(res, 200, {
      path: data.path,
      token: data.token,
      sizeLabel: formatSize(size),
    })
  }

  /* ------------------------------- PUT: register a completed upload */
  if (req.method === 'PUT') {
    const body = readBody<{
      path?: unknown
      label?: unknown
      sizeLabel?: unknown
      contentType?: unknown
    }>(req)

    const path = typeof body.path === 'string' ? body.path : ''
    const expectedPrefix = `applications/${session.aid}/`
    if (!path.startsWith(expectedPrefix)) {
      return json(res, 400, { error: 'invalid_path' })
    }

    const { data: application } = await supabase
      .from('ent_artist_applications')
      .select('uploaded_assets, status')
      .eq('id', session.aid)
      .maybeSingle<{ uploaded_assets: StoredAsset[]; status: string }>()

    if (!application) return json(res, 404, { error: 'not_found' })

    const existing = application.uploaded_assets ?? []
    if (existing.some((asset) => asset.path === path)) {
      return json(res, 200, { assets: existing })
    }

    const asset: StoredAsset = {
      id: newId('asset'),
      label: clampText(body.label, 200) || path.split('/').pop() || 'Upload',
      path,
      sizeLabel: clampText(body.sizeLabel, 24),
      contentType: clampText(body.contentType, 120),
      uploadedAt: new Date().toISOString(),
    }

    const assets = [...existing, asset]
    const { error } = await supabase
      .from('ent_artist_applications')
      .update({ uploaded_assets: assets, updated_at: new Date().toISOString() })
      .eq('id', session.aid)

    if (error) return json(res, 503, { error: 'register_failed' })
    return json(res, 200, { assets })
  }

  /* -------------------------------------------- DELETE: remove a file */
  if (req.method === 'DELETE') {
    const body = readBody<{ path?: unknown }>(req)
    const path = typeof body.path === 'string' ? body.path : ''
    if (!path.startsWith(`applications/${session.aid}/`)) {
      return json(res, 400, { error: 'invalid_path' })
    }

    const { data: application } = await supabase
      .from('ent_artist_applications')
      .select('uploaded_assets')
      .eq('id', session.aid)
      .maybeSingle<{ uploaded_assets: StoredAsset[] }>()

    if (!application) return json(res, 404, { error: 'not_found' })

    const assets = (application.uploaded_assets ?? []).filter((asset) => asset.path !== path)
    await supabase.storage.from(INTAKE_BUCKET).remove([path])
    await supabase
      .from('ent_artist_applications')
      .update({ uploaded_assets: assets, updated_at: new Date().toISOString() })
      .eq('id', session.aid)

    return json(res, 200, { assets })
  }

  return methodNotAllowed(res, ['POST', 'PUT', 'DELETE'])
}

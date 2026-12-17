import type { VercelRequest, VercelResponse } from '@vercel/node'
import { constantTimeEqual, createSessionToken, hashCode, newId, normalizeCode } from '../_lib/crypto'
import { envAccessCodes } from '../_lib/env'
import { clientIp, json, methodNotAllowed, readBody } from '../_lib/http'
import { checkRateLimit, denyDelay, recordAttempt } from '../_lib/rate-limit'
import { serviceClient } from '../_lib/supabase'

/**
 * Statuses that mean the intake is finished and must not be reopened for
 * editing. The artist can still see a confirmation.
 */
const CLOSED_STATUSES = ['SUBMITTED', 'REVIEWING', 'ACCEPTED', 'DECLINED', 'ACTIVE', 'COMPLETED']

interface AccessCodeRow {
  id: string
  status: string
  expires_at: string | null
  use_count: number
  max_uses: number
}

interface ApplicationRow {
  id: string
  status: string
  current_chapter: number
  answers: Record<string, string | string[]>
  uploaded_assets: unknown[]
  case_study_consent: boolean
}

/**
 * A single generic failure response. The client is never told whether a code
 * does not exist, has expired, has been revoked, or is used up — all four look
 * identical, so the endpoint cannot be used to enumerate or probe codes.
 */
function deny(res: VercelResponse): void {
  json(res, 401, { error: 'access_denied' })
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return methodNotAllowed(res, ['POST'])
  }

  const body = readBody<{ code?: unknown }>(req)
  const submitted = typeof body.code === 'string' ? body.code : ''

  const limit = await checkRateLimit(clientIp(req))
  if (!limit.allowed) {
    await recordAttempt(limit.ipHash, 'throttled')
    res.setHeader('Retry-After', String(limit.retryAfter ?? 900))
    return json(res, 429, { error: 'too_many_attempts' })
  }

  if (normalizeCode(submitted).length < 4) {
    await denyDelay()
    await recordAttempt(limit.ipHash, 'denied')
    return deny(res)
  }

  let codeHash: string
  try {
    codeHash = hashCode(submitted)
  } catch {
    // Missing server secret. Fail closed and say nothing useful.
    return json(res, 503, { error: 'access_unavailable' })
  }

  const supabase = serviceClient()

  /* --------------------------------------------------------------- */
  /* Database-backed codes (the real path)                            */
  /* --------------------------------------------------------------- */
  if (supabase) {
    const { data: code, error } = await supabase
      .from('ent_access_codes')
      .select('id, status, expires_at, use_count, max_uses')
      .eq('code_hash', codeHash)
      .maybeSingle<AccessCodeRow>()

    if (error) {
      return json(res, 503, { error: 'access_unavailable' })
    }

    if (!code) {
      await denyDelay()
      await recordAttempt(limit.ipHash, 'denied')
      return deny(res)
    }

    const expired = code.expires_at !== null && new Date(code.expires_at).getTime() < Date.now()
    const exhausted = code.use_count >= code.max_uses

    if (code.status !== 'active' || expired || exhausted) {
      // Keep the record accurate for the admin table, then deny identically.
      if (code.status === 'active' && (expired || exhausted)) {
        await supabase
          .from('ent_access_codes')
          .update({ status: expired ? 'expired' : 'exhausted' })
          .eq('id', code.id)
      }
      await denyDelay()
      await recordAttempt(limit.ipHash, 'denied', code.id)
      return deny(res)
    }

    // Resume an existing application before creating a new one, so reopening an
    // invitation does not consume another use or lose a draft.
    const { data: existing } = await supabase
      .from('ent_artist_applications')
      .select('id, status, current_chapter, answers, uploaded_assets, case_study_consent')
      .eq('access_code_id', code.id)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle<ApplicationRow>()

    let application = existing

    if (!application) {
      const id = newId('app')
      const { data: created, error: createError } = await supabase
        .from('ent_artist_applications')
        .insert({ id, access_code_id: code.id, status: 'IN_PROGRESS' })
        .select('id, status, current_chapter, answers, uploaded_assets, case_study_consent')
        .single<ApplicationRow>()

      if (createError || !created) {
        return json(res, 503, { error: 'access_unavailable' })
      }
      application = created

      await supabase
        .from('ent_access_codes')
        .update({ use_count: code.use_count + 1, last_used_at: new Date().toISOString() })
        .eq('id', code.id)
    } else {
      await supabase
        .from('ent_access_codes')
        .update({ last_used_at: new Date().toISOString() })
        .eq('id', code.id)
    }

    const { token, expiresAt } = createSessionToken(application.id, code.id)
    await recordAttempt(limit.ipHash, 'granted', code.id)

    return json(res, 200, {
      token,
      expiresAt,
      persistence: 'server',
      application: {
        id: application.id,
        status: application.status,
        currentChapter: application.current_chapter ?? 0,
        answers: application.answers ?? {},
        uploadedAssets: application.uploaded_assets ?? [],
        caseStudyConsent: application.case_study_consent ?? false,
        locked: CLOSED_STATUSES.includes(application.status),
      },
    })
  }

  /* --------------------------------------------------------------- */
  /* Env-only fallback for deployments without a database yet.        */
  /* Codes still never reach the client; drafts stay in the browser.  */
  /* --------------------------------------------------------------- */
  const candidates = envAccessCodes()
  const matched = candidates.some((candidate) => constantTimeEqual(hashCode(candidate), codeHash))

  if (!matched) {
    await denyDelay()
    await recordAttempt(limit.ipHash, 'denied')
    return deny(res)
  }

  const { token, expiresAt } = createSessionToken(`local_${codeHash.slice(0, 16)}`, 'env')
  await recordAttempt(limit.ipHash, 'granted')

  return json(res, 200, {
    token,
    expiresAt,
    persistence: 'local',
    application: {
      id: `local_${codeHash.slice(0, 16)}`,
      status: 'IN_PROGRESS',
      currentChapter: 0,
      answers: {},
      uploadedAssets: [],
      caseStudyConsent: false,
      locked: false,
    },
  })
}

import { supabase } from '../os/supabase/client'
import type { IntakeAnswers, IntakeSession } from './draftStore'
import type { UploadedAsset } from '../content/entertainment/types'

const INTAKE_BUCKET = 'entertainment-intake'

export interface ApplicationState {
  id: string
  status: string
  currentChapter: number
  answers: IntakeAnswers
  uploadedAssets: UploadedAsset[]
  caseStudyConsent: boolean
  locked: boolean
  updatedAt?: string
  submittedAt?: string
}

export type AccessResult =
  | { ok: true; session: IntakeSession; application: ApplicationState }
  | { ok: false; reason: 'denied' | 'throttled' | 'unavailable'; retryAfter?: number }

async function parseJson(response: Response): Promise<Record<string, unknown>> {
  try {
    return (await response.json()) as Record<string, unknown>
  } catch {
    return {}
  }
}

/**
 * Submits a code for server-side validation. No code material, valid or
 * otherwise, exists in the client bundle — this is the only way to find out.
 */
export async function requestAccess(code: string): Promise<AccessResult> {
  let response: Response
  try {
    response = await fetch('/api/entertainment/access', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    })
  } catch {
    return { ok: false, reason: 'unavailable' }
  }

  if (response.status === 429) {
    const retryAfter = Number(response.headers.get('Retry-After') ?? '900')
    return { ok: false, reason: 'throttled', retryAfter }
  }
  if (response.status === 401) {
    return { ok: false, reason: 'denied' }
  }
  if (!response.ok) {
    return { ok: false, reason: 'unavailable' }
  }

  const body = await parseJson(response)
  const application = body.application as ApplicationState | undefined
  if (typeof body.token !== 'string' || !application) {
    return { ok: false, reason: 'unavailable' }
  }

  return {
    ok: true,
    session: {
      token: body.token,
      expiresAt: typeof body.expiresAt === 'number' ? body.expiresAt : 0,
      applicationId: application.id,
      persistence: body.persistence === 'server' ? 'server' : 'local',
    },
    application,
  }
}

function authHeaders(session: IntakeSession): HeadersInit {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${session.token}`,
  }
}

export async function loadApplication(session: IntakeSession): Promise<ApplicationState | null> {
  try {
    const response = await fetch('/api/entertainment/application', {
      headers: { Authorization: `Bearer ${session.token}` },
    })
    if (!response.ok) return null
    const body = await parseJson(response)
    return (body.application as ApplicationState | null) ?? null
  } catch {
    return null
  }
}

export type SaveOutcome = 'saved' | 'local' | 'failed' | 'already-submitted'

export async function saveDraft(
  session: IntakeSession,
  answers: IntakeAnswers,
  currentChapter: number
): Promise<SaveOutcome> {
  if (session.persistence === 'local') return 'local'

  try {
    const response = await fetch('/api/entertainment/application', {
      method: 'PATCH',
      headers: authHeaders(session),
      body: JSON.stringify({ answers, currentChapter }),
    })
    if (response.status === 409) return 'already-submitted'
    if (!response.ok) return 'failed'
    const body = await parseJson(response)
    return body.saved === true ? 'saved' : 'local'
  } catch {
    return 'failed'
  }
}

export type SubmitOutcome =
  | { ok: true; submittedAt: string }
  | { ok: false; error: string; message?: string }

export async function submitApplication(
  session: IntakeSession,
  answers: IntakeAnswers
): Promise<SubmitOutcome> {
  try {
    const response = await fetch('/api/entertainment/application', {
      method: 'POST',
      headers: authHeaders(session),
      body: JSON.stringify({ answers }),
    })
    const body = await parseJson(response)

    if (!response.ok) {
      return {
        ok: false,
        error: typeof body.error === 'string' ? body.error : 'submit_failed',
        message: typeof body.message === 'string' ? body.message : undefined,
      }
    }
    return {
      ok: true,
      submittedAt: typeof body.submittedAt === 'string' ? body.submittedAt : new Date().toISOString(),
    }
  } catch {
    return { ok: false, error: 'network' }
  }
}

/* ------------------------------------------------------------------ */
/* Uploads                                                             */
/* ------------------------------------------------------------------ */

export type UploadOutcome =
  | { ok: true; assets: UploadedAsset[] }
  | { ok: false; message: string }

/**
 * Three steps, deliberately: the server mints a signed upload token scoped to
 * this application's folder, the browser sends the file straight to Supabase
 * Storage, then the server records the asset. The file never passes through a
 * serverless function and the bucket is never public.
 */
export async function uploadAsset(
  session: IntakeSession,
  file: File,
  label: string
): Promise<UploadOutcome> {
  if (session.persistence === 'local') {
    return { ok: false, message: 'Uploads are unavailable until storage is configured.' }
  }
  if (!supabase) {
    return { ok: false, message: 'Uploads are unavailable in this environment.' }
  }

  let signed: { path: string; token: string; sizeLabel: string }
  try {
    const response = await fetch('/api/entertainment/upload', {
      method: 'POST',
      headers: authHeaders(session),
      body: JSON.stringify({
        fileName: file.name,
        contentType: file.type,
        size: file.size,
      }),
    })
    const body = await parseJson(response)
    if (!response.ok) {
      return {
        ok: false,
        message:
          typeof body.message === 'string' ? body.message : 'That file could not be accepted.',
      }
    }
    signed = body as unknown as { path: string; token: string; sizeLabel: string }
  } catch {
    return { ok: false, message: 'Upload could not start. Check your connection.' }
  }

  const { error: uploadError } = await supabase.storage
    .from(INTAKE_BUCKET)
    .uploadToSignedUrl(signed.path, signed.token, file)

  if (uploadError) {
    return { ok: false, message: 'The file failed to upload. Try again.' }
  }

  try {
    const response = await fetch('/api/entertainment/upload', {
      method: 'PUT',
      headers: authHeaders(session),
      body: JSON.stringify({
        path: signed.path,
        label,
        sizeLabel: signed.sizeLabel,
        contentType: file.type,
      }),
    })
    if (!response.ok) return { ok: false, message: 'The file uploaded but could not be recorded.' }
    const body = await parseJson(response)
    return { ok: true, assets: (body.assets as UploadedAsset[]) ?? [] }
  } catch {
    return { ok: false, message: 'The file uploaded but could not be recorded.' }
  }
}

export async function removeAsset(
  session: IntakeSession,
  path: string
): Promise<UploadedAsset[] | null> {
  try {
    const response = await fetch('/api/entertainment/upload', {
      method: 'DELETE',
      headers: authHeaders(session),
      body: JSON.stringify({ path }),
    })
    if (!response.ok) return null
    const body = await parseJson(response)
    return (body.assets as UploadedAsset[]) ?? []
  } catch {
    return null
  }
}

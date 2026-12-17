/**
 * Client for /api/entertainment/admin.
 *
 * The OS session is client-side only, so it cannot be trusted to protect
 * private artist submissions. Every request here carries a server-verified
 * admin key that the operator enters once per browser session.
 */
const ADMIN_KEY_STORAGE = 'wcg_ent_admin_key_v1'

export interface ApplicationSummary {
  id: string
  artist_name: string
  email: string
  location: string
  status: string
  current_chapter: number
  case_study_consent: boolean
  created_at: string
  updated_at: string
  submitted_at: string | null
}

export interface ApplicationDetail extends ApplicationSummary {
  legal_name: string
  answers: Record<string, string | string[]>
  uploaded_assets: {
    id: string
    label: string
    path: string
    sizeLabel: string
    contentType: string
    signedUrl: string | null
  }[]
  internal_notes: string | null
  reviewed_at: string | null
}

export interface AccessCodeSummary {
  id: string
  label: string
  status: string
  artist_name: string | null
  notes: string | null
  created_at: string
  expires_at: string | null
  use_count: number
  max_uses: number
  last_used_at: string | null
}

export type AdminError = 'unauthorized' | 'not_configured' | 'failed'

export function readAdminKey(): string | null {
  return sessionStorage.getItem(ADMIN_KEY_STORAGE)
}

export function writeAdminKey(key: string): void {
  sessionStorage.setItem(ADMIN_KEY_STORAGE, key)
}

export function clearAdminKey(): void {
  sessionStorage.removeItem(ADMIN_KEY_STORAGE)
}

async function request<T>(
  key: string,
  path: string,
  init?: RequestInit
): Promise<{ ok: true; data: T } | { ok: false; error: AdminError; message?: string }> {
  try {
    const response = await fetch(`/api/entertainment/admin${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        'x-wcg-admin-key': key,
        ...(init?.headers ?? {}),
      },
    })

    if (response.status === 401) return { ok: false, error: 'unauthorized' }

    const body = (await response.json().catch(() => ({}))) as Record<string, unknown>

    if (response.status === 503) {
      return {
        ok: false,
        error: 'not_configured',
        message: typeof body.message === 'string' ? body.message : undefined,
      }
    }
    if (!response.ok) {
      return {
        ok: false,
        error: 'failed',
        message: typeof body.error === 'string' ? body.error : undefined,
      }
    }
    return { ok: true, data: body as T }
  } catch {
    return { ok: false, error: 'failed' }
  }
}

export function listApplications(key: string) {
  return request<{ applications: ApplicationSummary[] }>(key, '?resource=applications')
}

export function getApplication(key: string, id: string) {
  return request<{ application: ApplicationDetail }>(
    key,
    `?resource=applications&id=${encodeURIComponent(id)}`
  )
}

export function listCodes(key: string) {
  return request<{ codes: AccessCodeSummary[] }>(key, '?resource=codes')
}

export function createCode(
  key: string,
  payload: { label: string; artistName?: string; maxUses?: number; expiresAt?: string; notes?: string }
) {
  return request<{ code: string }>(key, '', {
    method: 'POST',
    body: JSON.stringify({ action: 'create-code', ...payload }),
  })
}

export function revokeCode(key: string, id: string) {
  return request<{ revoked: boolean }>(key, '', {
    method: 'POST',
    body: JSON.stringify({ action: 'revoke-code', id }),
  })
}

export function reactivateCode(key: string, id: string) {
  return request<{ reactivated: boolean }>(key, '', {
    method: 'POST',
    body: JSON.stringify({ action: 'reactivate-code', id }),
  })
}

export function setApplicationStatus(
  key: string,
  id: string,
  status: string,
  internalNotes?: string
) {
  return request<{ updated: boolean }>(key, '', {
    method: 'POST',
    body: JSON.stringify({ action: 'set-application-status', id, status, internalNotes }),
  })
}

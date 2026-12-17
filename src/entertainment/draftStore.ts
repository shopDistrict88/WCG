/**
 * Local draft persistence for the artist intake.
 *
 * The server is the source of truth once Supabase is configured, but the intake
 * is long enough that a dropped connection mid-answer would be genuinely
 * costly. Every keystroke lands here immediately; the server save is debounced.
 */
const DRAFT_PREFIX = 'wcg_ent_draft_v1:'
const SESSION_KEY = 'wcg_ent_session_v1'

export type IntakeAnswers = Record<string, string | string[]>

export interface IntakeSession {
  token: string
  expiresAt: number
  applicationId: string
  persistence: 'server' | 'local'
}

export interface LocalDraft {
  answers: IntakeAnswers
  currentChapter: number
  updatedAt: string
}

function safeParse<T>(raw: string | null): T | null {
  if (!raw) return null
  try {
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

/* ------------------------------------------------------------------ */
/* Session — sessionStorage, so closing the tab ends access            */
/* ------------------------------------------------------------------ */

export function readSession(): IntakeSession | null {
  const session = safeParse<IntakeSession>(sessionStorage.getItem(SESSION_KEY))
  if (!session?.token) return null
  if (session.expiresAt * 1000 < Date.now()) {
    clearSession()
    return null
  }
  return session
}

export function writeSession(session: IntakeSession): void {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function clearSession(): void {
  sessionStorage.removeItem(SESSION_KEY)
}

/* ------------------------------------------------------------------ */
/* Draft — localStorage, so a closed tab does not lose written answers */
/* ------------------------------------------------------------------ */

export function readDraft(applicationId: string): LocalDraft | null {
  return safeParse<LocalDraft>(localStorage.getItem(`${DRAFT_PREFIX}${applicationId}`))
}

export function writeDraft(applicationId: string, draft: Omit<LocalDraft, 'updatedAt'>): void {
  try {
    localStorage.setItem(
      `${DRAFT_PREFIX}${applicationId}`,
      JSON.stringify({ ...draft, updatedAt: new Date().toISOString() })
    )
  } catch {
    // Quota exceeded or storage blocked. The server save still applies.
  }
}

export function clearDraft(applicationId: string): void {
  localStorage.removeItem(`${DRAFT_PREFIX}${applicationId}`)
}

/** Picks whichever copy was written most recently. */
export function mergeDrafts(
  server: { answers: IntakeAnswers; currentChapter: number; updatedAt?: string } | null,
  local: LocalDraft | null
): { answers: IntakeAnswers; currentChapter: number } {
  if (!local) {
    return {
      answers: server?.answers ?? {},
      currentChapter: server?.currentChapter ?? 0,
    }
  }
  if (!server) {
    return { answers: local.answers, currentChapter: local.currentChapter }
  }

  const localNewer =
    !server.updatedAt || new Date(local.updatedAt).getTime() > new Date(server.updatedAt).getTime()

  const preferred = localNewer ? local : server
  return {
    // Union the keys either way so a save that failed on one side is not lost.
    answers: { ...server.answers, ...(localNewer ? local.answers : {}) },
    currentChapter: preferred.currentChapter ?? 0,
  }
}

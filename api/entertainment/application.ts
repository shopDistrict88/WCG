import type { VercelRequest, VercelResponse } from '@vercel/node'
import { clampText, json, methodNotAllowed, readBody, requireSession } from '../_lib/http'
import { serviceClient } from '../_lib/supabase'

/** Mirrors intakeIdentityFields in src/content/entertainment/intake.ts. */
const IDENTITY = {
  artistName: 'artist-name',
  legalName: 'legal-name',
  email: 'email',
  location: 'location',
  caseStudyConsent: 'case-study-consent',
} as const

const CLOSED_STATUSES = ['SUBMITTED', 'REVIEWING', 'ACCEPTED', 'DECLINED', 'ACTIVE', 'COMPLETED']

const MAX_ANSWERS = 400
const MAX_ANSWER_LENGTH = 8000

type AnswerMap = Record<string, string | string[]>

/**
 * Answers arrive keyed by question id. We do not validate against the intake
 * definition here on purpose — the intake changes, and rejecting a draft
 * because a question id moved would lose an artist's work. We do bound the
 * shape so a client cannot use this endpoint as free storage.
 */
function sanitizeAnswers(input: unknown): AnswerMap {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {}
  const entries = Object.entries(input as Record<string, unknown>).slice(0, MAX_ANSWERS)
  const clean: AnswerMap = {}

  for (const [key, value] of entries) {
    if (typeof key !== 'string' || key.length > 120) continue
    if (typeof value === 'string') {
      clean[key] = value.slice(0, MAX_ANSWER_LENGTH)
    } else if (Array.isArray(value)) {
      clean[key] = value
        .filter((item): item is string => typeof item === 'string')
        .slice(0, 60)
        .map((item) => item.slice(0, 400))
    }
  }
  return clean
}

function firstString(value: string | string[] | undefined): string {
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value[0] ?? ''
  return ''
}

function isConsentGiven(value: string | string[] | undefined): boolean {
  const raw = firstString(value).toLowerCase()
  return raw === 'yes' || raw === 'true' || raw === 'agreed'
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const session = requireSession(req)
  if (!session) {
    return json(res, 401, { error: 'session_invalid' })
  }

  const supabase = serviceClient()

  // Env-only bootstrap mode: the gate works, but there is nowhere to persist.
  // The client keeps its draft locally, so nothing is lost by saying so.
  if (!supabase || session.cid === 'env') {
    if (req.method === 'GET') {
      return json(res, 200, { persistence: 'local', application: null })
    }
    if (req.method === 'PATCH') {
      return json(res, 200, { persistence: 'local', saved: false })
    }
    if (req.method === 'POST') {
      return json(res, 503, {
        error: 'store_not_configured',
        message:
          'Submissions require the Entertainment database. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY, then run supabase/schema-entertainment.sql.',
      })
    }
    return methodNotAllowed(res, ['GET', 'PATCH', 'POST'])
  }

  /* ------------------------------------------------------------- GET */
  if (req.method === 'GET') {
    const { data, error } = await supabase
      .from('ent_artist_applications')
      .select(
        'id, status, current_chapter, answers, uploaded_assets, case_study_consent, submitted_at'
      )
      .eq('id', session.aid)
      .maybeSingle()

    if (error) return json(res, 503, { error: 'load_failed' })
    if (!data) return json(res, 404, { error: 'not_found' })

    return json(res, 200, {
      persistence: 'server',
      application: {
        id: data.id,
        status: data.status,
        currentChapter: data.current_chapter ?? 0,
        answers: data.answers ?? {},
        uploadedAssets: data.uploaded_assets ?? [],
        caseStudyConsent: data.case_study_consent ?? false,
        submittedAt: data.submitted_at,
        locked: CLOSED_STATUSES.includes(data.status),
      },
    })
  }

  /* ----------------------------------------------------------- PATCH */
  /* Autosave. Idempotent, and refuses to reopen a submitted intake.   */
  if (req.method === 'PATCH') {
    const body = readBody<{ answers?: unknown; currentChapter?: unknown }>(req)

    const { data: current } = await supabase
      .from('ent_artist_applications')
      .select('status')
      .eq('id', session.aid)
      .maybeSingle()

    if (!current) return json(res, 404, { error: 'not_found' })
    if (CLOSED_STATUSES.includes(current.status)) {
      return json(res, 409, { error: 'already_submitted' })
    }

    const answers = sanitizeAnswers(body.answers)
    const chapter =
      typeof body.currentChapter === 'number' && Number.isFinite(body.currentChapter)
        ? Math.max(0, Math.min(30, Math.floor(body.currentChapter)))
        : 0

    const { error } = await supabase
      .from('ent_artist_applications')
      .update({
        answers,
        current_chapter: chapter,
        artist_name: clampText(firstString(answers[IDENTITY.artistName]), 200),
        legal_name: clampText(firstString(answers[IDENTITY.legalName]), 200),
        email: clampText(firstString(answers[IDENTITY.email]), 320),
        location: clampText(firstString(answers[IDENTITY.location]), 200),
        case_study_consent: isConsentGiven(answers[IDENTITY.caseStudyConsent]),
        status: 'IN_PROGRESS',
        updated_at: new Date().toISOString(),
      })
      .eq('id', session.aid)

    if (error) return json(res, 503, { error: 'save_failed' })
    return json(res, 200, { persistence: 'server', saved: true, savedAt: new Date().toISOString() })
  }

  /* ------------------------------------------------------------ POST */
  /* Final submission.                                                 */
  if (req.method === 'POST') {
    const body = readBody<{ answers?: unknown; currentChapter?: unknown }>(req)
    const answers = sanitizeAnswers(body.answers)

    const artistName = firstString(answers[IDENTITY.artistName]).trim()
    const email = firstString(answers[IDENTITY.email]).trim()

    if (artistName.length === 0 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json(res, 400, {
        error: 'incomplete',
        message: 'An artist name and a valid email address are required to submit.',
      })
    }

    const { data: current } = await supabase
      .from('ent_artist_applications')
      .select('status')
      .eq('id', session.aid)
      .maybeSingle()

    if (!current) return json(res, 404, { error: 'not_found' })
    if (CLOSED_STATUSES.includes(current.status)) {
      return json(res, 409, { error: 'already_submitted' })
    }

    const now = new Date().toISOString()
    const { error } = await supabase
      .from('ent_artist_applications')
      .update({
        answers,
        artist_name: clampText(artistName, 200),
        legal_name: clampText(firstString(answers[IDENTITY.legalName]), 200),
        email: clampText(email, 320),
        location: clampText(firstString(answers[IDENTITY.location]), 200),
        case_study_consent: isConsentGiven(answers[IDENTITY.caseStudyConsent]),
        status: 'SUBMITTED',
        submitted_at: now,
        updated_at: now,
      })
      .eq('id', session.aid)

    if (error) return json(res, 503, { error: 'submit_failed' })
    return json(res, 200, { submitted: true, submittedAt: now })
  }

  return methodNotAllowed(res, ['GET', 'PATCH', 'POST'])
}

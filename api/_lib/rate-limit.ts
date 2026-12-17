import { hashIp } from './crypto'
import { serviceClient } from './supabase'

const WINDOW_MINUTES = 15
const MAX_FAILURES_PER_WINDOW = 8

/**
 * Per-instance counter. Serverless instances are ephemeral and there may be
 * many of them, so this is a cheap first line of defence only — the database
 * check below is authoritative.
 */
const memory = new Map<string, { failures: number; windowStart: number }>()

function memoryCheck(ipHash: string): boolean {
  const now = Date.now()
  const windowMs = WINDOW_MINUTES * 60 * 1000
  const entry = memory.get(ipHash)

  if (!entry || now - entry.windowStart > windowMs) {
    memory.set(ipHash, { failures: 0, windowStart: now })
    return true
  }
  return entry.failures < MAX_FAILURES_PER_WINDOW
}

function memoryRecordFailure(ipHash: string): void {
  const entry = memory.get(ipHash)
  if (entry) entry.failures += 1
}

export interface RateLimitResult {
  allowed: boolean
  ipHash: string
  /** Seconds until the window resets, when blocked. */
  retryAfter?: number
}

export async function checkRateLimit(ip: string): Promise<RateLimitResult> {
  const ipHash = hashIp(ip)

  if (!memoryCheck(ipHash)) {
    return { allowed: false, ipHash, retryAfter: WINDOW_MINUTES * 60 }
  }

  const supabase = serviceClient()
  if (!supabase) return { allowed: true, ipHash }

  const since = new Date(Date.now() - WINDOW_MINUTES * 60 * 1000).toISOString()
  const { count, error } = await supabase
    .from('ent_access_attempts')
    .select('id', { count: 'exact', head: true })
    .eq('ip_hash', ipHash)
    .eq('outcome', 'denied')
    .gte('created_at', since)

  // Fail open on infrastructure errors rather than locking out real invitees,
  // since the in-memory limiter is still active.
  if (error) return { allowed: true, ipHash }

  if ((count ?? 0) >= MAX_FAILURES_PER_WINDOW) {
    return { allowed: false, ipHash, retryAfter: WINDOW_MINUTES * 60 }
  }
  return { allowed: true, ipHash }
}

export async function recordAttempt(
  ipHash: string,
  outcome: 'granted' | 'denied' | 'throttled',
  codeId?: string
): Promise<void> {
  if (outcome === 'denied') memoryRecordFailure(ipHash)

  const supabase = serviceClient()
  if (!supabase) return

  await supabase
    .from('ent_access_attempts')
    .insert({ ip_hash: ipHash, outcome, code_id: codeId ?? null })
}

/**
 * Deliberate delay on failed attempts. Combined with hashed lookup this keeps
 * response timing from leaking whether a code exists.
 */
export async function denyDelay(): Promise<void> {
  const jitter = 350 + Math.floor(Math.random() * 250)
  await new Promise((resolve) => setTimeout(resolve, jitter))
}

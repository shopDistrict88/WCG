import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import { SESSION_TTL_SECONDS, serverSecret } from './env'

/**
 * Access codes are compared as normalized, peppered SHA-256 hashes.
 *
 * Normalizing means an artist can type "wcg ent 001" or "WCG-ENT-001" and both
 * resolve. It also means the stored hash reveals nothing about code format.
 */
export function normalizeCode(input: string): string {
  return input.trim().toUpperCase().replace(/[^A-Z0-9]/g, '')
}

export function hashCode(input: string): string {
  return createHash('sha256').update(`${serverSecret()}:code:${normalizeCode(input)}`).digest('hex')
}

/** IPs are hashed before storage so rate limiting does not require keeping them. */
export function hashIp(ip: string): string {
  return createHash('sha256').update(`${serverSecret()}:ip:${ip}`).digest('hex')
}

export function constantTimeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8')
  const bufB = Buffer.from(b, 'utf8')
  if (bufA.length !== bufB.length) {
    // Still perform a comparison so length differences do not short-circuit
    // measurably faster than a content mismatch.
    timingSafeEqual(bufA, bufA)
    return false
  }
  return timingSafeEqual(bufA, bufB)
}

export function newId(prefix: string): string {
  return `${prefix}_${randomBytes(12).toString('hex')}`
}

/* ------------------------------------------------------------------ */
/* Session tokens                                                      */
/* ------------------------------------------------------------------ */

export interface SessionPayload {
  /** Application id this session may read and write. */
  aid: string
  /** Access code id the session was opened with. */
  cid: string
  /** Expiry, epoch seconds. */
  exp: number
}

function base64url(input: Buffer | string): string {
  return Buffer.from(input).toString('base64url')
}

function sign(body: string): string {
  return createHmac('sha256', serverSecret()).update(body).digest('base64url')
}

/**
 * Compact HMAC-signed token. Deliberately not a JWT — there is no need for
 * algorithm negotiation, and `alg: none` confusion is a whole class of bug we
 * can skip by not supporting it.
 */
export function createSessionToken(aid: string, cid: string): { token: string; expiresAt: number } {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS
  const payload: SessionPayload = { aid, cid, exp }
  const body = base64url(JSON.stringify(payload))
  return { token: `${body}.${sign(body)}`, expiresAt: exp }
}

export function verifySessionToken(token: string | undefined | null): SessionPayload | null {
  if (!token) return null
  const parts = token.split('.')
  if (parts.length !== 2) return null
  const [body, signature] = parts
  if (!constantTimeEqual(signature, sign(body))) return null

  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as SessionPayload
    if (!payload.aid || !payload.cid || typeof payload.exp !== 'number') return null
    if (payload.exp < Math.floor(Date.now() / 1000)) return null
    return payload
  } catch {
    return null
  }
}

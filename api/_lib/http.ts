import type { VercelRequest, VercelResponse } from '@vercel/node'
import { verifySessionToken, type SessionPayload } from './crypto'

export function json(res: VercelResponse, status: number, body: unknown): void {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  // Access responses must never be cached by a CDN or browser.
  res.setHeader('Cache-Control', 'no-store, max-age=0')
  res.setHeader('X-Robots-Tag', 'noindex, nofollow')
  res.status(status).send(JSON.stringify(body))
}

export function methodNotAllowed(res: VercelResponse, allowed: string[]): void {
  res.setHeader('Allow', allowed.join(', '))
  json(res, 405, { error: 'method_not_allowed' })
}

/** Best-effort client IP. Only ever used hashed, for rate limiting. */
export function clientIp(req: VercelRequest): string {
  const forwarded = req.headers['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim()
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return forwarded[0].split(',')[0].trim()
  }
  const real = req.headers['x-real-ip']
  if (typeof real === 'string') return real
  return req.socket?.remoteAddress ?? 'unknown'
}

export function readBody<T extends Record<string, unknown>>(req: VercelRequest): T {
  if (!req.body) return {} as T
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body) as T
    } catch {
      return {} as T
    }
  }
  return req.body as T
}

export function bearerToken(req: VercelRequest): string | null {
  const header = req.headers.authorization
  if (typeof header === 'string' && header.toLowerCase().startsWith('bearer ')) {
    return header.slice(7).trim()
  }
  return null
}

/** Resolves the intake session, or null when absent/expired/tampered. */
export function requireSession(req: VercelRequest): SessionPayload | null {
  return verifySessionToken(bearerToken(req))
}

export function isString(value: unknown): value is string {
  return typeof value === 'string'
}

/** Clamps free-text input so a single field cannot be used to fill storage. */
export function clampText(value: unknown, max = 8000): string {
  if (typeof value !== 'string') return ''
  return value.slice(0, max)
}

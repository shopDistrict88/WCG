/**
 * Server-only environment access.
 *
 * Nothing in this file may be prefixed with VITE_ — Vite inlines VITE_* vars
 * into the client bundle, which would publish these secrets.
 */

export function requiredEnv(key: string): string {
  const value = process.env[key]
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`)
  }
  return value
}

export function optionalEnv(key: string): string | undefined {
  const value = process.env[key]
  return value && value.length > 0 ? value : undefined
}

/** Supabase is optional at boot so the gate still works from env codes alone. */
export function supabaseConfig(): { url: string; serviceRoleKey: string } | null {
  const url = optionalEnv('SUPABASE_URL') ?? optionalEnv('VITE_SUPABASE_URL')
  const serviceRoleKey = optionalEnv('SUPABASE_SERVICE_ROLE_KEY')
  if (!url || !serviceRoleKey) return null
  return { url, serviceRoleKey }
}

/**
 * Secret used for session token signing and for peppering code/IP hashes.
 * Falls back to the service role key so a misconfigured deploy fails closed
 * rather than signing with a predictable value.
 */
export function serverSecret(): string {
  const explicit = optionalEnv('ENTERTAINMENT_SESSION_SECRET')
  if (explicit && explicit.length >= 24) return explicit
  const fallback = optionalEnv('SUPABASE_SERVICE_ROLE_KEY')
  if (fallback) return fallback
  throw new Error(
    'ENTERTAINMENT_SESSION_SECRET is not set (minimum 24 characters) and no service role key is available.'
  )
}

/**
 * Bootstrap codes for environments without a database yet.
 * Comma separated, e.g. "WCG-ENT-001,WCG-ENT-002".
 */
export function envAccessCodes(): string[] {
  const raw = optionalEnv('ENTERTAINMENT_ACCESS_CODES')
  if (!raw) return []
  return raw
    .split(',')
    .map((code) => code.trim())
    .filter(Boolean)
}

export function adminKey(): string | undefined {
  return optionalEnv('ENTERTAINMENT_ADMIN_KEY')
}

export const SESSION_TTL_SECONDS = 60 * 60 * 12
export const INTAKE_BUCKET = 'entertainment-intake'

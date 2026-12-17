import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { supabaseConfig } from './env'

let cached: SupabaseClient | null = null

/**
 * Service-role Supabase client. Bypasses RLS, which is the entire point — the
 * ent_* tables have no policies, so this is the only way to reach them.
 *
 * Returns null when the deployment has no Supabase credentials, so callers can
 * degrade to env-only access-code checking instead of crashing.
 */
export function serviceClient(): SupabaseClient | null {
  if (cached) return cached
  const config = supabaseConfig()
  if (!config) return null
  cached = createClient(config.url, config.serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
  return cached
}

export function isSupabaseConfigured(): boolean {
  return supabaseConfig() !== null
}

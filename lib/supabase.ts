import { createClient, SupabaseClient } from "@supabase/supabase-js";

function getUrl(): string | undefined {
  return process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
}

function getAnonKey(): string | undefined {
  return process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;
}

let _supabase: SupabaseClient | null = null;

// Public reads client (lazy init to avoid build-time crash)
export function getSupabase(): SupabaseClient {
  if (!_supabase) {
    const url = getUrl();
    const key = getAnonKey();
    if (!url || !key) {
      return createClient("https://placeholder.supabase.co", "placeholder");
    }
    _supabase = createClient(url, key);
  }
  return _supabase;
}

// Keep named export for compatibility
export const supabase = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    return (getSupabase() as unknown as Record<string | symbol, unknown>)[prop];
  },
});

// Server client — for API routes that need write access
export function createServerClient(): SupabaseClient {
  const url = getUrl();
  const serviceRoleKey =
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) {
    throw new Error("Missing Supabase environment variables for server client");
  }
  return createClient(url, serviceRoleKey, {
    auth: { persistSession: false },
  });
}

import { createClient } from "@supabase/supabase-js";

/**
 * SERVER-ONLY Supabase client.
 *
 * Uses the service role key, which bypasses Row Level Security entirely.
 * NEVER import this file from a component or any code that ships to the
 * browser — only from files under src/lib/server/ that are called through
 * TanStack Start server functions (createServerFn).
 *
 * Required env vars (set in .env for local dev, Netlify env vars for prod):
 *   SUPABASE_URL
 *   SUPABASE_SERVICE_ROLE_KEY
 */
function getEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required env var: ${name}`);
  }
  return value;
}

let client: ReturnType<typeof createClient> | null = null;

export function getSupabaseAdmin() {
  if (!client) {
    client = createClient(getEnv("SUPABASE_URL"), getEnv("SUPABASE_SERVICE_ROLE_KEY"), {
      auth: { persistSession: false },
    });
  }
  return client;
}

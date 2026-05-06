import { createClient as createSupabaseClient } from '@supabase/supabase-js';

// Service role client — bypasses RLS. NEVER expose to the client.
// Use only in server-side code (API routes, server actions with admin operations).
export function createAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}

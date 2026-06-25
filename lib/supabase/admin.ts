import { createClient } from "@supabase/supabase-js";

/**
 * Service-role client — bypasses RLS entirely. SERVER-ACTION-ONLY.
 * Never import this from a Client Component. SUPABASE_SERVICE_ROLE_KEY has
 * no NEXT_PUBLIC_ prefix, so Next.js will not inline it into client bundles.
 */
export function createAdminClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } },
  );
}

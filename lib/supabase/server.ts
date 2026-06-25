import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Anon-key, read-only server client for Server Components / Server Actions.
 * RLS blocks all writes for the anon role by design (see supabase/schema.sql) —
 * every mutation goes through the service-role admin client instead.
 */
export async function createServerSupabaseClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // No Supabase Auth session is used in this app, so this client
            // never actually needs to refresh/set cookies — kept only for
            // API correctness when called from a Server Component context.
          }
        },
      },
    },
  );
}

import "server-only";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseEnvironment } from "@/lib/supabase/env";

function isReadOnlyCookieStoreError(error: unknown): boolean {
  return (
    error instanceof Error &&
    error.message.startsWith(
      "Cookies can only be modified in a Server Action or Route Handler.",
    )
  );
}

export async function createClient() {
  const cookieStore = await cookies();
  const { url, anonKey } = getSupabaseEnvironment();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch (error) {
          if (!isReadOnlyCookieStoreError(error)) {
            throw error;
          }
        }
      },
    },
  });
}

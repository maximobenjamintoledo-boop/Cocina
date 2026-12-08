import { createServerClient } from "@supabase/ssr";
import type { cookies } from "next/headers";
import { getSupabaseEnv } from "./env";

type CookieStore = Awaited<ReturnType<typeof cookies>>;

/** Cliente de Supabase para Server Components, Server Actions y Route Handlers. */
export const createClient = (cookieStore: CookieStore) => {
  const { url, key } = getSupabaseEnv();
  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Los Server Components no pueden escribir cookies; proxy.ts refresca la sesión.
        }
      },
    },
  });
};

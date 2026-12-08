import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { readSupabaseEnv } from "./env";

const AUTH_COOKIE_PREFIX = "sb-";

/**
 * Refresca la sesión de Supabase Auth en cada request y propaga las cookies nuevas.
 * Equivale al "middleware" de la guía de Supabase (en Next.js 16 se llama proxy).
 */
export async function updateSession(request: NextRequest): Promise<NextResponse> {
  let response = NextResponse.next({ request });

  // Visitantes sin sesión (hoy, todos): no hay nada que refrescar.
  const hasAuthCookie = request.cookies.getAll().some((c) => c.name.startsWith(AUTH_COOKIE_PREFIX));
  const env = readSupabaseEnv();
  if (!hasAuthCookie || !env) {
    return response;
  }

  const supabase = createServerClient(env.url, env.key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        // Evita que un CDN cachee una respuesta con el token de sesión de otra persona.
        Object.entries(headers).forEach(([name, value]) => response.headers.set(name, value));
      },
    },
  });

  // Debe ejecutarse antes de generar la respuesta para que el refresco del token se guarde.
  await supabase.auth.getClaims();

  return response;
}

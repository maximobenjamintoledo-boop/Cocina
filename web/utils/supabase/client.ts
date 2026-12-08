import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseEnv } from "./env";

/**
 * Cliente de Supabase para Client Components.
 * Hoy el catálogo se lee del lado del servidor; queda listo para el área de
 * administración (RF-P12) cuando se implemente el inicio de sesión.
 */
export const createClient = () => {
  const { url, key } = getSupabaseEnv();
  return createBrowserClient(url, key);
};

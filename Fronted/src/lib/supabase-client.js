import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// Una clave secreta en el navegador daría acceso total a la base: se rechaza (RNF-SEG-04).
const isSafeKey = typeof key === 'string' && !key.startsWith('sb_secret_');

/** null cuando faltan las variables de entorno: la app sigue funcionando como visitante. */
export const supabase =
  url && isSafeKey ? createClient(url, key, { auth: { flowType: 'pkce' } }) : null;

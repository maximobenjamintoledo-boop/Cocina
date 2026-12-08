import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { supabase } from '../lib/supabase-client.js';
import { writeStored, useStored } from '../storage/local-store.js';
import { normalizeEmail, normalizeUsername } from './validation.js';

const GUEST_KEY = 'guestMode';
const AuthContext = createContext(null);

// Un enlace vencido vuelve con el error en la URL; se lee antes de que el router redirija.
function readLinkError() {
  const params = new URLSearchParams(window.location.search + '&' + window.location.hash.slice(1));
  return params.get('error_description')
    ? 'El enlace de acceso venció o ya se usó. Pedí uno nuevo.'
    : '';
}
const linkError = readLinkError();

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(Boolean(supabase));
  const isGuest = useStored(GUEST_KEY, false) === true;

  useEffect(() => {
    if (!supabase) return undefined;
    supabase.auth
      .getSession()
      .then(({ data }) => setSession(data.session))
      .catch(() => setSession(null))
      .finally(() => setLoading(false));
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);

  const value = useMemo(() => {
    const user = session?.user ?? null;
    return {
      loading,
      linkError,
      user,
      username: user ? (user.user_metadata?.username ?? user.email?.split('@')[0] ?? '') : '',
      isGuest: !user && isGuest,

      /** Acceso sin contraseña: Supabase envía un enlace al correo. */
      async signIn({ email, username }) {
        if (!supabase) throw new Error('not-configured');
        const { error } = await supabase.auth.signInWithOtp({
          email: normalizeEmail(email),
          options: {
            data: { username: normalizeUsername(username) },
            emailRedirectTo: window.location.origin,
          },
        });
        if (error) throw error;
        writeStored(GUEST_KEY, false);
      },

      enterAsGuest() {
        writeStored(GUEST_KEY, true);
      },

      async signOut() {
        writeStored(GUEST_KEY, false);
        await supabase?.auth.signOut();
      },
    };
  }, [session, loading, isGuest]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth requiere AuthProvider');
  return context;
}

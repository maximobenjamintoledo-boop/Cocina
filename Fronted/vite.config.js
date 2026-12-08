import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

function originOf(url) {
  try {
    return new URL(url).origin;
  } catch {
    return '';
  }
}

// RNF-SEG-06: CSP restrictiva. Solo en el build, porque el servidor de desarrollo usa scripts en línea.
function contentSecurityPolicy(env) {
  const connect = ["'self'", originOf(env.VITE_SUPABASE_URL), originOf(env.VITE_EXPORT_WEBHOOK_URL)];
  const policy = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' https://fonts.googleapis.com",
    "font-src https://fonts.gstatic.com",
    "img-src 'self' data: https://img.youtube.com https://i.ytimg.com",
    'frame-src https://www.youtube-nocookie.com',
    `connect-src ${connect.filter(Boolean).join(' ')}`,
    "object-src 'none'",
    "base-uri 'self'",
  ].join('; ');

  return {
    name: 'content-security-policy',
    apply: 'build',
    transformIndexHtml: () => [
      {
        tag: 'meta',
        attrs: { 'http-equiv': 'Content-Security-Policy', content: policy },
        injectTo: 'head-prepend',
      },
    ],
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), contentSecurityPolicy(loadEnv(mode, process.cwd()))],
}));

import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/auth-context.jsx';
import { validateLogin } from '../auth/validation.js';
import MaterialIcon from '../components/material-icon.jsx';

const INPUT =
  'h-[52px] w-full rounded-xl bg-surface-container-low px-4 pr-12 text-sm text-on-surface placeholder:text-outline transition-all focus:bg-surface-container-lowest focus:shadow-md';
const PILL = 'flex h-[52px] w-full items-center justify-center rounded-full text-sm font-semibold transition active:scale-[0.98]';

function signInErrorMessage(error) {
  if (error?.message === 'not-configured') {
    return 'El inicio de sesión todavía no está configurado. Podés entrar como visitante.';
  }
  if (error?.status === 429) return 'Pediste demasiados enlaces. Esperá unos minutos y volvé a intentar.';
  return 'No pudimos enviar el enlace. Revisá tu conexión y volvé a intentar, o entrá como visitante.';
}

function Field({ id, label, icon, iconColor, trailingIcon, hint, error, ...inputProps }) {
  const noteId = `${id}-note`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="flex items-center gap-1 text-sm font-semibold">
        <MaterialIcon name={icon} className={iconColor} />
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={id}
          className={INPUT}
          aria-invalid={Boolean(error)}
          aria-describedby={error || hint ? noteId : undefined}
          {...inputProps}
        />
        <MaterialIcon name={trailingIcon} className="pointer-events-none absolute right-4 text-outline-variant" />
      </div>
      {(error || hint) && (
        <span id={noteId} className={`px-1 text-xs ${error ? 'text-error' : 'text-outline'}`}>
          {error || hint}
        </span>
      )}
    </div>
  );
}

function FeatureCard({ icon, tone, title, children }) {
  return (
    <div className="flex flex-col gap-1 rounded-xl bg-surface-container-lowest p-4 shadow-sm">
      <div className={`flex h-8 w-8 items-center justify-center rounded-full ${tone}`}>
        <MaterialIcon name={icon} />
      </div>
      <h2 className="text-base font-semibold leading-[22px]">{title}</h2>
      <p className="text-xs leading-[18px] text-on-surface-variant">{children}</p>
    </div>
  );
}

export default function LoginPage() {
  const { user, loading, linkError, signIn, enterAsGuest } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', username: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const [message, setMessage] = useState(linkError);

  if (!loading && user) return <Navigate to="/" replace />;

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validateLogin(form);
    setErrors(found);
    setMessage('');
    if (Object.keys(found).length > 0) return;
    setStatus('sending');
    try {
      await signIn(form);
      setStatus('sent');
    } catch (error) {
      setStatus('idle');
      setMessage(signInErrorMessage(error));
    }
  }

  function handleGuest() {
    enterAsGuest();
    navigate('/');
  }

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <main className="mx-auto flex w-full max-w-[390px] flex-col px-4 pb-8">
        <header className="relative flex flex-col items-center pb-6 pt-4 text-center">
          <div className="pointer-events-none absolute top-0 h-48 w-48 rounded-full bg-secondary-fixed/30 blur-3xl" />
          <p className="relative mb-4 inline-flex items-center gap-1 rounded-full bg-surface-container-low px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary shadow-sm">
            <MaterialIcon name="eco" filled />
            Comunidad Culinaria Sana
          </p>
          <div className="relative mb-4">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-surface-container-lowest p-2 shadow-md">
              <img src="/login-logo.jpg" alt="Crave" width="80" height="80" className="h-full w-full rounded-full object-contain" />
            </div>
            <div className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-secondary-container text-white shadow-sm">
              <MaterialIcon name="outdoor_grill" />
            </div>
          </div>
          <h1 className="relative mb-1 text-[28px] font-extrabold leading-9 tracking-tight">¡Bienvenido a tu cocina!</h1>
          <p className="relative mx-auto max-w-xs text-sm leading-relaxed text-on-surface-variant">
            Aprende a preparar recetas deliciosas y saludables con prácticos videos guiados paso a paso.
          </p>
        </header>

        <div className="flex flex-col gap-6 rounded-2xl bg-surface-container-lowest p-6 shadow-sm">
          <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
            <Field
              id="gmail"
              label="Gmail"
              icon="mail"
              iconColor="text-primary"
              trailingIcon="alternate_email"
              type="email"
              autoComplete="email"
              placeholder="tu.correo@gmail.com"
              hint="Solo admitimos cuentas @gmail.com"
              error={errors.email}
              value={form.email}
              onChange={update('email')}
            />
            <Field
              id="username"
              label="Nombre de usuario"
              icon="person"
              iconColor="text-secondary-container"
              trailingIcon="badge"
              type="text"
              autoComplete="username"
              placeholder="@tu_usuario"
              error={errors.username}
              value={form.username}
              onChange={update('username')}
            />

            <div className="flex items-center justify-between px-1 py-1">
              <span className="flex items-center gap-1 text-xs text-on-surface-variant">
                <span className="h-2 w-2 rounded-full bg-primary-container" />
                Sin contraseñas complicadas
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">Acceso Rápido</span>
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className={`${PILL} mt-1 gap-1 bg-secondary-container text-white shadow-md hover:opacity-95 disabled:opacity-70`}
            >
              {status === 'sending' ? (
                <>
                  <MaterialIcon name="progress_activity" className="animate-spin" />
                  Entrando a tu cocina...
                </>
              ) : (
                <>
                  Iniciar Sesión
                  <MaterialIcon name="arrow_forward" />
                </>
              )}
            </button>

            <div aria-live="polite" className="empty:-mt-4">
              {status === 'sent' && (
                <p className="flex items-start gap-2 rounded-xl bg-surface-container-low p-3 text-xs text-primary">
                  <MaterialIcon name="mark_email_read" />
                  Te enviamos un enlace de acceso a {form.email.trim()}. Abrilo en este mismo navegador para entrar.
                </p>
              )}
              {message && <p className="rounded-xl bg-error-fondo p-3 text-xs text-error">{message}</p>}
            </div>
          </form>

          <div className="flex items-center gap-4 text-xs text-outline">
            <span className="h-px flex-1 bg-surface-container-high" />
            o también
            <span className="h-px flex-1 bg-surface-container-high" />
          </div>

          <button
            type="button"
            onClick={handleGuest}
            className={`${PILL} gap-2 bg-surface-container-low text-primary hover:bg-surface-container`}
          >
            <MaterialIcon name="restaurant_menu" filled />
            Entrar como visitante
          </button>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-2">
          <FeatureCard icon="play_circle" tone="bg-secondary-fixed text-on-secondary-fixed" title="Video Recetas">
            Tips cortos de chefs para cocinar fácil y rico.
          </FeatureCard>
          <FeatureCard icon="nutrition" tone="bg-primary-fixed text-on-primary-fixed" title="100% Saludable">
            Filtros para celíacos, veganos y fitness.
          </FeatureCard>
        </div>

        <p className="mt-6 px-4 text-center text-xs leading-[18px] text-outline">
          Al continuar, aceptas descubrir un nuevo mundo de sabores nutritivos sin complicaciones.
        </p>
      </main>
    </div>
  );
}

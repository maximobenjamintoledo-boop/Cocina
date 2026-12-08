const GMAIL = /^[a-z0-9._%+-]+@gmail\.com$/;
const USERNAME = /^[a-z0-9_.]{3,30}$/i;

export const normalizeEmail = (value) => (value ?? '').trim().toLowerCase();
export const normalizeUsername = (value) => (value ?? '').trim().replace(/^@+/, '');

/** Devuelve los errores por campo; un objeto vacío significa que se puede enviar. */
export function validateLogin({ email, username }) {
  const errors = {};
  if (!GMAIL.test(normalizeEmail(email))) {
    errors.email = 'Ingresá una cuenta que termine en @gmail.com.';
  }
  if (!USERNAME.test(normalizeUsername(username))) {
    errors.username = 'Usá de 3 a 30 letras, números, puntos o guiones bajos.';
  }
  return errors;
}

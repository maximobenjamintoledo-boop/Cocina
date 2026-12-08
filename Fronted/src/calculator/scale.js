export const MIN_DINERS = 1;
export const MAX_DINERS = 50;

export const clampDiners = (value) => Math.min(MAX_DINERS, Math.max(MIN_DINERS, value));

/** RF-A05: cantidades proporcionales, sin redondear (el redondeo es solo de presentación). */
export function scaleIngredients(ingredients, baseServings, diners) {
  const factor = baseServings > 0 ? diners / baseServings : 1;
  return ingredients.map((line) => ({ ...line, quantity: line.quantity * factor }));
}

const numberFormat = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 2 });

export function formatQuantity(quantity, unit) {
  const amount = numberFormat.format(quantity);
  if (unit.type === 'Unidad') return `${amount} ${quantity > 1 ? 'unidades' : 'unidad'}`;
  return `${amount} ${unit.abbr}`;
}

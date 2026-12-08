export const MAX_EXPORT_ITEMS = 100;
const TIMEOUT_MS = 15_000;

/** RNF-SEG-04: al webhook solo viaja la mercadería, sin datos de la persona. */
export function buildPayload(items) {
  return items.map((item) => ({
    nombre_ingrediente: item.name,
    cantidad: Math.round(item.quantity * 100) / 100,
    unidad: item.unit.abbr,
  }));
}

export async function exportShoppingList(items, webhookUrl, fetchImpl = fetch) {
  if (items.length === 0 || items.length > MAX_EXPORT_ITEMS) {
    throw new Error(`La lista debe tener entre 1 y ${MAX_EXPORT_ITEMS} ítems.`);
  }
  const response = await fetchImpl(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items: buildPayload(items) }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`Webhook respondió ${response.status}`);
}

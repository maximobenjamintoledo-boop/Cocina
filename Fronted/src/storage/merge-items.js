/** Consolida la lista de mercadería: mismo ingrediente y unidad se suman (RF-A06). */
export function mergeItems(list, additions) {
  const byKey = new Map(list.map((item) => [item.key, item]));
  for (const addition of additions) {
    const key = `${addition.name.toLowerCase()}|${addition.unit.abbr}`;
    const existing = byKey.get(key);
    byKey.set(key, {
      key,
      name: addition.name,
      unit: addition.unit,
      quantity: (existing?.quantity ?? 0) + addition.quantity,
      needsGlutenCheck: Boolean(existing?.needsGlutenCheck || addition.needsGlutenCheck),
      bought: false,
    });
  }
  return [...byKey.values()];
}

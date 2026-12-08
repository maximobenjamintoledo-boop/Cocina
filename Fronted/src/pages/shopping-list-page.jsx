import { FileSpreadsheet, Trash2, TriangleAlert } from 'lucide-react';
import { useState } from 'react';
import { formatQuantity } from '../calculator/scale.js';
import { exportShoppingList, MAX_EXPORT_ITEMS } from '../export/export-list.js';
import { clearShoppingList, removeItem, toggleBought, useShoppingList } from '../storage/shopping-list.js';

const WEBHOOK_URL = import.meta.env.VITE_EXPORT_WEBHOOK_URL;
const EXPORT_ERROR =
  'No se pudo generar la planilla de Excel en este momento. Por favor, verificá tu conexión y volvé a intentar.';

export default function ShoppingListPage() {
  const items = useShoppingList();
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  async function handleExport() {
    setStatus('sending');
    try {
      await exportShoppingList(items, WEBHOOK_URL);
      setStatus('sent');
    } catch (error) {
      console.error('[export] Falló la exportación:', error?.message ?? error);
      setStatus('error'); // La lista no se toca: se puede reintentar (RNF-CON-03).
    }
  }

  return (
    <>
      <h1 className="mb-6 text-3xl font-extrabold">Lista de compras</h1>
      {items.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-borde bg-white p-8 text-center text-cacao-suave">
          Tu lista está vacía. Abrí una receta y agregá sus ingredientes.
        </p>
      ) : (
        <>
          <ul className="divide-y divide-borde rounded-3xl border border-borde bg-white px-5">
            {items.map((item) => (
              <li key={item.key} className="flex items-center gap-3 py-3">
                <label className={`flex min-h-11 flex-1 cursor-pointer items-center gap-3 ${item.bought ? 'line-through opacity-50' : ''}`}>
                  <input type="checkbox" className="h-5 w-5 accent-tomate" checked={item.bought} onChange={() => toggleBought(item.key)} />
                  <span className="flex-1 text-sm font-medium">
                    {item.name}
                    {item.needsGlutenCheck && (
                      <span className="ml-2 inline-flex items-center gap-1 rounded bg-aviso-fondo px-2 py-0.5 text-[11px] text-aviso">
                        <TriangleAlert size={11} aria-hidden="true" /> Verificar Sin TACC
                      </span>
                    )}
                  </span>
                  <span className="text-sm font-bold">{formatQuantity(item.quantity, item.unit)}</span>
                </label>
                <button type="button" onClick={() => removeItem(item.key)} className="flex h-11 w-11 items-center justify-center text-cacao-suave hover:text-error">
                  <Trash2 size={17} aria-hidden="true" />
                  <span className="sr-only">Quitar {item.name}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleExport}
              disabled={!WEBHOOK_URL || status === 'sending' || items.length > MAX_EXPORT_ITEMS}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-tomate px-6 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FileSpreadsheet size={18} aria-hidden="true" />
              {status === 'sending' ? 'Exportando…' : status === 'error' ? 'Reintentar exportación' : 'Exportar a Excel'}
            </button>
            <button
              type="button"
              onClick={() => window.confirm('¿Vaciar toda la lista de compras?') && clearShoppingList()}
              className="min-h-12 rounded-full border border-borde-campo px-6 text-sm font-bold"
            >
              Vaciar lista
            </button>
          </div>

          <div aria-live="polite" className="mt-3 text-sm">
            {!WEBHOOK_URL && <p className="text-cacao-suave">La exportación a Excel todavía no está configurada.</p>}
            {items.length > MAX_EXPORT_ITEMS && <p className="text-error">Se pueden exportar hasta {MAX_EXPORT_ITEMS} ítems.</p>}
            {status === 'sent' && <p className="text-vegetariana">Enviamos tu lista para generar la planilla.</p>}
            {status === 'error' && <p className="text-error">{EXPORT_ERROR}</p>}
          </div>
        </>
      )}
    </>
  );
}

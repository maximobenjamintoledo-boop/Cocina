"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

/** Vuelve a pedir los datos del servidor sin recargar la página completa. */
export function RetryButton({ className }: { className?: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  return (
    <button
      type="button"
      className={className}
      disabled={pending}
      onClick={() => startTransition(() => router.refresh())}
    >
      {pending ? "Reintentando…" : "Reintentar"}
    </button>
  );
}

"use client";

import { useLanguage } from "@/context/LanguageContext";
import { STATUS_LABELS } from "@/data/translations";
import type { ClientStatus } from "@/types/client";

const STATUS_STYLES: Record<ClientStatus, string> = {
  Ativo: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25",
  Proposta: "bg-cyan-500/10 text-cyan-300 border-cyan-500/25",
  Lead: "bg-indigo-500/10 text-indigo-300 border-indigo-500/25",
  Pausado: "bg-amber-500/10 text-amber-300 border-amber-500/25",
};

const DOT_STYLES: Record<ClientStatus, string> = {
  Ativo: "bg-emerald-400",
  Proposta: "bg-cyan-400",
  Lead: "bg-indigo-400",
  Pausado: "bg-amber-400",
};

export function StatusBadge({ status }: { status: ClientStatus }) {
  const { locale } = useLanguage();

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium ${STATUS_STYLES[status]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${DOT_STYLES[status]}`} />
      {STATUS_LABELS[locale][status]}
    </span>
  );
}

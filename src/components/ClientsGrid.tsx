"use client";

import { motion } from "framer-motion";
import { Calendar, Eye, Mail, Pencil, Trash2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { formatCurrency, formatDate } from "@/lib/formatters";
import type { Client } from "@/types/client";
import { StatusBadge } from "./StatusBadge";

interface ClientsGridProps {
  clients: Client[];
  onView: (client: Client) => void;
  onEdit: (client: Client) => void;
  onDelete: (client: Client) => void;
}

export function ClientsGrid({
  clients,
  onView,
  onEdit,
  onDelete,
}: ClientsGridProps) {
  const { locale, t } = useLanguage();

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {clients.map((client, idx) => (
        <motion.article
          key={client.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: Math.min(idx * 0.03, 0.24) }}
          className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-surface p-5 transition hover:border-white/[0.16]"
        >
          <div>
            {/* Top row */}
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="rounded border border-white/[0.08] bg-background px-1.5 py-0.5 font-mono text-[10px] text-text-secondary">
                    {client.id}
                  </span>
                  <span className="truncate rounded border border-white/[0.06] bg-background/60 px-2 py-0.5 text-[11px] text-text-secondary">
                    {client.segment}
                  </span>
                </div>
                <h3 className="mt-2.5 truncate text-base font-semibold text-text-primary">
                  {client.company}
                </h3>
                <p className="truncate text-sm text-text-secondary">
                  {client.name}
                </p>
              </div>
              <StatusBadge status={client.status} />
            </div>

            {/* Contact & Notes */}
            <div className="mt-4 space-y-2 border-t border-white/[0.06] pt-4 text-xs text-text-secondary">
              {client.email && (
                <div className="flex items-center gap-2 truncate">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-indigo-400" aria-hidden="true" />
                  <span className="truncate">{client.email}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 shrink-0 text-accent-cyan" aria-hidden="true" />
                <span>
                  {t.table.nextContact}:{" "}
                  <span className="font-mono text-text-primary">
                    {formatDate(client.nextContact, locale)}
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Footer row */}
          <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-text-secondary">
                {t.table.contractValue}
              </span>
              <span className="font-mono text-base font-bold text-text-primary">
                {formatCurrency(client.contractValue, locale)}
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onView(client)}
                title={t.actions.viewDetails}
                aria-label={`${t.actions.viewDetails} ${client.company}`}
                className="rounded-lg border border-white/[0.06] bg-background p-2 text-text-secondary transition hover:border-cyan-500/30 hover:text-accent-cyan"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onEdit(client)}
                title={t.actions.edit}
                aria-label={`${t.actions.edit} ${client.company}`}
                className="rounded-lg border border-white/[0.06] bg-background p-2 text-text-secondary transition hover:border-indigo-500/30 hover:text-indigo-300"
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onDelete(client)}
                title={t.actions.delete}
                aria-label={`${t.actions.delete} ${client.company}`}
                className="rounded-lg border border-white/[0.06] bg-background p-2 text-text-secondary transition hover:border-rose-500/30 hover:text-rose-300"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

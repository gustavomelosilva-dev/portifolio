"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  Calendar,
  FileText,
  Mail,
  Pencil,
  Phone,
  Trash2,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { formatCurrency, formatDate } from "@/lib/formatters";
import type { Client } from "@/types/client";
import { StatusBadge } from "./StatusBadge";

interface ClientDetailsModalProps {
  client: Client | null;
  onClose: () => void;
  onEdit: (client: Client) => void;
  onDelete: (client: Client) => void;
}

export function ClientDetailsModal({
  client,
  onClose,
  onEdit,
  onDelete,
}: ClientDetailsModalProps) {
  const { locale, t } = useLanguage();

  useEffect(() => {
    if (!client) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [client, onClose]);

  return (
    <AnimatePresence>
      {client && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="client-details-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/[0.1] bg-surface p-6 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded border border-white/[0.08] bg-background px-2 py-0.5 font-mono text-xs text-text-secondary">
                    {client.id}
                  </span>
                  <StatusBadge status={client.status} />
                </div>
                <h2
                  id="client-details-title"
                  className="mt-2.5 text-xl font-bold text-text-primary"
                >
                  {client.company}
                </h2>
                <p className="text-sm text-text-secondary">{client.name}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.actions.close}
                className="rounded-lg p-1.5 text-text-secondary transition hover:bg-white/[0.06] hover:text-text-primary"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="mt-5 space-y-5">
              {/* Highlight Value */}
              <div className="flex items-center justify-between rounded-xl border border-indigo-500/20 bg-indigo-500/5 px-4 py-3">
                <div>
                  <span className="text-xs text-text-secondary">
                    {t.modal.details.contractValue}
                  </span>
                  <p className="mt-0.5 font-mono text-2xl font-bold text-text-primary">
                    {formatCurrency(client.contractValue, locale)}
                  </p>
                </div>
                <span className="rounded-lg border border-white/[0.08] bg-background px-3 py-1 text-xs font-medium text-text-secondary">
                  {client.segment}
                </span>
              </div>

              {/* Contact & Timeline */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.06] bg-background/60 p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                    {t.modal.details.contactInfo}
                  </h3>
                  <div className="mt-3 space-y-2.5 text-xs text-text-primary">
                    <div className="flex items-center gap-2">
                      <Building2
                        className="h-3.5 w-3.5 shrink-0 text-indigo-400"
                        aria-hidden="true"
                      />
                      <span className="truncate">{client.company}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail
                        className="h-3.5 w-3.5 shrink-0 text-accent-cyan"
                        aria-hidden="true"
                      />
                      <span className="truncate">{client.email || "—"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone
                        className="h-3.5 w-3.5 shrink-0 text-indigo-400"
                        aria-hidden="true"
                      />
                      <span className="font-mono">{client.phone || "—"}</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.06] bg-background/60 p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                    {t.modal.details.timeline}
                  </h3>
                  <div className="mt-3 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-text-secondary">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {t.modal.details.startDate}
                      </span>
                      <span className="font-mono text-text-primary">
                        {formatDate(client.startDate, locale)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-text-secondary">
                        <Calendar
                          className="h-3.5 w-3.5 text-accent-cyan"
                          aria-hidden="true"
                        />
                        {t.modal.details.nextContact}
                      </span>
                      <span className="font-mono text-accent-cyan">
                        {formatDate(client.nextContact, locale)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div className="rounded-xl border border-white/[0.06] bg-background/60 p-4">
                <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-text-secondary">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.modal.details.notes}
                </h3>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-text-primary/90">
                  {client.notes || t.modal.details.noNotes}
                </p>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
              <button
                type="button"
                onClick={() => {
                  const target = client;
                  onClose();
                  onDelete(target);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/20 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.actions.delete}</span>
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-white/[0.08] bg-background px-4 py-2 text-xs font-medium text-text-secondary transition hover:text-text-primary"
                >
                  {t.actions.close}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = client;
                    onClose();
                    onEdit(target);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.actions.edit}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

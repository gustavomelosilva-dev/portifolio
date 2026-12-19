"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { Client } from "@/types/client";

interface DeleteConfirmModalProps {
  client: Client | null;
  onCancel: () => void;
  onConfirm: (client: Client) => void;
}

export function DeleteConfirmModal({
  client,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    if (!client) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [client, onCancel]);

  return (
    <AnimatePresence>
      {client && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-confirm-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.16 }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-white/[0.1] bg-surface p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-400">
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2
                    id="delete-confirm-title"
                    className="text-base font-semibold text-text-primary"
                  >
                    {t.modal.deleteTitle}
                  </h2>
                  <p className="mt-0.5 font-mono text-xs text-text-secondary">
                    {client.company} ({client.id})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onCancel}
                aria-label={t.actions.close}
                className="rounded-lg p-1 text-text-secondary transition hover:bg-white/[0.06] hover:text-text-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-text-secondary">
              {t.modal.deleteMessage}
            </p>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="rounded-xl border border-white/[0.08] bg-background px-4 py-2 text-xs font-medium text-text-secondary transition hover:text-text-primary"
              >
                {t.actions.cancel}
              </button>
              <button
                type="button"
                onClick={() => onConfirm(client)}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-rose-500"
              >
                {t.actions.confirmDelete}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

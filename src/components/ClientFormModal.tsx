"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { STATUS_LABELS } from "@/data/translations";
import { isValidEmail, sanitizeTextInput } from "@/lib/security";
import type { Client, ClientFormData, ClientStatus } from "@/types/client";

interface ClientFormModalProps {
  isOpen: boolean;
  editingClient: Client | null;
  onClose: () => void;
  onSubmit: (data: ClientFormData) => void;
}

const STATUS_OPTIONS: ClientStatus[] = ["Lead", "Proposta", "Ativo", "Pausado"];

function getInitialFormState(client: Client | null): ClientFormData {
  const today = new Date().toISOString().slice(0, 10);
  if (client) {
    return {
      name: client.name,
      company: client.company,
      email: client.email,
      phone: client.phone,
      segment: client.segment,
      status: client.status,
      contractValue: client.contractValue,
      startDate: client.startDate,
      nextContact: client.nextContact,
      notes: client.notes,
    };
  }
  return {
    name: "",
    company: "",
    email: "",
    phone: "",
    segment: "",
    status: "Lead",
    contractValue: 0,
    startDate: today,
    nextContact: today,
    notes: "",
  };
}

export function ClientFormModal({
  isOpen,
  editingClient,
  onClose,
  onSubmit,
}: ClientFormModalProps) {
  const { locale, t } = useLanguage();
  const [form, setForm] = useState<ClientFormData>(() =>
    getInitialFormState(editingClient)
  );
  const [valueInput, setValueInput] = useState<string>(
    editingClient ? String(editingClient.contractValue) : ""
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setForm(getInitialFormState(editingClient));
      setValueInput(editingClient ? String(editingClient.contractValue) : "");
      setError(null);
    }
  }, [isOpen, editingClient]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = sanitizeTextInput(form.name, 120);
    const company = sanitizeTextInput(form.company, 120);
    const segment = sanitizeTextInput(form.segment, 80);
    const email = sanitizeTextInput(form.email, 160);
    const phone = sanitizeTextInput(form.phone, 40);
    const notes = sanitizeTextInput(form.notes, 1000, true);

    if (!name || !company || !segment) {
      setError(t.modal.validation.required);
      return;
    }

    if (email && !isValidEmail(email)) {
      setError(t.modal.validation.invalidEmail);
      return;
    }

    const parsedValue = valueInput.trim() === "" ? 0 : Number(valueInput);
    if (!Number.isFinite(parsedValue) || parsedValue < 0) {
      setError(t.modal.validation.invalidValue);
      return;
    }

    onSubmit({
      name,
      company,
      email,
      phone,
      segment,
      status: form.status,
      contractValue: Math.round(parsedValue * 100) / 100,
      startDate: form.startDate,
      nextContact: form.nextContact,
      notes,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="client-form-title"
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
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.1] bg-surface p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <h2
                id="client-form-title"
                className="text-lg font-semibold text-text-primary"
              >
                {editingClient ? t.modal.editTitle : t.modal.createTitle}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.actions.close}
                className="rounded-lg p-1.5 text-text-secondary transition hover:bg-white/[0.06] hover:text-text-primary"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                    {t.modal.fields.name}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={t.modal.placeholders.name}
                    className="w-full rounded-xl border border-white/[0.08] bg-background px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-indigo-500/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                    {t.modal.fields.company}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={form.company}
                    onChange={(e) =>
                      setForm({ ...form, company: e.target.value })
                    }
                    placeholder={t.modal.placeholders.company}
                    className="w-full rounded-xl border border-white/[0.08] bg-background px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-indigo-500/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                    {t.modal.fields.email}
                  </label>
                  <input
                    type="email"
                    maxLength={160}
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder={t.modal.placeholders.email}
                    className="w-full rounded-xl border border-white/[0.08] bg-background px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-indigo-500/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                    {t.modal.fields.phone}
                  </label>
                  <input
                    type="text"
                    maxLength={40}
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder={t.modal.placeholders.phone}
                    className="w-full rounded-xl border border-white/[0.08] bg-background px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-indigo-500/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                    {t.modal.fields.segment}
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={80}
                    value={form.segment}
                    onChange={(e) =>
                      setForm({ ...form, segment: e.target.value })
                    }
                    placeholder={t.modal.placeholders.segment}
                    className="w-full rounded-xl border border-white/[0.08] bg-background px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-indigo-500/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                    {t.modal.fields.status}
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        status: e.target.value as ClientStatus,
                      })
                    }
                    className="w-full rounded-xl border border-white/[0.08] bg-background px-3.5 py-2.5 text-sm text-text-primary focus:border-indigo-500/60 focus:outline-none"
                  >
                    {STATUS_OPTIONS.map((status) => (
                      <option key={status} value={status}>
                        {STATUS_LABELS[locale][status]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                    {t.modal.fields.contractValue}
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="100"
                    value={valueInput}
                    onChange={(e) => setValueInput(e.target.value)}
                    placeholder="25000"
                    className="w-full rounded-xl border border-white/[0.08] bg-background px-3.5 py-2.5 font-mono text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-indigo-500/60 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                      {t.modal.fields.startDate}
                    </label>
                    <input
                      type="date"
                      value={form.startDate}
                      onChange={(e) =>
                        setForm({ ...form, startDate: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/[0.08] bg-background px-2.5 py-2.5 font-mono text-xs text-text-primary focus:border-indigo-500/60 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                      {t.modal.fields.nextContact}
                    </label>
                    <input
                      type="date"
                      value={form.nextContact}
                      onChange={(e) =>
                        setForm({ ...form, nextContact: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/[0.08] bg-background px-2.5 py-2.5 font-mono text-xs text-text-primary focus:border-indigo-500/60 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                  {t.modal.fields.notes}
                </label>
                <textarea
                  rows={3}
                  maxLength={1000}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder={t.modal.placeholders.notes}
                  className="w-full rounded-xl border border-white/[0.08] bg-background px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/60 focus:border-indigo-500/60 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-white/[0.08] pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-white/[0.08] bg-background px-4 py-2 text-xs font-medium text-text-secondary transition hover:text-text-primary sm:text-sm"
                >
                  {t.actions.cancel}
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:brightness-110 sm:text-sm"
                >
                  {editingClient ? t.actions.save : t.actions.create}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

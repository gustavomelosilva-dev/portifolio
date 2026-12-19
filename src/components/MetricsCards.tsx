"use client";

import { motion } from "framer-motion";
import { Briefcase, CheckCircle2, Handshake, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { formatCurrency } from "@/lib/formatters";
import type { Client } from "@/types/client";

interface MetricsCardsProps {
  clients: Client[];
}

export function MetricsCards({ clients }: MetricsCardsProps) {
  const { locale, t } = useLanguage();

  const totalClients = clients.length;
  const activeClients = clients.filter((c) => c.status === "Ativo").length;
  const negotiationClients = clients.filter(
    (c) => c.status === "Proposta" || c.status === "Lead"
  ).length;
  const totalValue = clients.reduce((sum, c) => sum + c.contractValue, 0);

  const cards = [
    {
      label: t.metrics.totalClients,
      value: String(totalClients),
      hint: t.metrics.totalClientsHint,
      icon: Users,
      accent: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
    },
    {
      label: t.metrics.activeClients,
      value: String(activeClients),
      hint: t.metrics.activeClientsHint,
      icon: CheckCircle2,
      accent: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    },
    {
      label: t.metrics.inNegotiation,
      value: String(negotiationClients),
      hint: t.metrics.inNegotiationHint,
      icon: Handshake,
      accent: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    },
    {
      label: t.metrics.portfolioValue,
      value: formatCurrency(totalValue, locale),
      hint: t.metrics.portfolioValueHint,
      icon: Briefcase,
      accent: "text-indigo-300 bg-indigo-500/10 border-indigo-500/20",
    },
  ];

  return (
    <section
      aria-label="Executive metrics"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: idx * 0.05 }}
            className="rounded-2xl border border-white/[0.08] bg-surface p-5 transition hover:border-white/[0.15]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                  {card.label}
                </p>
                <p className="mt-2 font-mono text-2xl font-bold tracking-tight text-text-primary">
                  {card.value}
                </p>
              </div>
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${card.accent}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
            </div>
            <p className="mt-3 text-xs text-text-secondary">{card.hint}</p>
          </motion.div>
        );
      })}
    </section>
  );
}

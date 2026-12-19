"use client";

import { Layers, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface HeaderProps {
  onNewClient: () => void;
  onRestoreDemo: () => void;
  onClearAll: () => void;
  hasClients: boolean;
}

export function Header({
  onNewClient,
  onRestoreDemo,
  onClearAll,
  hasClients,
}: HeaderProps) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 text-accent-cyan shadow-lg shadow-indigo-500/10">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-tight text-text-primary">
                Client<span className="text-accent-cyan">Hub</span>
              </span>
              <span className="hidden rounded-md border border-white/[0.08] bg-surface px-1.5 py-0.5 font-mono text-[10px] text-text-secondary sm:inline-block">
                v1.0
              </span>
            </div>
            <p className="text-xs text-text-secondary">{t.header.subtitle}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Demo reset / clear */}
          <button
            type="button"
            onClick={onRestoreDemo}
            title={t.header.restoreDemo}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-surface px-2.5 py-2 text-xs font-medium text-text-secondary transition hover:border-white/20 hover:text-text-primary"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden md:inline">{t.header.restoreDemo}</span>
          </button>

          {hasClients && (
            <button
              type="button"
              onClick={onClearAll}
              title={t.header.clearAll}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-surface px-2.5 py-2 text-xs font-medium text-text-secondary transition hover:border-rose-500/30 hover:text-rose-300"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">{t.header.clearAll}</span>
            </button>
          )}

          {/* Language Toggle PT | EN */}
          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center rounded-lg border border-white/[0.08] bg-surface p-0.5 font-mono text-xs"
          >
            <button
              type="button"
              onClick={() => setLocale("pt")}
              aria-pressed={locale === "pt"}
              className={`rounded-md px-2.5 py-1.5 font-medium transition ${
                locale === "pt"
                  ? "bg-indigo-500/20 text-indigo-300"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              PT
            </button>
            <span className="text-white/15" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`rounded-md px-2.5 py-1.5 font-medium transition ${
                locale === "en"
                  ? "bg-cyan-500/20 text-cyan-300"
                  : "text-text-secondary hover:text-text-primary"
              }`}
            >
              EN
            </button>
          </div>

          {/* Primary CTA */}
          <button
            type="button"
            onClick={onNewClient}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 px-3.5 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 sm:text-sm"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{t.header.newClient.replace(/^\+\s*/, "")}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

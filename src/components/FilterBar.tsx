"use client";

import { LayoutGrid, List, Search, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { STATUS_LABELS } from "@/data/translations";
import type { ClientStatus, StatusFilter, ViewMode } from "@/types/client";

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  statusFilter: StatusFilter;
  onStatusFilterChange: (status: StatusFilter) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  filteredCount: number;
  totalCount: number;
}

const STATUS_OPTIONS: StatusFilter[] = [
  "Todos",
  "Lead",
  "Proposta",
  "Ativo",
  "Pausado",
];

export function FilterBar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  viewMode,
  onViewModeChange,
  filteredCount,
  totalCount,
}: FilterBarProps) {
  const { locale, t } = useLanguage();

  const getFilterLabel = (status: StatusFilter) => {
    if (status === "Todos") return t.controls.filterAll;
    return STATUS_LABELS[locale][status as ClientStatus];
  };

  return (
    <section
      aria-label="Filters and view controls"
      className="flex flex-col gap-3 rounded-2xl border border-white/[0.08] bg-surface p-4 lg:flex-row lg:items-center lg:justify-between"
    >
      {/* Search Input */}
      <div className="relative flex-1 lg:max-w-sm">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
          aria-hidden="true"
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={t.controls.searchPlaceholder}
          aria-label={t.controls.searchPlaceholder}
          className="w-full rounded-xl border border-white/[0.08] bg-background py-2 pl-9 pr-8 text-sm text-text-primary placeholder:text-text-secondary/70 focus:border-indigo-500/60 focus:outline-none focus:ring-1 focus:ring-indigo-500/40"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-text-secondary hover:text-text-primary"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Status Pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        {STATUS_OPTIONS.map((status) => {
          const active = statusFilter === status;
          return (
            <button
              key={status}
              type="button"
              onClick={() => onStatusFilterChange(status)}
              aria-pressed={active}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                active
                  ? "border-indigo-500/40 bg-indigo-500/15 text-indigo-300"
                  : "border-white/[0.06] bg-background/60 text-text-secondary hover:border-white/15 hover:text-text-primary"
              }`}
            >
              {getFilterLabel(status)}
            </button>
          );
        })}
      </div>

      {/* Right controls: Count + View Switcher */}
      <div className="flex items-center justify-between gap-3 lg:justify-end">
        <span className="font-mono text-xs text-text-secondary">
          {filteredCount}/{totalCount} {t.controls.showingCount}
        </span>

        <div
          role="group"
          aria-label="View mode"
          className="inline-flex items-center rounded-xl border border-white/[0.08] bg-background p-0.5"
        >
          <button
            type="button"
            onClick={() => onViewModeChange("table")}
            aria-pressed={viewMode === "table"}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              viewMode === "table"
                ? "bg-surface text-text-primary shadow-sm"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            <List className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.controls.viewTable}</span>
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange("grid")}
            aria-pressed={viewMode === "grid"}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              viewMode === "grid"
                ? "bg-surface text-text-primary shadow-sm"
                : "text-text-secondary hover:text-text-primary"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.controls.viewGrid}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

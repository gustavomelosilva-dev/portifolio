"use client";

import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { formatCurrency, formatDate } from "@/lib/formatters";
import type { Client, SortDirection, SortField } from "@/types/client";
import { StatusBadge } from "./StatusBadge";

interface ClientsTableProps {
  clients: Client[];
  sortField: SortField;
  sortDirection: SortDirection;
  onSort: (field: SortField) => void;
  onView: (client: Client) => void;
  onEdit: (client: Client) => void;
  onDelete: (client: Client) => void;
}

export function ClientsTable({
  clients,
  sortField,
  sortDirection,
  onSort,
  onView,
  onEdit,
  onDelete,
}: ClientsTableProps) {
  const { locale, t } = useLanguage();

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-3.5 w-3.5 opacity-40" aria-hidden="true" />;
    }
    return sortDirection === "asc" ? (
      <ArrowUp className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
    ) : (
      <ArrowDown className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
    );
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-surface">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-white/[0.08] bg-background/50 text-xs font-medium uppercase tracking-wider text-text-secondary">
              <th className="px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => onSort("company")}
                  className="inline-flex items-center gap-1.5 transition hover:text-text-primary"
                >
                  <span>{t.table.clientCompany}</span>
                  {renderSortIcon("company")}
                </button>
              </th>
              <th className="px-4 py-3.5">{t.table.segment}</th>
              <th className="px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => onSort("status")}
                  className="inline-flex items-center gap-1.5 transition hover:text-text-primary"
                >
                  <span>{t.table.status}</span>
                  {renderSortIcon("status")}
                </button>
              </th>
              <th className="px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => onSort("contractValue")}
                  className="inline-flex items-center gap-1.5 transition hover:text-text-primary"
                >
                  <span>{t.table.contractValue}</span>
                  {renderSortIcon("contractValue")}
                </button>
              </th>
              <th className="px-4 py-3.5">
                <button
                  type="button"
                  onClick={() => onSort("nextContact")}
                  className="inline-flex items-center gap-1.5 transition hover:text-text-primary"
                >
                  <span>{t.table.nextContact}</span>
                  {renderSortIcon("nextContact")}
                </button>
              </th>
              <th className="px-5 py-3.5 text-right">{t.table.actions}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {clients.map((client) => (
              <tr
                key={client.id}
                className="group transition hover:bg-surface-hover/70"
              >
                <td className="px-5 py-4">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-text-primary">
                        {client.company}
                      </span>
                      <span className="rounded border border-white/[0.08] bg-background px-1.5 py-0.5 font-mono text-[10px] text-text-secondary">
                        {client.id}
                      </span>
                    </div>
                    <span className="mt-0.5 text-xs text-text-secondary">
                      {client.name}
                      {client.email ? ` • ${client.email}` : ""}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <span className="inline-flex rounded-md border border-white/[0.08] bg-background/70 px-2 py-0.5 text-xs text-text-secondary">
                    {client.segment}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <StatusBadge status={client.status} />
                </td>
                <td className="px-4 py-4 font-mono text-sm font-medium text-text-primary">
                  {formatCurrency(client.contractValue, locale)}
                </td>
                <td className="px-4 py-4 font-mono text-xs text-text-secondary">
                  {formatDate(client.nextContact, locale)}
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="inline-flex items-center justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => onView(client)}
                      title={t.actions.viewDetails}
                      aria-label={`${t.actions.viewDetails} ${client.company}`}
                      className="rounded-lg p-2 text-text-secondary transition hover:bg-white/[0.06] hover:text-accent-cyan"
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onEdit(client)}
                      title={t.actions.edit}
                      aria-label={`${t.actions.edit} ${client.company}`}
                      className="rounded-lg p-2 text-text-secondary transition hover:bg-white/[0.06] hover:text-indigo-300"
                    >
                      <Pencil className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(client)}
                      title={t.actions.delete}
                      aria-label={`${t.actions.delete} ${client.company}`}
                      className="rounded-lg p-2 text-text-secondary transition hover:bg-rose-500/10 hover:text-rose-300"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

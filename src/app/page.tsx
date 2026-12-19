"use client";

import { useEffect, useMemo, useState } from "react";
import { Plus, RotateCcw, Users } from "lucide-react";
import { ClientDetailsModal } from "@/components/ClientDetailsModal";
import { ClientFormModal } from "@/components/ClientFormModal";
import { ClientsGrid } from "@/components/ClientsGrid";
import { ClientsTable } from "@/components/ClientsTable";
import { DeleteConfirmModal } from "@/components/DeleteConfirmModal";
import { FilterBar } from "@/components/FilterBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MetricsCards } from "@/components/MetricsCards";
import { useLanguage } from "@/context/LanguageContext";
import { SEED_CLIENTS } from "@/data/seedClients";
import {
  clearClientsStorage,
  generateClientId,
  loadClientsFromStorage,
  saveClientsToStorage,
} from "@/lib/storage";
import type {
  Client,
  ClientFormData,
  SortDirection,
  SortField,
  StatusFilter,
  ViewMode,
} from "@/types/client";

export default function ClientHubPage() {
  const { t } = useLanguage();

  const [clients, setClients] = useState<Client[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("Todos");
  const [viewMode, setViewMode] = useState<ViewMode>("table");
  const [sortField, setSortField] = useState<SortField>("nextContact");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [viewingClient, setViewingClient] = useState<Client | null>(null);
  const [deletingClient, setDeletingClient] = useState<Client | null>(null);

  // Load initial data from localStorage exclusively on the client
  useEffect(() => {
    const stored = loadClientsFromStorage();
    if (stored === null) {
      setClients(SEED_CLIENTS);
      saveClientsToStorage(SEED_CLIENTS);
    } else {
      setClients(stored);
    }
    setIsHydrated(true);
  }, []);

  // Persist changes to localStorage only after hydration
  useEffect(() => {
    if (!isHydrated) return;
    saveClientsToStorage(clients);
  }, [clients, isHydrated]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const filteredAndSortedClients = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = clients.filter((client) => {
      const matchesStatus =
        statusFilter === "Todos" || client.status === statusFilter;
      if (!matchesStatus) return false;

      if (!query) return true;
      return (
        client.name.toLowerCase().includes(query) ||
        client.company.toLowerCase().includes(query) ||
        client.segment.toLowerCase().includes(query)
      );
    });

    const sorted = [...filtered].sort((a, b) => {
      let comparison = 0;
      if (sortField === "contractValue") {
        comparison = a.contractValue - b.contractValue;
      } else {
        comparison = String(a[sortField]).localeCompare(String(b[sortField]));
      }
      return sortDirection === "asc" ? comparison : -comparison;
    });

    return sorted;
  }, [clients, searchQuery, statusFilter, sortField, sortDirection]);

  const handleOpenNew = () => {
    setEditingClient(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (client: Client) => {
    setEditingClient(client);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (data: ClientFormData) => {
    const now = new Date().toISOString();

    if (editingClient) {
      setClients((prev) =>
        prev.map((item) =>
          item.id === editingClient.id
            ? {
                ...item,
                ...data,
                updatedAt: now,
              }
            : item
        )
      );
    } else {
      const newClient: Client = {
        id: generateClientId(),
        ...data,
        createdAt: now,
        updatedAt: now,
      };
      setClients((prev) => [newClient, ...prev]);
    }

    setIsFormOpen(false);
    setEditingClient(null);
  };

  const handleConfirmDelete = (client: Client) => {
    setClients((prev) => prev.filter((item) => item.id !== client.id));
    setDeletingClient(null);
  };

  const handleRestoreDemo = () => {
    setClients(SEED_CLIENTS);
    saveClientsToStorage(SEED_CLIENTS);
    setSearchQuery("");
    setStatusFilter("Todos");
  };

  const handleClearAll = () => {
    setClients([]);
    clearClientsStorage();
    saveClientsToStorage([]);
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-background bg-grid-pattern">
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.12),transparent_65%)]"
      />

      <Header
        onNewClient={handleOpenNew}
        onRestoreDemo={handleRestoreDemo}
        onClearAll={handleClearAll}
        hasClients={clients.length > 0}
      />

      <main className="relative mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <MetricsCards clients={clients} />

        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          filteredCount={filteredAndSortedClients.length}
          totalCount={clients.length}
        />

        {!isHydrated ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-44 animate-pulse rounded-2xl border border-white/[0.06] bg-surface"
              />
            ))}
          </div>
        ) : filteredAndSortedClients.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/[0.12] bg-surface/60 px-6 py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.08] bg-background text-text-secondary">
              <Users className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-semibold text-text-primary">
              {t.empty.title}
            </h3>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-text-secondary">
              {t.empty.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRestoreDemo}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-background px-4 py-2 text-xs font-medium text-text-primary transition hover:border-white/20"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.empty.restoreButton}</span>
              </button>
              <button
                type="button"
                onClick={handleOpenNew}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.empty.addButton.replace(/^\+\s*/, "")}</span>
              </button>
            </div>
          </div>
        ) : viewMode === "table" ? (
          <ClientsTable
            clients={filteredAndSortedClients}
            sortField={sortField}
            sortDirection={sortDirection}
            onSort={handleSort}
            onView={setViewingClient}
            onEdit={handleOpenEdit}
            onDelete={setDeletingClient}
          />
        ) : (
          <ClientsGrid
            clients={filteredAndSortedClients}
            onView={setViewingClient}
            onEdit={handleOpenEdit}
            onDelete={setDeletingClient}
          />
        )}
      </main>

      <Footer />

      <ClientFormModal
        isOpen={isFormOpen}
        editingClient={editingClient}
        onClose={() => {
          setIsFormOpen(false);
          setEditingClient(null);
        }}
        onSubmit={handleFormSubmit}
      />

      <ClientDetailsModal
        client={viewingClient}
        onClose={() => setViewingClient(null)}
        onEdit={handleOpenEdit}
        onDelete={setDeletingClient}
      />

      <DeleteConfirmModal
        client={deletingClient}
        onCancel={() => setDeletingClient(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}

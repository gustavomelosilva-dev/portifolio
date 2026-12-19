import type { Client, ClientStatus } from "@/types/client";
import { isValidDateString, sanitizeTextInput } from "@/lib/security";

export const CLIENTS_STORAGE_KEY = "clienthub_clients_v1";

const VALID_STATUSES: ReadonlySet<ClientStatus> = new Set([
  "Lead",
  "Proposta",
  "Ativo",
  "Pausado",
]);

function isValidStatus(value: unknown): value is ClientStatus {
  return typeof value === "string" && VALID_STATUSES.has(value as ClientStatus);
}

export function validateAndSanitizeClient(raw: unknown): Client | null {
  if (!raw || typeof raw !== "object") return null;
  const record = raw as Record<string, unknown>;

  const id = sanitizeTextInput(record.id, 32);
  const name = sanitizeTextInput(record.name, 120);
  const company = sanitizeTextInput(record.company, 120);
  const email = sanitizeTextInput(record.email, 160);
  const phone = sanitizeTextInput(record.phone, 40);
  const segment = sanitizeTextInput(record.segment, 80);
  const notes = sanitizeTextInput(record.notes, 1000, true);
  const startDate = sanitizeTextInput(record.startDate, 10);
  const nextContact = sanitizeTextInput(record.nextContact, 10);
  const createdAt = sanitizeTextInput(record.createdAt, 40);
  const updatedAt = sanitizeTextInput(record.updatedAt, 40);

  if (!id || !name || !company || !isValidStatus(record.status)) {
    return null;
  }

  const contractValue =
    typeof record.contractValue === "number" &&
    Number.isFinite(record.contractValue) &&
    record.contractValue >= 0
      ? Math.round(record.contractValue * 100) / 100
      : 0;

  return {
    id,
    name,
    company,
    email,
    phone,
    segment: segment || "Geral",
    status: record.status,
    contractValue,
    startDate: isValidDateString(startDate) ? startDate : "2026-01-15",
    nextContact: isValidDateString(nextContact) ? nextContact : "2026-02-01",
    notes,
    createdAt: createdAt || new Date().toISOString(),
    updatedAt: updatedAt || new Date().toISOString(),
  };
}

/**
 * Safely reads and validates clients from localStorage.
 * Must only be called inside client-side useEffect / event handlers.
 */
export function loadClientsFromStorage(): Client[] | null {
  try {
    if (typeof window === "undefined" || !window.localStorage) return null;
    const raw = window.localStorage.getItem(CLIENTS_STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;

    const validClients = parsed
      .map(validateAndSanitizeClient)
      .filter((item): item is Client => item !== null);

    return validClients;
  } catch {
    return null;
  }
}

/**
 * Safely persists clients to localStorage inside a try/catch block.
 * Must only be called inside client-side useEffect / event handlers.
 */
export function saveClientsToStorage(clients: Client[]): boolean {
  try {
    if (typeof window === "undefined" || !window.localStorage) return false;
    window.localStorage.setItem(CLIENTS_STORAGE_KEY, JSON.stringify(clients));
    return true;
  } catch {
    return false;
  }
}

export function clearClientsStorage(): void {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    window.localStorage.removeItem(CLIENTS_STORAGE_KEY);
  } catch {
    // Ignore storage access errors in restricted environments
  }
}

export function generateClientId(): string {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `CLT-${randomNum}`;
}

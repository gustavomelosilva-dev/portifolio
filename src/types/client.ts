export type ClientStatus = "Lead" | "Proposta" | "Ativo" | "Pausado";

export type StatusFilter = "Todos" | ClientStatus;

export type ViewMode = "table" | "grid";

export type SortField =
  | "name"
  | "company"
  | "contractValue"
  | "nextContact"
  | "status";

export type SortDirection = "asc" | "desc";

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  segment: string;
  status: ClientStatus;
  contractValue: number;
  startDate: string;
  nextContact: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export type ClientFormData = Omit<Client, "id" | "createdAt" | "updatedAt">;

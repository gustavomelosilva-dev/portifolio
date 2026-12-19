export type ProjectStatus = "in-development" | "completed";

export interface Project {
  id: string;
  title: string;
  status: ProjectStatus;
  category: {
    pt: string;
    en: string;
  };
  description: {
    pt: string;
    en: string;
  };
  stack: string[];
  /**
   * Adicione o caminho da imagem em /public/projects/... (ex: "/projects/taskflow.png")
   * quando o preview estiver pronto.
   */
  image: string | null;
  /**
   * Preencha com a URL da demo publicada (ex: "https://taskflow.vercel.app")
   * para ativar o botão "Demo".
   */
  demoUrl: string | null;
  /**
   * Preencha com a URL do repositório no GitHub para ativar o botão "GitHub".
   */
  githubUrl: string | null;
}

export const PROJECTS: Project[] = [
  {
    id: "taskflow",
    title: "TaskFlow",
    status: "completed",
    category: {
      pt: "Produtividade & Fluxos",
      en: "Productivity & Workflows",
    },
    description: {
      pt: "Plataforma moderna de gerenciamento de tarefas e produtividade com foco em organização de fluxos.",
      en: "Modern task management and productivity platform focused on streamlined workflow organization.",
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    image: null,
    demoUrl: "https://taskflow-psi-lac-24.vercel.app/",
    githubUrl: "https://github.com/gustavomelosilva-dev/taskflow",
  },
  {
    id: "financetrack",
    title: "FinanceTrack",
    status: "completed",
    category: {
      pt: "Finanças & Dados",
      en: "Finance & Analytics",
    },
    description: {
      pt: "Aplicação web para controle financeiro pessoal, categorização de despesas e visualização de dados.",
      en: "Web application for personal finance tracking, expense categorization, and clear data visualization.",
    },
    stack: ["React", "TypeScript", "Tailwind CSS", "APIs REST", "PostgreSQL"],
    image: null,
    demoUrl: "https://financetrack-brown.vercel.app/",
    githubUrl: "https://github.com/gustavomelosilva-dev/financetrack",
  },
  {
    id: "clienthub",
    title: "ClientHub",
    status: "in-development",
    category: {
      pt: "CRM Simplificado",
      en: "Lightweight CRM",
    },
    description: {
      pt: "Sistema de gestão de clientes (CRM simplificado) para centralizar contatos, demandas e histórico.",
      en: "Client management system (lightweight CRM) to centralize contacts, requests, and interaction history.",
    },
    stack: ["Next.js", "TypeScript", "Node.js", "APIs REST", "Docker"],
    image: null,
    demoUrl: null,
    githubUrl: null,
  },
];

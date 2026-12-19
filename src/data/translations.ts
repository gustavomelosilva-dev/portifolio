import type { ClientStatus } from "@/types/client";

export type Locale = "pt" | "en";

export const STATUS_LABELS: Record<Locale, Record<ClientStatus, string>> = {
  pt: {
    Lead: "Lead",
    Proposta: "Proposta",
    Ativo: "Ativo",
    Pausado: "Pausado",
  },
  en: {
    Lead: "Lead",
    Proposta: "Proposal",
    Ativo: "Active",
    Pausado: "Paused",
  },
};

export interface Translations {
  header: {
    subtitle: string;
    newClient: string;
    restoreDemo: string;
    clearAll: string;
  };
  metrics: {
    totalClients: string;
    totalClientsHint: string;
    activeClients: string;
    activeClientsHint: string;
    inNegotiation: string;
    inNegotiationHint: string;
    portfolioValue: string;
    portfolioValueHint: string;
  };
  controls: {
    searchPlaceholder: string;
    filterAll: string;
    viewTable: string;
    viewGrid: string;
    sortBy: string;
    showingCount: string;
  };
  table: {
    clientCompany: string;
    segment: string;
    status: string;
    contractValue: string;
    nextContact: string;
    actions: string;
  };
  actions: {
    viewDetails: string;
    edit: string;
    delete: string;
    close: string;
    cancel: string;
    save: string;
    create: string;
    confirmDelete: string;
  };
  empty: {
    title: string;
    description: string;
    restoreButton: string;
    addButton: string;
  };
  modal: {
    createTitle: string;
    editTitle: string;
    detailsTitle: string;
    deleteTitle: string;
    deleteMessage: string;
    fields: {
      name: string;
      company: string;
      email: string;
      phone: string;
      segment: string;
      status: string;
      contractValue: string;
      startDate: string;
      nextContact: string;
      notes: string;
    };
    placeholders: {
      name: string;
      company: string;
      email: string;
      phone: string;
      segment: string;
      notes: string;
    };
    validation: {
      required: string;
      invalidEmail: string;
      invalidValue: string;
    };
    details: {
      contactInfo: string;
      timeline: string;
      startDate: string;
      nextContact: string;
      contractValue: string;
      notes: string;
      noNotes: string;
    };
  };
  footer: {
    lgpdNotice: string;
    rights: string;
    authorRole: string;
  };
}

export const translations: Record<Locale, Translations> = {
  pt: {
    header: {
      subtitle: "CRM Executivo & Gestão de Projetos",
      newClient: "+ Novo Cliente",
      restoreDemo: "Restaurar Demo",
      clearAll: "Limpar Dados",
    },
    metrics: {
      totalClients: "Total de Clientes",
      totalClientsHint: "Base cadastrada",
      activeClients: "Clientes Ativos",
      activeClientsHint: "Contratos em execução",
      inNegotiation: "Propostas em Negociação",
      inNegotiationHint: "Leads e propostas abertas",
      portfolioValue: "Valor Total em Carteira",
      portfolioValueHint: "Receita contratada & pipeline",
    },
    controls: {
      searchPlaceholder: "Buscar por nome, empresa ou segmento...",
      filterAll: "Todos",
      viewTable: "Tabela",
      viewGrid: "Grid",
      sortBy: "Ordenar",
      showingCount: "exibidos",
    },
    table: {
      clientCompany: "Cliente / Empresa",
      segment: "Segmento",
      status: "Status",
      contractValue: "Valor do Contrato",
      nextContact: "Próximo Contato",
      actions: "Ações",
    },
    actions: {
      viewDetails: "Ver detalhes",
      edit: "Editar",
      delete: "Excluir",
      close: "Fechar",
      cancel: "Cancelar",
      save: "Salvar Alterações",
      create: "Cadastrar Cliente",
      confirmDelete: "Sim, excluir",
    },
    empty: {
      title: "Nenhum cliente encontrado",
      description:
        "Ajuste os filtros de busca ou restaure os dados fictícios de demonstração.",
      restoreButton: "Restaurar Demo",
      addButton: "+ Novo Cliente",
    },
    modal: {
      createTitle: "Novo Cliente",
      editTitle: "Editar Cliente",
      detailsTitle: "Detalhes do Cliente",
      deleteTitle: "Confirmar exclusão",
      deleteMessage:
        "Tem certeza que deseja excluir este cliente? Esta ação remove o registro do armazenamento local.",
      fields: {
        name: "Nome do Contato *",
        company: "Empresa *",
        email: "E-mail",
        phone: "Telefone",
        segment: "Segmento *",
        status: "Status *",
        contractValue: "Valor do Contrato (R$)",
        startDate: "Data de Início",
        nextContact: "Próximo Contato",
        notes: "Notas do Projeto",
      },
      placeholders: {
        name: "Ex: Mariana Costa",
        company: "Ex: NortePay Soluções",
        email: "contato@empresa-exemplo.com.br",
        phone: "(11) 99999-0000",
        segment: "Ex: Fintech, SaaS B2B, E-commerce",
        notes: "Escopo, entregáveis, próximos passos...",
      },
      validation: {
        required: "Preencha os campos obrigatórios (Nome, Empresa e Segmento).",
        invalidEmail: "Informe um endereço de e-mail válido.",
        invalidValue: "O valor do contrato deve ser um número positivo.",
      },
      details: {
        contactInfo: "Informações de Contato",
        timeline: "Cronograma",
        startDate: "Início",
        nextContact: "Próximo Contato",
        contractValue: "Valor do Contrato",
        notes: "Notas e Escopo",
        noNotes: "Nenhuma observação registrada para este cliente.",
      },
    },
    footer: {
      lgpdNotice:
        "Aplicação de demonstração front-end (LGPD / Marco Civil): todos os registros exibidos são fictícios e armazenados exclusivamente no seu navegador (localStorage), sem envio a servidores externos.",
      rights: "Desenvolvido por",
      authorRole: "Full Stack Developer",
    },
  },
  en: {
    header: {
      subtitle: "Executive CRM & Project Management",
      newClient: "+ New Client",
      restoreDemo: "Restore Demo",
      clearAll: "Clear Data",
    },
    metrics: {
      totalClients: "Total Clients",
      totalClientsHint: "Registered accounts",
      activeClients: "Active Clients",
      activeClientsHint: "Ongoing contracts",
      inNegotiation: "Proposals in Pipeline",
      inNegotiationHint: "Leads & open proposals",
      portfolioValue: "Total Portfolio Value",
      portfolioValueHint: "Contracted & pipeline value",
    },
    controls: {
      searchPlaceholder: "Search by name, company, or segment...",
      filterAll: "All",
      viewTable: "Table",
      viewGrid: "Grid",
      sortBy: "Sort",
      showingCount: "shown",
    },
    table: {
      clientCompany: "Client / Company",
      segment: "Segment",
      status: "Status",
      contractValue: "Contract Value",
      nextContact: "Next Contact",
      actions: "Actions",
    },
    actions: {
      viewDetails: "View details",
      edit: "Edit",
      delete: "Delete",
      close: "Close",
      cancel: "Cancel",
      save: "Save Changes",
      create: "Create Client",
      confirmDelete: "Yes, delete",
    },
    empty: {
      title: "No clients found",
      description:
        "Try adjusting your search filters or restore the fictional demo dataset.",
      restoreButton: "Restore Demo",
      addButton: "+ New Client",
    },
    modal: {
      createTitle: "New Client",
      editTitle: "Edit Client",
      detailsTitle: "Client Details",
      deleteTitle: "Confirm deletion",
      deleteMessage:
        "Are you sure you want to delete this client? This removes the record from local browser storage.",
      fields: {
        name: "Contact Name *",
        company: "Company *",
        email: "Email",
        phone: "Phone",
        segment: "Segment *",
        status: "Status *",
        contractValue: "Contract Value ($)",
        startDate: "Start Date",
        nextContact: "Next Contact",
        notes: "Project Notes",
      },
      placeholders: {
        name: "e.g. Mariana Costa",
        company: "e.g. NortePay Solutions",
        email: "contact@example-company.com",
        phone: "+55 (11) 99999-0000",
        segment: "e.g. Fintech, SaaS B2B, E-commerce",
        notes: "Scope, deliverables, next steps...",
      },
      validation: {
        required: "Please fill in required fields (Name, Company, and Segment).",
        invalidEmail: "Please enter a valid email address.",
        invalidValue: "Contract value must be a non-negative number.",
      },
      details: {
        contactInfo: "Contact Information",
        timeline: "Timeline",
        startDate: "Start Date",
        nextContact: "Next Contact",
        contractValue: "Contract Value",
        notes: "Notes & Scope",
        noNotes: "No notes recorded for this client yet.",
      },
    },
    footer: {
      lgpdNotice:
        "Front-end portfolio demo (LGPD / Privacy): all displayed records are fictional and stored strictly in your browser (localStorage), with no transmission to external servers.",
      rights: "Built by",
      authorRole: "Full Stack Developer",
    },
  },
};

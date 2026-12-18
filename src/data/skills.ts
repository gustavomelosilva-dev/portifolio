export interface SkillCategory {
  id: string;
  title: {
    pt: string;
    en: string;
  };
  subtitle: {
    pt: string;
    en: string;
  };
  items: Array<{
    name: string;
    label?: {
      pt: string;
      en: string;
    };
  }>;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: {
      pt: "Frontend",
      en: "Frontend",
    },
    subtitle: {
      pt: "Interfaces responsivas, acessíveis e tipadas",
      en: "Responsive, accessible, and type-safe interfaces",
    },
    items: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    id: "backend",
    title: {
      pt: "Backend & Banco de Dados",
      en: "Backend & Database",
    },
    subtitle: {
      pt: "Lógica de servidor, integrações e persistência",
      en: "Server logic, API integrations, and data persistence",
    },
    items: [
      { name: "Node.js" },
      {
        name: "APIs REST",
        label: {
          pt: "APIs REST",
          en: "REST APIs",
        },
      },
      { name: "PostgreSQL" },
    ],
  },
  {
    id: "workflow",
    title: {
      pt: "Ferramentas & Workflow",
      en: "Tools & Workflow",
    },
    subtitle: {
      pt: "Versionamento, deploy e produtividade técnica",
      en: "Version control, deployment, and engineering velocity",
    },
    items: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Docker" },
      { name: "Vercel" },
      {
        name: "IA aplicada ao desenvolvimento",
        label: {
          pt: "IA aplicada ao desenvolvimento",
          en: "AI-assisted development",
        },
      },
    ],
  },
];

export type Locale = "pt" | "en";

export const TRANSLATIONS = {
  pt: {
    nav: {
      about: "Sobre",
      projects: "Projetos",
      stack: "Stack",
      contact: "Contato",
      menuOpen: "Abrir menu",
      menuClose: "Fechar menu",
      langAria: "Alternar idioma para Inglês",
    },
    hero: {
      status: "Disponível para oportunidades",
      role: "Full Stack Developer",
      headline: "Gustavo Melo Silva",
      subheadline:
        "Desenvolvedor Full Stack construindo aplicações web modernas, escaláveis e bem estruturadas.",
      ctaProjects: "Ver Projetos",
      ctaContact: "Entrar em Contato",
      githubAria: "GitHub de Gustavo Melo Silva",
      linkedinAria: "LinkedIn de Gustavo Melo Silva",
    },
    about: {
      eyebrow: "Sobre mim",
      title: "Construindo software com clareza técnica e foco em produto.",
      paragraph1:
        "Sou estudante de Análise e Desenvolvimento de Sistemas (ADS), com ensino médio concluído em 2026, focado em desenvolvimento web Full Stack. Busco unir código limpo, boas práticas de arquitetura e atenção real à experiência de quem usa a aplicação.",
      paragraph2:
        "Utilizo ferramentas modernas de inteligência artificial de forma estratégica no fluxo de desenvolvimento para acelerar entregas, validar hipóteses e manter clareza técnica e qualidade em cada camada do projeto.",
      cards: [
        {
          label: "Formação",
          value: "Análise e Desenvolvimento de Sistemas (ADS)",
          detail: "Ensino médio concluído em 2026",
        },
        {
          label: "Foco",
          value: "Full Stack Web",
          detail: "Frontend moderno, APIs REST e bancos relacionais",
        },
        {
          label: "Idiomas",
          value: "Português & Inglês",
          detail: "Comunicação técnica e documentação bilíngue",
        },
      ],
    },
    projects: {
      eyebrow: "Projetos em Destaque",
      title: "O que estou construindo",
      subtitle:
        "Projetos planejados e em desenvolvimento ativo para consolidar arquitetura Full Stack, modelagem de dados e interfaces refinadas.",
      statusLabel: "Em desenvolvimento",
      completedLabel: "Concluído",
      previewLabel: "Preview em breve",
      livePreviewLabel: "Aplicação online",
      demoBtn: "Live Demo",
      githubBtn: "GitHub",
      soonTooltip: "Disponível em breve",
    },
    stack: {
      eyebrow: "Stack & Ferramentas",
      title: "Tecnologias do meu dia a dia",
      subtitle:
        "Conjunto de ferramentas voltado para desenvolvimento web moderno, APIs estruturadas e fluxo contínuo de entrega.",
    },
    contact: {
      eyebrow: "Contato",
      title: "Vamos conversar sobre oportunidades e projetos.",
      subtitle:
        "Estou aberto a oportunidades de estágio, posições júnior e conexões com times de tecnologia. Fique à vontade para entrar em contato pelo LinkedIn, GitHub ou e-mail.",
      linkedinCta: "Conectar no LinkedIn",
      githubCta: "Explorar GitHub",
      emailLabel: "E-mail profissional",
      copyEmail: "Copiar e-mail",
      copiedEmail: "E-mail copiado!",
      sendEmail: "Enviar e-mail",
    },
    footer: {
      rights: "© 2026 Gustavo Melo Silva",
      builtWith: "Desenvolvido com Next.js, TypeScript & Tailwind CSS",
      privacyNotice:
        "Aviso de Privacidade & Transparência (LGPD / Marco Civil): Este portfólio é um site estático de demonstração sem backend proprietário de autenticação, sem banco de dados e sem cookies de rastreamento. Links externos (GitHub, LinkedIn e e-mail) seguem as políticas de seus respectivos provedores.",
    },
  },
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      stack: "Stack",
      contact: "Contact",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      langAria: "Switch language to Portuguese",
    },
    hero: {
      status: "Open to opportunities",
      role: "Full Stack Developer",
      headline: "Gustavo Melo Silva",
      subheadline:
        "Full Stack Developer building modern, scalable, and well-structured web applications.",
      ctaProjects: "View Projects",
      ctaContact: "Get in Touch",
      githubAria: "Gustavo Melo Silva's GitHub",
      linkedinAria: "Gustavo Melo Silva's LinkedIn",
    },
    about: {
      eyebrow: "About Me",
      title: "Building software with technical clarity and product focus.",
      paragraph1:
        "I am a Systems Analysis and Development (ADS) student, having completed high school in 2026, focused on Full Stack web development. I strive to combine clean code, solid architectural practices, and genuine attention to user experience.",
      paragraph2:
        "I strategically integrate modern AI tools into my development workflow to accelerate delivery, validate solutions, and maintain high technical clarity and code quality across every layer of an application.",
      cards: [
        {
          label: "Education",
          value: "Systems Analysis & Development (ADS)",
          detail: "High school completed in 2026",
        },
        {
          label: "Focus",
          value: "Full Stack Web",
          detail: "Modern frontend, REST APIs, and relational databases",
        },
        {
          label: "Languages",
          value: "Portuguese & English",
          detail: "Technical communication and bilingual documentation",
        },
      ],
    },
    projects: {
      eyebrow: "Featured Projects",
      title: "What I am building",
      subtitle:
        "Planned projects currently in active development to sharpen Full Stack architecture, data modeling, and refined UI engineering.",
      statusLabel: "In development",
      completedLabel: "Live",
      previewLabel: "Preview coming soon",
      livePreviewLabel: "Live application",
      demoBtn: "Live Demo",
      githubBtn: "GitHub",
      soonTooltip: "Coming soon",
    },
    stack: {
      eyebrow: "Stack & Tools",
      title: "Technologies I work with",
      subtitle:
        "A focused toolkit for modern web development, structured APIs, and reliable delivery workflows.",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's connect about opportunities and projects.",
      subtitle:
        "I am open to internships, junior developer roles, and connecting with engineering teams. Feel free to reach out via LinkedIn, GitHub, or email.",
      linkedinCta: "Connect on LinkedIn",
      githubCta: "Explore GitHub",
      emailLabel: "Professional email",
      copyEmail: "Copy email",
      copiedEmail: "Email copied!",
      sendEmail: "Send email",
    },
    footer: {
      rights: "© 2026 Gustavo Melo Silva",
      builtWith: "Built with Next.js, TypeScript & Tailwind CSS",
      privacyNotice:
        "Privacy & Transparency Notice (LGPD / Marco Civil): This portfolio is a static showcase site with no proprietary authentication backend, no database, and no tracking cookies. External links (GitHub, LinkedIn, and email) are governed by their respective providers' policies.",
    },
  },
} as const;

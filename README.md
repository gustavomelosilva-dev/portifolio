# ClientHub — CRM & Gestão de Clientes e Projetos

> **Portfólio de Gustavo Melo Silva** — Full Stack Developer  
> [GitHub](https://github.com/gustavomelosilva-dev) • [LinkedIn](https://www.linkedin.com/in/gustavomelosilva-dev/) • [Portfolio](https://portifolio-six-kappa-92.vercel.app/)

---

## 🇧🇷 Português

### Visão Geral
**ClientHub** é uma aplicação web moderna de CRM e gestão de clientes e projetos, construída em **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Lucide Icons** e **Framer Motion**. O projeto segue uma estética dark mode nativa (`#0A0A0F` / `#12121A`) com acentos em Indigo (`#6366F1`) e Cyan (`#22D3EE`), tipografia **Inter** e **JetBrains Mono**, e foco em segurança (OWASP Top 10 / ASVS 5.0) e transparência (LGPD / Marco Civil).

### Funcionalidades
- **Dashboard Executivo:** 4 métricas em tempo real (Total de Clientes, Clientes Ativos, Propostas em Negociação, Valor Total em Carteira).
- **Gestão Completa de Clientes (CRUD):** Criação, edição, visualização detalhada e exclusão com confirmação rápida.
- **Visualizações Alternáveis:**
  - **Tabela/Lista** com ordenação por coluna e badges semânticas de status (`Lead`, `Proposta`, `Ativo`, `Pausado`).
  - **Cards em Grid** com resumo executivo e ações rápidas.
- **Busca e Filtros em Tempo Real:** Pesquisa por nome, empresa ou segmento e filtro por status.
- **Bilíngue (`PT | EN`) e Moeda:** Alternância instantânea entre Português (`R$`) e Inglês (`$`).
- **Persistência Segura & Seed:** Carregamento e salvamento no `localStorage` exclusivamente em `useEffect` com `try/catch` e validação de esquema, evitando erros de SSR/hydration. Inclui 6 clientes fictícios de exemplo e botões para restaurar/limpar demo.

### Segurança e Conformidade
- Cabeçalhos HTTP de segurança configurados em `next.config.ts` (`Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options: DENY` e `Content-Security-Policy`) e `poweredByHeader: false`.
- Sanitização de entradas de texto, validação estrita de URLs externas (`http:` / `https:`) e ausência de `dangerouslySetInnerHTML`.
- Aviso transparente de LGPD / Marco Civil no rodapé informando que todos os dados são fictícios e armazenados apenas localmente no navegador.
- Consulte [AUDIT_REPORT.md](./AUDIT_REPORT.md) para detalhes completos da auditoria de segurança.

### Como Rodar Localmente
```bash
# 1. Instalar dependências
npm install

# 2. Executar em desenvolvimento
npm run dev

# 3. Build de produção
npm run build
npm start
```

---

## 🇺🇸 English

### Overview
**ClientHub** is a modern CRM and client/project management web application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Lucide Icons**, and **Framer Motion**. It features a native dark mode design (`#0A0A0F` / `#12121A`) with Indigo (`#6366F1`) and Cyan (`#22D3EE`) accents, **Inter** + **JetBrains Mono** typography, and security hardening aligned with OWASP Top 10 / ASVS 5.0.

### Features
- **Executive Dashboard:** 4 real-time KPIs (Total Clients, Active Clients, Proposals in Pipeline, Total Portfolio Value).
- **Full Client CRUD:** Create, edit, inspect details, and delete clients with confirmation modal.
- **Switchable Views:**
  - **Sortable Table/List** with semantic status badges (`Lead`, `Proposal`, `Active`, `Paused`).
  - **Card Grid** with quick summary and direct actions.
- **Real-Time Search & Filters:** Search by contact name, company, or segment, plus status filter pills.
- **Bilingual (`PT | EN`) & Currency:** Instant toggle between Portuguese (`R$`) and English (`$`).
- **Safe Local Persistence & Seed:** `localStorage` read/write strictly inside `useEffect` with `try/catch` and schema validation to prevent SSR/hydration mismatches. Includes 6 realistic fictional seed clients and demo restore/clear actions.

### Security & Privacy
- Security headers configured in `next.config.ts` (`Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options: DENY`, and `Content-Security-Policy`) with `poweredByHeader: false`.
- Input sanitization, strict external URL protocol validation, and zero usage of `dangerouslySetInnerHTML`.
- Transparent privacy notice in the footer clarifying that all records are fictional and stored strictly in the browser's `localStorage`.
- See [AUDIT_REPORT.md](./AUDIT_REPORT.md) for the full security audit report.

### Running Locally
```bash
npm install
npm run dev
```

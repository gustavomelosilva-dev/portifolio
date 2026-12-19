# Relatório de Auditoria de Segurança e Conformidade — DevPortfolio

- **Projeto**: `devportfolio` (Next.js App Router + TypeScript + Tailwind CSS + Framer Motion)
- **Data da Auditoria**: 2026-12-19
- **Escopo**: Revisão estática de código-fonte, configuração HTTP (`next.config.ts`), prevenção a XSS/Open Redirect, exposição de segredos e transparência jurídica (LGPD, Marco Civil da Internet, CDC e Direitos Autorais), alinhada a **OWASP Top 10 / ASVS 5.0**.

---

## Resumo Executivo

A aplicação atual é um site de portfólio estático/client-side sem banco de dados, sem backend próprio de autenticação e sem processamento de formulários em servidor. Nenhuma vulnerabilidade **CRÍTICA** foi identificada. Foram aplicadas correções de endurecimento (**ALTA**, **MÉDIA** e **BAIXA**) diretamente no código, restando pendências objetivas documentadas para antes da publicação em produção ou evolução futura.

---

## Classificação dos Achados

### CRÍTICA
Nenhum achado crítico identificado.
- Não há credenciais, tokens, chaves privadas ou segredos hardcoded em `src/`.
- Não há uso de `dangerouslySetInnerHTML`, `eval()`, `new Function()`, manipulação direta de `innerHTML` ou rotas de API vulneráveis.

---

### ALTA

#### [A-01] Ausência de cabeçalhos HTTP de segurança e exposição do header `X-Powered-By` — **CORRIGIDO**
- **Proteção que faltava**: `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options` e `poweredByHeader: false`.
- **Risco**: Sem esses cabeçalhos, o navegador fica mais exposto a *clickjacking*, *MIME-type sniffing*, vazamento de `Referer` completo, abuso de APIs sensíveis do dispositivo e identificação da tecnologia do servidor.
- **Motivo**: O arquivo `next.config.ts` original continha apenas a configuração de `images`.
- **Como foi resolvido**: Em `next.config.ts`, foi definido `poweredByHeader: false` e configurada a função `async headers()` para `/(.*)` com:
  - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()`
  - `X-Frame-Options: DENY`
  - `Content-Security-Policy` compatível com Next.js App Router, fontes locais (`next/font/google`), Tailwind CSS e Framer Motion (`frame-ancestors 'none'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, além de `upgrade-insecure-requests` fora de desenvolvimento).

---

### MÉDIA

#### [M-01] Ausência de validação explícita de protocolo em URLs de projetos e imagens — **CORRIGIDO**
- **Proteção que faltava**: Sanitização de esquema (`https:` / `http:` e caminhos locais `/...`) ao renderizar links `demoUrl`, `githubUrl` e `image` em `ProjectsSection.tsx`.
- **Risco**: Caso os dados de `src/data/projects.ts` sejam futuramente alimentados por CMS, API ou entrada externa, URLs com esquemas `javascript:` ou `data:` poderiam gerar XSS armazenado.
- **Motivo**: A renderização anterior verificava apenas *truthiness* (`project.demoUrl ? ...`).
- **Como foi resolvido**: Criado `src/lib/security.ts` com `getSafeExternalUrl` e `getSafeImageSrc`, aplicado em `src/components/ProjectsSection.tsx`.

#### [M-02] Uso de `'unsafe-inline'` em `script-src` na CSP estática — **PENDENTE PARA EVOLUÇÃO**
- **Proteção faltante**: CSP estrita baseada em *nonce* criptográfico por requisição (`'nonce-<random>'` + `'strict-dynamic'`), removendo `'unsafe-inline'` de `script-src`.
- **Risco**: Em caso de futura introdução de superfícies de entrada dinâmica, `'unsafe-inline'` reduz a eficácia da CSP na contenção de XSS.
- **Motivo**: Como `next.config.ts` aplica cabeçalhos estáticos sem `middleware.ts`, o Next.js App Router exige `'unsafe-inline'` para executar seus scripts de hidratação sem quebrar a página.
- **Como resolver**: Implementar `src/middleware.ts` gerando um *nonce* único por requisição e injetando o header `Content-Security-Policy` dinamicamente, mantendo o build compatível com Next.js.
- **Pré-requisito para publicar**: Opcional para o portfólio puramente estático atual; **obrigatório** antes de adicionar rotas autenticadas, formulários dinâmicos ou conteúdo gerado por usuário.

---

### BAIXA

#### [B-01] Ausência de aviso transparente de privacidade e natureza demonstrativa (LGPD / Marco Civil) — **CORRIGIDO**
- **Proteção que faltava**: Informação clara ao visitante sobre coleta de dados, cookies e escopo do site.
- **Risco**: Falta de transparência perante a LGPD (Lei nº 13.709/2018) e o Marco Civil da Internet (Lei nº 12.965/2014) quanto ao tratamento (ou não tratamento) de dados pessoais e redirecionamento para terceiros.
- **Motivo**: O rodapé original trazia apenas copyright e stack utilizada.
- **Como foi resolvido**: Adicionado aviso bilíngue discreto e honesto em `src/data/translations.ts` e `src/components/Footer.tsx`, declarando que o site é estático de demonstração, sem backend proprietário de autenticação, sem banco de dados e sem cookies de rastreamento, e que links externos seguem as políticas de seus respectivos provedores.

#### [B-02] E-mail placeholder e verificação de build/dependências não executada neste host — **PENDENTE PARA PUBLICAÇÃO**
- **Proteção faltante**: Execução de `npm audit`, `npm run lint` e `npm run build`, além da substituição do e-mail `contato@gustavo.dev` em `src/data/profile.ts` pelo e-mail profissional definitivo.
- **Risco**: Possibilidade de existir vulnerabilidade transitiva em pacotes do `package-lock.json` ou erro de compilação não detectado neste ambiente, além de contato direcionado a um endereço placeholder.
- **Motivo**: O ambiente atual não possui `node` e `npm` disponíveis no `PATH` para executar auditoria de dependências e build.
- **Como resolver**:
  1. Atualizar `PROFILE.email` em `src/data/profile.ts` com o e-mail profissional real.
  2. Executar `npm install`, `npm audit --omit=dev`, `npm run lint` e `npm run build` em ambiente com Node.js LTS.
- **Pré-requisito para publicar**: **Obrigatório** antes de publicar o site em produção.

---

### INFORMATIVA

#### [I-01] Conformidade de links externos e ativos
- Todos os links com `target="_blank"` em `HeroSection.tsx`, `ProjectsSection.tsx` e `ContactSection.tsx` utilizam `rel="noopener noreferrer"` (mitigando *reverse tabnabbing*).
- As fontes (`Inter` e `JetBrains Mono`) são carregadas via `next/font/google` e auto-hospedadas no build do Next.js, evitando chamadas externas em runtime.
- Confirmada ausência total de referências a `"KALKIO"` ou `"MovEdu"` em todo o repositório.
- Direitos autorais devidamente atribuídos no rodapé (`© 2026 Gustavo Melo Silva`).

#### [I-02] Evolução futura (formulários, analytics ou backend)
- **Proteção faltante (caso evolua)**: Política de privacidade completa, registro de consentimento (se houver cookies não essenciais), validação server-side (ex.: Zod), proteção CSRF/rate limiting e ajuste da diretiva `connect-src` na CSP.
- **Pré-requisito para publicar**: Só se aplica caso o projeto deixe de ser um portfólio estático e passe a coletar dados ou integrar APIs de terceiros.

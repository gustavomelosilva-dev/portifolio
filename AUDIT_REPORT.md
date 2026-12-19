# Relatório de Auditoria de Segurança e Conformidade — ClientHub

**Projeto:** ClientHub (CRM & Gestão de Clientes e Projetos)  
**Autor:** Gustavo Melo Silva  
**Referências:** OWASP Top 10 (2021), OWASP ASVS 5.0, LGPD (Lei nº 13.709/2018), Marco Civil da Internet (Lei nº 12.965/2014)  
**Escopo:** Aplicação front-end Next.js (App Router) com persistência local (`localStorage`) para fins de portfólio.

---

## 1. Resumo Executivo

A aplicação **ClientHub** foi projetada e auditada com foco em defesa em profundidade na camada de apresentação, higiene de cabeçalhos HTTP, validação de dados persistidos no navegador e transparência quanto ao tratamento de dados (LGPD). Por tratar-se de uma demonstração front-end sem backend, não há tráfego de dados pessoais reais nem armazenamento em servidor.

---

## 2. Achados e Controles Implementados

### CRÍTICA
- **Nenhum achado crítico aberto.**
  - Não há uso de `dangerouslySetInnerHTML`, `eval`, `new Function` ou manipulação direta de DOM não sanitizada (prevenção contra XSS armazenado e refletido).
  - Não há segredos, chaves de API, tokens ou credenciais hardcoded no código-fonte ou expostos via `NEXT_PUBLIC_*`.

### ALTA
- **[CORRIGIDO] Exposição de cabeçalhos de infraestrutura e risco de Clickjacking / MIME Sniffing**
  - **Ação aplicada:** Em `next.config.ts`, definido `poweredByHeader: false` e adicionados os cabeçalhos em todas as rotas (`/(.*)`):
    - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
    - `X-Content-Type-Options: nosniff`
    - `X-Frame-Options: DENY`
    - `Referrer-Policy: strict-origin-when-cross-origin`
    - `Permissions-Policy: camera=(), microphone=(), geolocation=(), browsing-topics=()`
    - `Content-Security-Policy` restritiva (`object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`).

- **[CORRIGIDO] Injeção de esquema inseguro em links externos (`javascript:`, `data:`)**
  - **Ação aplicada:** Em `src/lib/security.ts`, a função `getSafeExternalUrl` valida explicitamente o protocolo (`https:` ou `http:`) via `new URL()` antes de renderizar links externos no rodapé, acompanhados de `rel="noopener noreferrer"`.

### MÉDIA
- **[CORRIGIDO] Desserialização insegura e corrupção de estado no `localStorage`**
  - **Ação aplicada:** Em `src/lib/storage.ts`, toda leitura de `localStorage` ocorre exclusivamente dentro de `useEffect` (evitando erros de SSR/hydration), protegida por `try/catch` e validada item a item por `validateAndSanitizeClient` (verificação de tipos, enum de `status`, números finitos não negativos, datas `YYYY-MM-DD` e remoção de caracteres de controle).

- **[CORRIGIDO] Sanitização e limites de entrada em formulários**
  - **Ação aplicada:** Em `src/components/ClientFormModal.tsx` e `src/lib/security.ts`, todas as entradas passam por `sanitizeTextInput` (remoção de caracteres de controle ASCII e limite de tamanho), além de validação de e-mail (`isValidEmail`) e valores numéricos não negativos.

### BAIXA
- **[CORRIGIDO] Vazamento de arquivos de ambiente e artefatos de build no controle de versão**
  - **Ação aplicada:** `.gitignore` configurado para ignorar `node_modules/`, `.next/`, `.env`, `.env*.local` e arquivos de debug.

- **[CORRIGIDO] Possível inconsistência de hidratação (SSR vs. Client)**
  - **Ação aplicada:** Estado inicial renderizado de forma determinística no servidor, com hidratação de clientes e idioma (`PT | EN`) executada apenas após montagem no cliente (`useEffect`).

### INFORMATIVA
- **Conformidade LGPD e Marco Civil da Internet:**
  - O rodapé da aplicação informa de forma clara e honesta que todos os registros exibidos são fictícios e armazenados exclusivamente no navegador do usuário (`localStorage`), sem envio a servidores externos ou coleta de telemetria.
  - Os dados de exemplo (`src/data/seedClients.ts`) utilizam domínios e telefones fictícios (`*-exemplo.com.br`, `(xx) 99999-01xx`).

---

## 3. Requisitos para Uso Real em Produção

Caso o **ClientHub** evolua de uma demonstração de portfólio para um SaaS multi-tenant em produção com dados reais de clientes (PII), os seguintes controles serão obrigatórios antes do go-live:

1. **Autenticação e Gestão de Sessão (ASVS V2 / V3):**
   - Hashing de senhas com **Argon2id** (parâmetros recomendados pela OWASP).
   - **MFA (Autenticação Multifator)** obrigatório via TOTP ou WebAuthn/Passkeys.
   - Cookies de sessão com flags `HttpOnly`, `Secure`, `SameSite=Lax` (ou `Strict`) e rotação de sessão no login.
   - Rate limiting e bloqueio progressivo contra força bruta e credential stuffing.

2. **Controle de Acesso e Isolamento Multi-Tenant (ASVS V4 / Broken Access Control):**
   - Backend dedicado (ex.: API REST/GraphQL ou Server Actions autenticadas) com banco de dados relacional (ex.: PostgreSQL com **Row-Level Security — RLS**).
   - Autorização verificada no servidor em 100% das rotas/operações, garantindo que cada usuário/organização acesse apenas seus próprios registros (`tenant_id` / `owner_id`).

3. **Proteção de Dados e LGPD em Produção:**
   - Criptografia em trânsito (TLS 1.3) e em repouso (AES-256 / KMS).
   - Política de Privacidade, Termos de Uso, registro de consentimento, fluxo de exportação/exclusão de dados do titular (Art. 18 da LGPD) e trilha de auditoria imutável (logs de acesso e alteração sem exposição de PII sensível).

4. **Endurecimento Adicional de CSP e Monitoramento:**
   - Substituir `'unsafe-inline'` em `script-src` por **nonces criptográficos por requisição** via middleware Next.js.
   - Monitoramento contínuo de dependências (`npm audit`, Dependabot/Snyk) e testes automatizados de segurança (SAST/DAST).

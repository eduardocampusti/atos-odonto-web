# CHECKPOINT — Atos Odonto 2.0 (`DRTHIAGO 2.0`)

**Última atualização:** 02/12/2026  
**Repositório GitHub:** `eduardocampusti/atos-odonto-web`  
**Branch de publicação (Hostinger):** `main`  
**URL de demonstração:** `https://natural-lightslategray-jay-72.hostingersite.com/`  
**Missões concluídas:**
- **DT-01** — Fundação do Projeto e Home Premium (Concluída)
- **DT-03A** — Equipe Real Atos Odonto 2.0 (Concluída)
- **DT-04A** — Endereços Oficiais e Integração Google Maps das Unidades (Concluída)
- **DT-04B** — Liberação das Fotografias das Clínicas para Apresentação Comercial (Concluída — todas as 3 unidades com fotografias ativas na Home e nas páginas individuais)
- **DT-01B** — Valorização do Dr. Tiago no Hero Principal (Concluída — refinamento exclusivo do Hero da Home, preservando Identity Lock integral)
- **DT-DEPLOY** — Atualização do GitHub e Deploy Contínuo Hostinger (Em publicação — commit enviado para `origin/main` preservando a configuração de compatibilidade Hostinger `Next.js 15.3.3` + `next.config.mjs` `output: "standalone"` + `.hostinger/site.json`)

---

## 1. Alterações Entregues na Missão DT-01B e Publicadas na DT-DEPLOY

Refinamento exclusivo de `src/components/sections/HeroSection.tsx` (preservando 100% do arquivo original `public/images/dr-tiago-hero-cutout.webp`, sem alterações em outras seções, dados, rotas ou infraestrutura Hostinger):

- **Ampliação responsiva e proporcional do retrato do Dr. Tiago (`w-auto`, proporção natural `1646:2048`)**:
  - **Desktop convencional, Full HD e Ultrawide (`1440px`, `1920px`, `2560px`)**: `xl:h-[clamp(642px,49.5vw,678px)]` + `xl:translate-x-[40px]` → **`545 × 678 px`** (`647 px` visíveis, **`+28,9%`** vs. `502 px` anteriores, **`91,0%`** da altura útil do Hero, **`62 px`** abaixo do header, altura total do Hero preservada em `793 px`).
  - **Notebook (`1280px`)**: **`516 × 642 px`** (`613 px` visíveis, **`+32,7%`**, **`86,2%`** da altura útil, `96 px` abaixo do header).
  - **Laptop (`1024px`)**: `lg:h-[clamp(584px,57vw,624px)]` + `lg:-translate-x-[10px]` e `lg:max-w-[285px] xl:max-w-none` na linha regional → **`470 × 584 px`** (`557 px` visíveis, **`+54,3%`**, Hero em `750 px` 100% acima da dobra).
  - **Tablet (`768px`)**: grade `md:col-span-7` (`398 × 495 px` ancorado à base) + `md:col-span-5` exibindo os 3 diferenciais e a identificação `Dr. Tiago Sodré / Implantodontista` à direita, liberando totalmente o bordado do jaleco.
  - **Smartphones (`360px`, `390px`)**: sem ampliação excessiva (`318 × 395 px`), com faixa discreta `Dr. Tiago Sodré / Implantodontista / Perfil` imediatamente acima do retrato (`-mb-1`), garantindo 100% de visibilidade do rosto e da roupa.
- **Composição visual**:
  - Marca d'água `AtosSymbolWatermark` suavizada para `opacity-[0.14]` (`lg:left-[44%]`).
  - Iluminação radial azul suave exclusivamente via CSS (`radial-gradient`, `blur-2xl`) atrás do retrato.
  - Animações e suporte a `prefers-reduced-motion` integralmente preservados.

---

## 2. Validações Pré-Publicação (DT-DEPLOY)

- **Auditoria de segurança e ativos**:
  - Todas as `15` imagens referenciadas em `src/` existem em `public/images/` e estão versionadas no Git.
  - Zero credenciais, tokens, senhas ou arquivos `.env*` nos arquivos enviados; `referencias/` e `criar-repo-github.bat` mantidos fora do repositório remoto.
  - Compatibilidade Hostinger (`1aaf16b` — `Next.js 15.3.3` + `next.config.mjs` `output: "standalone"` e `d5a2bd8` — `.hostinger/site.json`) 100% preservada.
- **Validações de build e código**:
  - **`npm run typecheck` (`tsc --noEmit`)**: aprovado (`0` erros) tanto no workspace quanto no worktree limpo `Next.js 15.5.29`.
  - **`eslint`** (`src/` e `HeroSection.tsx`): aprovado (`0` erros, `0` avisos) no ambiente ESLint 9 + `eslint-config-next@16` do workspace (observação: no lockfile `Next.js 15.5.29`, `eslint.config.mjs` tem divergência legada de importação do downgrade `1aaf16b`, sem impedir o `next build`).
  - **`npm run build` (`Next.js 15.5.29`, `output: "standalone"`)**: aprovado (`16/16` rotas estáticas/SSG compiladas em `19,1s`).
- **Validação funcional local (`http://localhost:3000`, Google Chrome)**:
  - Hero ampliado (`545×678 px`), `3/3` fachadas provisórias das unidades (`Ipupiara`, `Brotas de Macaúbas`, `Morpará`), `8/8` retratos da equipe, endereços e links Google Maps (`Ver no mapa` e `Como chegar`), fluxo demonstrativo do modal de agendamento (`Solicitar agendamento`) e `overflowX: 0px` em desktop e mobile.

---

## 3. Pendências Institucionais Antes de Produção Definitiva

- Permanecem registradas em [`docs/CONTEUDO-PENDENTE.md`](./docs/CONTEUDO-PENDENTE.md): substituição futura das fachadas provisórias por fotografias documentais definitivas, confirmação final da fachada de Ipupiara, validação presencial dos pinos no Google Maps, validação final dos registros CRO-BA/contatos/LGPD e domínio oficial definitivo.

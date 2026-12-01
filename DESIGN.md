# DESIGN.md — Direção Artística e Identidade Visual Oficial
## Atos Odonto 2.0 (`DRTHIAGO 2.0`)

Este documento consolida as regras oficiais de identidade visual, tipografia, composição, componentes, sombras, animações e restrições da plataforma **Atos Odonto**, alinhadas ao mockup visual aprovado.

---

## 1. Posicionamento Visual

A Atos Odonto não é tratada como um site odontológico genérico. A direção artística posiciona a marca como uma **rede odontológica regional premium**: cinematográfica, acolhedora, editorial, arquitetônica e de altíssima confiança clínica.

### Princípios Fundamentais
- **Protagonismo humano real**: a fotografia oficial do Dr. Tiago Sodré conduz o Hero com integração natural de luz e recorte não destrutivo.
- **Alternância rítmica de fundos**: alternância equilibrada entre azul-marinho profundo (`#061A38`), branco gelo (`#F3F6FA`) e branco puro (`#FFFFFF`) para ritmo visual contínuo sem monotonia.
- **Sobriedade arquitetônica**: superfícies limpas, bordas finas (`1px`), hierarquia tipográfica marcante e elementos derivados exclusivamente da própria identidade da marca.
- **Zero estética de template genérico**: sem excesso de degradês neon, sem cards idênticos repetitivos, sem bordas exageradamente arredondadas e sem ícones decorativos gratuitos.

---

## 2. Paleta Oficial de Cores

| Token | Hex | Uso Principal |
| --- | --- | --- |
| `--color-navy` | `#061A38` | Fundo principal do Hero, seção Dr. Tiago, CTA Final e elementos de autoridade |
| `--color-navy-deep` | `#041126` | Profundidade de fundos escuros, Footer institucional, overlays e modais |
| `--color-navy-elevated` | `#0C254B` | Superfícies elevadas sobre fundos escuros e hover de botões navy |
| `--color-brand-blue` | `#007FE0` | Símbolo oficial, luz ambiente/rim light, estados ativos, detalhes de ícones e foco |
| `--color-brand-blue-light` | `#9CD1FA` | Contraste poético em itálico no Hero (`Cuidado em cada sorriso.`) e eyebrows em fundo escuro |
| `--color-brand-red` | `#D00918` | CTA principal (`Agendar consulta`), filetes editoriais e eyebrows em fundos claros |
| `--color-brand-red-dark` | `#A90612` | Estado hover de botões vermelhos |
| `--color-brand-gray` | `#85878A` | Metadados secundários, avisos de demonstração e rótulos discretos |
| `--color-slate-muted` | `#556070` | Textos de apoio em fundos claros com contraste AA/AAA |
| `--color-ice` | `#F3F6FA` | Seções claras secundárias (Unidades, Nossa Equipe, Como Agendar) |
| `--color-surface` | `#FFFFFF` | Cards, seções de contraste claro (Especialidades, Estrutura das Clínicas) |
| `--color-line` | `#DDE5F0` | Divisores finos e contornos sutis de cards |

---

## 3. Tipografia

Carregamento otimizado via `next/font/google` com `display: "swap"`:

- **Editorial / Títulos (`--font-serif`)**: **Playfair Display** (`400`, `500`, `600`, `700` + `italic`)
  - Hero H1: `2.45rem` (mobile) → `3.85rem` (desktop XL), `line-height: 1.07`, `tracking: -0.015em`.
  - Segunda linha do Hero em `italic font-normal text-[#9CD1FA]` reproduzindo a assinatura editorial do mockup aprovado.
  - Títulos de seção H2: `2.1rem` → `2.85rem`, `line-height: 1.1`–`1.12`.
- **Interface / Corpo (`--font-sans`)**: **Plus Jakarta Sans** (`400`, `500`, `600`, `700`)
  - Navegação: `14px`, peso `500`.
  - Eyebrows: `11px`, peso `600`, `uppercase`, `tracking: 0.22em`–`0.26em`.
  - Corpo de texto: `15px`–`17px`, `line-height: 1.68`–`1.78`.

---

## 4. Tratamento de Marca e Fotografia

1. **Logomarca Oficial (`AtosLogo`)**:
   - Preservada integralmente a partir de `referencias/logo-atos-odonto.webp` (`1942×809`, canal alfa nativo).
   - **Variante `light`**: arquivo original sem alterações para superfícies claras.
   - **Variante `dark`**: preservação exata da geometria oficial com adaptação apenas da cor cinza da palavra `ATOS` para branco (`#FFFFFF`) sobre azul-marinho `#061A38`, fiel ao mockup aprovado.
2. **Símbolo Marca d'Água (`AtosSymbolWatermark`)**:
   - Extraído diretamente do símbolo azul oficial da marca, aplicado em baixa opacidade (`8%` a `22%`) para profundidade arquitetônica no Hero, cards de unidades, seção do Dr. Tiago, galeria e CTA final.
3. **Fotografia Oficial do Dr. Tiago Sodré**:
   - Origem exclusiva: `referencias/proprietario-dr-tiago-sodre.webp`.
   - Recorte de fundo não destrutivo (`dr-tiago-hero-cutout.webp`) com descontaminação de borda sobre `#061A38`, mantendo 100% intactos rosto, expressão, óculos, gorro, postura e bordado do uniforme.
4. **Placeholders de Modo Demonstração**:
   - Cards de unidades e galeria de estrutura utilizam composições arquitetônicas geométricas derivadas da paleta oficial e explicitamente identificadas (`Modo demo · foto pendente`), sem apresentar fachadas ou salas geradas por IA como fotos reais das clínicas.

---

## 5. Espaçamento, Grid e Proporções

- **Container máximo**: `1380px` (`px-5` em mobile, `sm:px-8`, `lg:px-10`).
- **Ritmo vertical de seções**: `py-16` (mobile) → `sm:py-22` → `lg:py-26`/`py-28`.
- **Raios de borda contidos e elegantes**:
  - Botões e chips de filtro: `rounded-lg` (`8px`).
  - Cards principais e containers: `rounded-2xl` (`16px`).
  - Pills de status e ação secundária: `rounded-full`.
- **Ritmo alternado da Home**:
  1. Header integrado + Hero (`#061A38`)
  2. Nossas Três Unidades (`#F3F6FA`)
  3. Especialidades (`#FFFFFF`)
  4. Conheça o Dr. Tiago (`#061A38`)
  5. Nossa Equipe (`#F3F6FA`)
  6. Estrutura das Clínicas (`#FFFFFF`)
  7. Como Agendar (`#F3F6FA`)
  8. CTA Final (`#061A38`)
  9. Footer (`#041126`)

---

## 6. Sombras e Profundidade

Todas as sombras são tintadas em azul-marinho (`rgba(6, 26, 56, ...)`) para evitar aparência acinzentada ou artificial:

- `--shadow-card`: elevação suave de cards sobre fundos claros.
- `--shadow-card-hover`: profundidade ampliada com leve difusão azul (`rgba(0, 127, 224, 0.12)`).
- `--shadow-editorial`: destaque cinematográfico para cards de unidades e composições fotográficas.
- `--shadow-red-cta`: profundidade sutil em `#D00918` com highlight interno superior de `1px`.

---

## 7. Diretrizes de Animação (Motion)

- **Provider global**: `<MotionConfig reducedMotion="user">` respeita automaticamente `prefers-reduced-motion`.
- **Curva padrão**: `[0.22, 1, 0.36, 1]` (desaceleração editorial suave, sem quiques artificiais).
- **Aplicações seletivas**:
  - Entrada coordenada do Hero (`0.08s` de escalonamento) sem bloquear renderização inicial.
  - Revelação gradual (`Reveal`, `viewport={{ once: true, amount: 0.16 }}`).
  - Parallax vertical discreto (`ParallaxLayer`, ±18px) apenas na marca d'água de fundo do Hero.
  - Microinterações sutis de hover/tap em botões e elevação/zoom suave nos cards de unidades e equipe.
  - Transições fluidas (`AnimatePresence` e `layout`) nos filtros de equipe, dropdown de unidades, lightbox da galeria e modal demonstrativo de agendamento.

---

## 8. Restrições Obrigatórias (Guardrails)

- **Proibido inventar dados**: CRO, telefones, WhatsApp, endereços, horários, perfis sociais, biografia, formação acadêmica, nomes de profissionais ou vínculo entre dentistas e unidades.
- **Proibido destacar matriz**: nenhuma das três unidades pode ser rotulada como "principal" ou "matriz" sem confirmação formal.
- **Proibido prometer agenda em tempo real**: não exibir horários disponíveis nem confirmar consultas automaticamente.
- **Acessibilidade obrigatória**: foco visível (`#007FE0`), navegação completa por teclado em dropdowns, modais e lightbox (`Tab`, `Enter`, `Escape`, `ArrowUp/Down/Left/Right`).

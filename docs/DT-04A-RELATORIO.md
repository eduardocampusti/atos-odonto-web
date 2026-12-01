# Relatório Técnico — Missão DT-04A
## Fachadas, Endereços e Localização das Unidades (Atos Odonto 2.0)

**Data:** 01/12/2026  
**Escopo:** Evolução exclusiva da seção `NOSSAS UNIDADES — Estamos perto de você.` e atualização sincronizada das páginas individuais `/unidades/[slug]` a partir de uma única fonte de verdade (`src/data/units.ts`).

---

## 1. Auditoria das Fachadas Fornecidas (`referencias/unidades/`)

Foram inspecionados integralmente `LEIA-ME.md`, `UNIDADES.json`, `originais/`, `web/` e `upscale-4k/`.

| Arquivo | Descrição Visual | Comparação `originais/` vs `web/` | Status de Associação (`UNIDADES.json`) | Decisão Aplicada |
| --- | --- | --- | --- | --- |
| `fachada-01-moldura-azul.webp` | Moldura azul iluminada com LED, número `31`, três vasos brancos, letreiro `ATOS ODONTO / Dr. Tiago Sodré`. | Sem alteração nos textos/letreiros; interior através do vidro reconstruído e UI do Instagram removida. | Não atribuída (`fotoSugerida: null`, `fotoConfirmada: false`). | **Placeholder mantido** até indicação explícita (Brotas vs Morpará). |
| `fachada-02-letreiro-metalico.webp` | Letreiro metálico ondulado com `ATOS ODONTO`, `77 991957530`, `Dr. Tiago Sodré` e `CRO BA 10967`. | **Alteração material detectada**: a restauração (`web/`) modificou **`CRO BA 10967`** para **`CRO BA 10067`**. | Sugerida para Ipupiara por indício do telefone, porém `fotoConfirmada: false`. | **Versão `web/` bloqueada** (CRO incorreto) + **placeholder mantido** até confirmação e correção/substituição. |
| `fachada-03-predio-dois-pavimentos.webp` | Prédio cinza de dois pavimentos, guarda-corpo de vidro, letreiro `ATOS ODONTO / Dr. Tiago Sodré`. | Letreiro principal e arquitetura preservados; poste/fios e marca d'água removidos; placa menor da porta trocou telefone ilegível por `Dr. Tiago Sodré`. | Não atribuída (`fotoSugerida: null`, `fotoConfirmada: false`). | **Placeholder mantido** até indicação explícita (Brotas vs Morpará). |
| `upscale-4k/*` | Ampliações por interpolação (`2880 × 3840`). | Arquivos de referência apenas. | Não utilizar nos cards. | **Não copiadas para `public/` nem carregadas na aplicação.** |

---

## 2. Endereços e Links do Google Maps Implementados

Fonte única de verdade: `src/data/units.ts`, codificação via `URLSearchParams` (sem API paga, sem chave de API, sem origem fictícia e sem coordenadas inventadas).

### 1. Ipupiara — BA (`/unidades/ipupiara`)
- **Endereço literal:** `Praça, 26-A, Comodo - Bairro: Centro – Ipupiara - BA`
- **CEP:** `47590-000`
- **Endereço clicável (Pesquisa Maps):**  
  `https://www.google.com/maps/search/?api=1&query=Pra%C3%A7a%2C+26-A%2C+Comodo+-+Bairro%3A+Centro+%E2%80%93+Ipupiara+-+BA%2C+CEP+47590-000%2C+Brasil`
- **Como chegar (Rotas Maps):**  
  `https://www.google.com/maps/dir/?api=1&destination=Pra%C3%A7a%2C+26-A%2C+Comodo+-+Bairro%3A+Centro+%E2%80%93+Ipupiara+-+BA%2C+CEP+47590-000%2C+Brasil`

### 2. Brotas de Macaúbas — BA (`/unidades/brotas-de-macaubas`)
- **Endereço literal:** `Rua Cel. José Campos, Centro - Brotas de Macaúbas, BA`
- **CEP:** `47560-000`
- **Endereço clicável (Pesquisa Maps):**  
  `https://www.google.com/maps/search/?api=1&query=Rua+Cel.+Jos%C3%A9+Campos%2C+Centro+-+Brotas+de+Maca%C3%BAbas%2C+BA%2C+CEP+47560-000%2C+Brasil`
- **Como chegar (Rotas Maps):**  
  `https://www.google.com/maps/dir/?api=1&destination=Rua+Cel.+Jos%C3%A9+Campos%2C+Centro+-+Brotas+de+Maca%C3%BAbas%2C+BA%2C+CEP+47560-000%2C+Brasil`

### 3. Morpará — BA (`/unidades/morpara`)
- **Endereço literal:** `Avenida Rui Barbosa, Centro, Morpará - BA`
- **CEP:** `47580-000`
- **Endereço clicável (Pesquisa Maps):**  
  `https://www.google.com/maps/search/?api=1&query=Avenida+Rui+Barbosa%2C+Centro%2C+Morpar%C3%A1+-+BA%2C+CEP+47580-000%2C+Brasil`
- **Como chegar (Rotas Maps):**  
  `https://www.google.com/maps/dir/?api=1&destination=Avenida+Rui+Barbosa%2C+Centro%2C+Morpar%C3%A1+-+BA%2C+CEP+47580-000%2C+Brasil`

---

## 3. Homologação Técnica e Responsiva

| Verificação | Resultado | Detalhes |
| --- | --- | --- |
| `tsc --noEmit` | Aprovado | `0` erros |
| `eslint src` | Aprovado | `0` erros, `0` avisos |
| `next build` | Aprovado | `15` rotas geradas estaticamente/SSG (`1.48s`) |
| Resoluções `360`, `390`, `768`, `1024`, `1440`, `1920` | Aprovado | `0px` overflow horizontal, `0` erros de console, `0` links aninhados |
| Ações independentes (`Endereço`, `Como chegar`, `Conhecer clínica`) | Aprovado | Sem conflito de cliques; links externos com `target="_blank"` e `rel="noopener noreferrer"` |
| Aderência a `UNIDADES.json` | Aprovado | 100% de correspondência exata nas 6 URLs (Home e páginas individuais) |
| Transmissão HTTP ao Google Maps | Aprovado | Todas as 6 URLs responderam HTTP `200` em `www.google.com` *(pino exato pendente de verificação presencial)* |

---

## 4. Arquivos Criados e Modificados

- **Criado:** `src/components/units/UnitFacadeVisual.tsx`
- **Criado:** `docs/DT-04A-RELATORIO.md`
- **Modificado:** `src/data/units.ts`
- **Modificado:** `src/data/site-config.ts`
- **Modificado:** `src/components/sections/UnitsSection.tsx`
- **Modificado:** `src/app/unidades/[slug]/page.tsx`
- **Modificado:** `CHECKPOINT.md`
- **Modificado:** `docs/CONTEUDO-PENDENTE.md`

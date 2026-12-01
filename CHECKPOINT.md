# CHECKPOINT — Atos Odonto 2.0 (`DRTHIAGO 2.0`)

**Última atualização:** 01/12/2026  
**Branch Git:** `main` (local, não publicado em produção)  
**Missões concluídas:**
- **DT-01** — Fundação do Projeto e Home Premium (Concluída)
- **DT-03A** — Equipe Real Atos Odonto 2.0 (Concluída)
- **DT-04A** — Endereços Oficiais e Integração Google Maps das Unidades (Concluída)
- **DT-04B** — Liberação das Fotografias das Clínicas para Apresentação Comercial (Concluída — todas as 3 unidades com fotografias ativas na Home e nas páginas individuais)

---

## 1. Alterações Entregues na Missão DT-04B

Todas as três clínicas da rede Atos Odonto exibem suas fotografias autorizadas provisoriamente para apresentação comercial (conforme confirmação explícita da **Opção A**), tanto nos cards da seção **Nossas unidades** na Home (`src/components/sections/UnitsSection.tsx`) quanto nas páginas individuais (`src/app/unidades/[slug]/page.tsx`):

1. **Ipupiara — BA — Fachada 02 (letreiro metálico)**:
   - Arquivo em uso: `public/images/unidades/ipupiara-fachada-original.webp` (`739 × 626 px`, `58,7 KB`).
   - **Conformidade estrita com as Regras 8 e 9**: como `referencias/unidades/web/fachada-02-letreiro-metalico.webp` apresentou defeito material de restauração por IA alterando **`CRO BA 10967`** para **`CRO BA 10067`**, a versão restaurada foi descartada. Foi aplicado um recorte geométrico não destrutivo da captura original (`referencias/unidades/originais/fachada-02-letreiro-metalico.webp`), removendo apenas a interface do aplicativo e preservando integralmente os letreiros originais (`ATOS ODONTO`, `77 991957530`, `Dr. Tiago Sodré`, `CRO BA 10967`), sem gerar novas imagens.
   - Enquadramento individual ajustado: `objectPosition: "50% 94%"`.
2. **Brotas de Macaúbas — BA — Fachada 01 (moldura azul iluminada, nº 31)**:
   - Arquivo em uso: `public/images/unidades/brotas-fachada-01-moldura-azul.webp` (`259,4 KB`), copiado diretamente de `referencias/unidades/web/fachada-01-moldura-azul.webp` após auditoria visual confirmar preservação de `31` e `ATOS ODONTO / Dr. Tiago Sodré`.
   - Enquadramento individual ajustado: `objectPosition: "50% 24%"`.
3. **Morpará — BA — Fachada 03 (prédio de dois pavimentos)**:
   - Arquivo em uso: `public/images/unidades/morpara-fachada-03-dois-pavimentos.webp` (`234,9 KB`), copiado diretamente de `referencias/unidades/web/fachada-03-predio-dois-pavimentos.webp` após auditoria visual confirmar preservação da arquitetura e da placa principal `ATOS ODONTO / Dr. Tiago Sodré`.
   - Enquadramento individual ajustado: `objectPosition: "50% 42%"`.

### Governança e Proteções Mantidas
- Todos os avisos visuais de `Fachada em validação` e fotografia pendente foram removidos dos três cards e das três páginas individuais.
- Os arquivos pesados de `referencias/unidades/upscale-4k/` **não** foram copiados nem carregados na aplicação.
- Todas as imagens permanecem marcadas internamente como **uso provisório para demonstração comercial** em `src/data/units.ts` (`state: "provisional-commercial"`, `authorizedForDemo: true`, `provisionalCommercialDemo: true`, `confirmedForProduction: false`) e no atributo DOM `data-facade-usage="provisional-commercial-demo"` em `src/components/units/UnitFacadeVisual.tsx`.
- Nenhuma unidade foi identificada como matriz; o layout aprovado, os endereços clicáveis, os botões independentes (`Como chegar` e `Conhecer clínica`) e demais seções do site foram integralmente preservados.

---

## 2. Validações Executadas (DT-04B — 3 Unidades Ativas)

- **`tsc --noEmit`**: Aprovado (`0` erros).
- **`eslint src`**: Aprovado (`0` erros, `0` avisos).
- **`next build` (Turbopack)**: Aprovado (`15` rotas estáticas/SSG compiladas em `1,65s`).
- **Auditoria em navegador real (Google Chrome, build de produção em `http://localhost:3000`)**:
  - **Home `#unidades` em 6 viewports** (`1440×900`, `1920×1080`, `1024×768`, `768×1024`, `390×844`, `360×800`): `overflowX: 0px`, `nestedAnchors: 0`, `0` erros de console, `3/3` fotografias carregadas (`imgLoaded: true`), `0` avisos de pendência visíveis, `data-facade-usage="provisional-commercial-demo"` presente em todos os cards e alturas uniformes por linha (`393px` em `1440/1920px`; `383px` em `1024/768px`).
  - **Páginas individuais (`/unidades/ipupiara`, `/unidades/brotas-de-macaubas`, `/unidades/morpara` em `1440×900`)**: HTTP `200`, `overflowX: 0px`, `0` erros de console, todas as 3 fotografias visíveis sem cortes nos letreiros ou no registro profissional `CRO BA 10967`.

---

## 3. Próximos Passos / Pendências antes de Publicação em Produção

- Não publicar em produção antes da homologação final dos itens registrados em [`docs/CONTEUDO-PENDENTE.md`](./docs/CONTEUDO-PENDENTE.md) (fotografias profissionais definitivas das fachadas, confirmação final da associação de Ipupiara, checagem presencial dos pinos no Google Maps, validação de CROs/contatos/LGPD e domínio definitivo).

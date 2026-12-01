# Atos Odonto 2.0 (`DRTHIAGO 2.0`)

Presença digital institucional e comercial da **Atos Odonto**, rede odontológica regional liderada pelo **Dr. Tiago Sodré** (Implantodontista), com três clínicas na Bahia: **Ipupiara**, **Brotas de Macaúbas** e **Morpará**.

> **Status atual — Missão DT-01 (Apresentação Comercial · Modo Demonstração)**
> Fundação técnica completa e Home editorial premium em modo demonstração. Nenhum dado fictício é apresentado como real e não há coleta/envio de dados pessoais, banco de dados ou integração de agenda nesta etapa.

---

## Stack Tecnológica

| Tecnologia | Versão | Papel |
| --- | --- | --- |
| **Next.js** (App Router) | `16.4.6` | Framework React full-stack e renderização SSR/SSG |
| **React / React DOM** | `19.3.1` | Biblioteca de interface |
| **TypeScript** | `5.9.3` | Tipagem estática em modo `strict` + `noUncheckedIndexedAccess` |
| **Tailwind CSS** | `4.3.5` | Design tokens e estilização responsiva |
| **Motion** | `14.14.0` | Microinterações seletivas, revelações e transições acessíveis |
| **Lucide React** | `1.85.0` | Iconografia de interface |

---

## Como Executar Localmente

```bash
# Instalar dependências
npm install

# Ambiente de desenvolvimento
npm run dev

# Verificações de qualidade
npm run typecheck
npm run lint
npm run build
npm run start
```

URL local padrão: `http://localhost:3000`

---

## Rotas Disponíveis

- `/` — Home institucional completa (10 seções obrigatórias + modal demonstrativo de agendamento)
- `/unidades/ipupiara` — Página dedicada à unidade Ipupiara — BA
- `/unidades/brotas-de-macaubas` — Página dedicada à unidade Brotas de Macaúbas — BA
- `/unidades/morpara` — Página dedicada à unidade Morpará — BA
- `/dr-tiago` — Página exclusiva preparada para a biografia e credenciais oficiais do Dr. Tiago Sodré
- `/privacidade` — Estrutura institucional da Política de Privacidade (LGPD)

---

## Arquitetura de Diretórios

```text
├── docs/
│   ├── CONTEUDO-PENDENTE.md     # Inventário de informações reais pendentes de validação
│   ├── DT-01-RELATORIO.md       # Relatório executivo e técnico da Missão DT-01
│   └── ROADMAP.md               # Evolução planejada das próximas missões
├── public/images/               # Assets oficiais tratados de forma não destrutiva e imagens de apoio
├── referencias/                 # Referências visuais originais (mockup aprovado, logo e fotografia)
├── src/
│   ├── app/                     # App Router (Home, unidades, dr-tiago, privacidade)
│   ├── components/
│   │   ├── booking/             # Contexto global e modal demonstrativo de solicitação
│   │   ├── brand/               # Logomarca oficial preservada e símbolo marca d'água
│   │   ├── icons/               # Ícones lineares sob medida das especialidades
│   │   ├── layout/              # Header premium e Footer institucional
│   │   ├── motion/              # MotionProvider (reduced-motion), Reveal e ParallaxLayer
│   │   └── sections/            # Seções editoriais da Home (Seções 02 a 09)
│   └── data/                    # Fonte central de dados preparada para futura migração a CMS/DB
├── CHECKPOINT.md                # Registro de estado, decisões, testes e próxima missão
├── DESIGN.md                    # Sistema oficial de identidade visual e direção artística
└── README.md
```

---

## Governança do Modo Demonstração

- Toda informação institucional confirmada e pendente está centralizada em `src/data/`.
- Nenhuma unidade é identificada como matriz ou principal sem confirmação formal.
- Nenhuma fotografia gerada por IA é apresentada como fachada ou interior real das clínicas.
- A fotografia oficial do Dr. Tiago Sodré e a logomarca oficial da Atos Odonto são preservadas integralmente.
- Consultas nunca são exibidas como confirmadas automaticamente; toda solicitação destaca confirmação posterior pela recepção da unidade.

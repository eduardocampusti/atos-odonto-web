# ROADMAP — Evolução da Plataforma Atos Odonto 2.0

Plano estratégico de evolução do **DRTHIAGO 2.0** desde a apresentação comercial (DT-01) até a plataforma operacional completa da rede Atos Odonto.

---

## Fase 1 — Missão DT-01 (Concluída nesta entrega)
### Fundação Técnica e Home Comercial Premium
- Arquitetura limpa em Next.js App Router, React 19, TypeScript strict, Tailwind CSS v4 e Motion.
- Sistema de design oficial documentado (`DESIGN.md`).
- Home completa com 10 seções, fidelidade ao mockup aprovado e preservação integral da logo e fotografia oficial do Dr. Tiago Sodré.
- Rotas individuais preparadas (`/unidades/[slug]`, `/dr-tiago`, `/privacidade`).
- Fluxo demonstrativo navegável de solicitação de agendamento e catálogo filtrável em modo demonstração.

---

## Fase 2 — Missão DT-02 (Próxima Recomendada)
### Curadoria de Conteúdo Real, Páginas Institucionais Completas e Fotografia Oficial
- Incorporação das fotografias reais das fachadas e interiores das 3 unidades (Ipupiara, Brotas de Macaúbas e Morpará).
- Publicação do conteúdo oficial validado: CROs, biografia e formação do Dr. Tiago Sodré, elenco oficial da equipe multidisciplinar com fotos reais e escalas reais por cidade.
- Preenchimento dos endereços, mapas interativos, telefones, canais oficiais de WhatsApp, horários de funcionamento e redes sociais.
- Enriquecimento das páginas individuais das unidades (`/unidades/*`), página completa do Dr. Tiago (`/dr-tiago`) e perfis individuais de profissionais.
- SEO técnico completo (Open Graph, JSON-LD `Dentist` / `LocalBusiness` para cada unidade, sitemap e robots).

---

## Fase 3 — Missão DT-03
### Backend, Banco de Dados e Fluxo Real de Solicitação de Agendamento
- Modelagem e provisionamento de banco de dados relacional (unidades, profissionais, especialidades, vínculos de atendimento, solicitações de agendamento).
- Formulário real de solicitação de consulta com validação, proteção antispam, consentimento LGPD e encaminhamento organizado para a recepção da unidade escolhida (incluindo atalho opcional contextualizado para WhatsApp da unidade).
- Registro estruturado de status de solicitação (`pendente`, `em contato`, `confirmado pela recepção`, `remarcado`, `cancelado`).

---

## Fase 4 — Missão DT-04
### Painel Administrativo e Operação das Recepcionistas
- Autenticação segura com perfis de acesso (`diretoria`, `recepcao_unidade`, `gestor_conteudo`).
- Painel operacional por unidade para gerenciar solicitações de agendamento recebidas.
- Gestão autônoma de unidades, horários, especialidades, profissionais, escalas semanais e galeria de fotos sem necessidade de deploy de código.

---

## Fase 5 — Missão DT-05
### Agenda Estruturada, Disponibilidade Real e Mensageria
- Evolução da agenda de papel para disponibilidade gerenciada por profissional e unidade.
- Notificações e lembretes de confirmação com pacientes e métricas gerenciais da rede.

export type ContentStatus = "confirmed" | "demonstration" | "pending";

export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly hasDropdown?: boolean;
}

export interface PendingFieldNotice {
  readonly id: string;
  readonly label: string;
  readonly placeholderText: string;
  readonly status: ContentStatus;
}

export const SITE_CONFIG = {
  brandName: "Atos Odonto",
  internalCode: "DRTHIAGO 2.0",
  tagline: "Rede Odontológica Regional · Bahia",
  demoMode: true,
  demoBadgeLabel: "Apresentação Comercial · Modo Demonstração",
  demoDisclaimer:
    "Esta versão apresenta a arquitetura visual e navegável da Atos Odonto. Informações institucionais pendentes, fotografias das unidades e cadastros oficiais da equipe serão inseridos após validação da diretoria.",
  leader: {
    name: "Dr. Tiago Sodré",
    specialty: "Implantodontista",
    role: "Liderança clínica da rede Atos Odonto",
    croLabel: "CRO-BA 10967 (sujeito à validação)",
    biographyStatus: "pending" as ContentStatus,
  },
  navigation: [
    { label: "Início", href: "/#inicio" },
    { label: "O Dr. Tiago", href: "/#dr-tiago" },
    { label: "Nossas clínicas", href: "/#unidades", hasDropdown: true },
    { label: "Especialidades", href: "/#especialidades" },
    { label: "Nossa equipe", href: "/#equipe" },
    { label: "Contato", href: "/#contato" },
  ] satisfies readonly NavItem[],
  contacts: {
    whatsapp: "WhatsApp oficial — a confirmar por unidade",
    phone: "Telefones das recepções — a confirmar",
    email: "E-mail institucional — a confirmar",
    hours: "Horários de atendimento — a confirmar por unidade",
    addresses: "Endereços disponíveis por unidade na seção Nossas unidades",
    socialStatus: "Perfis oficiais nas redes sociais — a vincular",
  },
} as const;

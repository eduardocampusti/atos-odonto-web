import type { ContentStatus } from "./site-config";

export type SpecialtyId =
  | "implantodontia"
  | "ortodontia"
  | "estetica-dental"
  | "endodontia"
  | "proteses-dentarias"
  | "odontopediatria";

export interface SpecialtyItem {
  readonly id: SpecialtyId;
  readonly name: string;
  readonly shortSummary: string;
  readonly editorialDescription: string;
  readonly status: ContentStatus;
  readonly statusNote: string;
}

export const SPECIALTIES: readonly SpecialtyItem[] = [
  {
    id: "implantodontia",
    name: "Implantodontia",
    shortSummary: "Implantes dentários com segurança",
    editorialDescription:
      "Reabilitação oral com planejamento individualizado para devolver função mastigatória, estabilidade e naturalidade ao sorriso.",
    status: "demonstration",
    statusNote: "Especialidade em destaque · escopo completo sujeito à validação da rede",
  },
  {
    id: "ortodontia",
    name: "Ortodontia",
    shortSummary: "Alinhamento e harmonia do sorriso",
    editorialDescription:
      "Acompanhamento ortodôntico voltado à saúde oclusal, equilíbrio facial e alinhamento dental em diferentes fases da vida.",
    status: "demonstration",
    statusNote: "Estrutura demonstrativa · confirmação de disponibilidade por unidade",
  },
  {
    id: "estetica-dental",
    name: "Estética dental",
    shortSummary: "Sorriso mais bonito, natural e saudável",
    editorialDescription:
      "Procedimentos estéticos conservadores planejados para valorizar a naturalidade e a proporção individual de cada paciente.",
    status: "demonstration",
    statusNote: "Estrutura demonstrativa · confirmação de disponibilidade por unidade",
  },
  {
    id: "endodontia",
    name: "Endodontia",
    shortSummary: "Tratamento de canal com precisão",
    editorialDescription:
      "Cuidado técnico dedicado à preservação da estrutura dental natural com conforto, critério clínico e controle rigoroso.",
    status: "demonstration",
    statusNote: "Estrutura demonstrativa · confirmação de disponibilidade por unidade",
  },
  {
    id: "proteses-dentarias",
    name: "Próteses dentárias",
    shortSummary: "Reabilitação e funcionalidade",
    editorialDescription:
      "Soluções protéticas desenvolvidas sob medida para restabelecer conforto, fonética, função e estética ao sorriso.",
    status: "demonstration",
    statusNote: "Estrutura demonstrativa · confirmação de disponibilidade por unidade",
  },
  {
    id: "odontopediatria",
    name: "Odontopediatria",
    shortSummary: "Cuidado especial para as crianças",
    editorialDescription:
      "Acompanhamento preventivo e acolhedor voltado ao público infantil, construindo uma relação tranquila com a saúde bucal.",
    status: "demonstration",
    statusNote: "Estrutura demonstrativa · confirmação de disponibilidade por unidade",
  },
] as const;

export const SPECIALTIES_META = {
  catalogStatus: "demonstration" as ContentStatus,
  disclaimer:
    "Catálogo demonstrativo de estrutura inicial. A relação definitiva de especialidades e procedimentos disponíveis em cada unidade será confirmada pela diretoria clínica.",
} as const;

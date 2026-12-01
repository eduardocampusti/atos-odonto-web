import type { SpecialtyId } from "./specialties";
import type { UnitSlug } from "./units";

export type PracticeAreaId =
  | "implantodontia"
  | "ortodontia"
  | "odontologia-e-estetica"
  | "cirurgiao-dentista"
  | "adulto-e-infantil"
  | "procedimentos-clinicos-esteticos";

export type ProcedureFilterId =
  | "implantodontia"
  | "ortodontia-ortopedia"
  | "facetas-lentes"
  | "clareamento"
  | "proteses"
  | "restauracoes"
  | "limpeza-profilaxia"
  | "extracoes"
  | "botox-harmonizacao"
  | "odontopediatria"
  | "gengivoplastia"
  | "rx-urgencias";

export interface FilterOption<T extends string> {
  readonly id: T;
  readonly label: string;
}

export const PRACTICE_AREA_FILTERS: readonly FilterOption<PracticeAreaId>[] = [
  { id: "implantodontia", label: "Implantodontia" },
  { id: "ortodontia", label: "Ortodontia" },
  { id: "odontologia-e-estetica", label: "Odontologia e estética" },
  { id: "cirurgiao-dentista", label: "Cirurgiã(o)-dentista" },
  { id: "adulto-e-infantil", label: "Público adulto e infantil" },
  {
    id: "procedimentos-clinicos-esteticos",
    label: "Clínica e estética (divulgados)",
  },
] as const;

export const PROCEDURE_FILTERS: readonly FilterOption<ProcedureFilterId>[] = [
  { id: "implantodontia", label: "Implantes dentários" },
  { id: "ortodontia-ortopedia", label: "Ortodontia / Ortopedia" },
  { id: "facetas-lentes", label: "Facetas e lentes em resina" },
  { id: "clareamento", label: "Clareamento" },
  { id: "proteses", label: "Próteses" },
  { id: "restauracoes", label: "Restaurações" },
  { id: "limpeza-profilaxia", label: "Limpeza / Profilaxia" },
  { id: "extracoes", label: "Extrações" },
  { id: "botox-harmonizacao", label: "Botox / Harmonização" },
  { id: "odontopediatria", label: "Odontopediatria" },
  { id: "gengivoplastia", label: "Gengivoplastia" },
  { id: "rx-urgencias", label: "Raio X / Urgências" },
] as const;

export interface TeamMemberProfile {
  readonly id: string;
  readonly slug: string;
  readonly isLeader?: boolean;
  readonly name: string;
  /** Identificação de área/atuação fiel às artes fornecidas (não classifica procedimentos como título de especialista). */
  readonly practiceAreaLabel: string;
  readonly practiceAreaId: PracticeAreaId;
  /** Registro CRO-BA conforme material fornecido, sempre sujeito à validação final da clínica. */
  readonly cro: string;
  readonly croNote: string;
  /**
   * Lista multi-unidade preparada para que um mesmo profissional possa atender em várias clínicas.
   * Vazia quando a escala por unidade ainda aguarda confirmação (nunca inferir vínculos).
   */
  readonly units: readonly UnitSlug[];
  readonly unitDisplayLabel: string;
  readonly unitStatusNote: string;
  /** Lista literal de procedimentos divulgados nas artes (não equivale a título de especialista). */
  readonly procedures: readonly string[];
  readonly procedureFilterIds: readonly ProcedureFilterId[];
  readonly bookingSpecialtyId?: SpecialtyId;
  readonly photoSrc: string;
  readonly photoVariant: "leader-cutout" | "framed-portrait";
  readonly photoAlt: string;
  readonly profileHref: string;
  readonly validationNotes: readonly string[];
  readonly sourceSummary: string;
}

export const TEAM_MEMBERS: readonly TeamMemberProfile[] = [
  {
    id: "dr-tiago-sodre",
    slug: "dr-tiago-sodre",
    isLeader: true,
    name: "Dr. Tiago Sodré",
    practiceAreaLabel: "Implantodontista",
    practiceAreaId: "implantodontia",
    cro: "CRO-BA 10967",
    croNote: "Consta no rodapé das artes · sujeito à validação final",
    units: [],
    unitDisplayLabel: "Rede Atos Odonto · escala por unidade a confirmar",
    unitStatusNote:
      "Liderança clínica da rede Atos Odonto na Bahia. Escala individual por cidade aguardando confirmação oficial.",
    procedures: ["Implantodontia"],
    procedureFilterIds: ["implantodontia"],
    bookingSpecialtyId: "implantodontia",
    photoSrc: "/images/dr-tiago-hero-cutout.webp",
    photoVariant: "leader-cutout",
    photoAlt:
      "Fotografia oficial do Dr. Tiago Sodré, Implantodontista à frente da rede Atos Odonto",
    profileHref: "/dr-tiago",
    validationNotes: [
      "CRO-BA 10967 consta no rodapé das artes fornecidas e aguarda validação final.",
      "Escala de atendimento por unidade, formação acadêmica e biografia oficial pendentes de confirmação.",
    ],
    sourceSummary:
      "Implantodontista à frente da rede Atos Odonto nas unidades da Bahia. Fotografia oficial preservada integralmente.",
  },
  {
    id: "dra-aricya-teixeira",
    slug: "dra-aricya-teixeira",
    name: "Dra. Aricya Teixeira",
    practiceAreaLabel: "Ortodontia",
    practiceAreaId: "ortodontia",
    cro: "CRO-BA 26627",
    croNote: "Extraído da arte de divulgação · sujeito à validação",
    units: ["morpara"],
    unitDisplayLabel: "Morpará — BA",
    unitStatusNote: "Unidade anunciada em material de divulgação · sujeita à validação",
    procedures: [
      "Ortodontia",
      "Extrações",
      "Profilaxia",
      "Restaurações",
      "Odontopediatria",
      "Clareamento dental",
      "Harmonização facial",
    ],
    procedureFilterIds: [
      "ortodontia-ortopedia",
      "extracoes",
      "limpeza-profilaxia",
      "restauracoes",
      "odontopediatria",
      "clareamento",
      "botox-harmonizacao",
    ],
    bookingSpecialtyId: "ortodontia",
    photoSrc: "/images/equipe/aricya-teixeira.webp",
    photoVariant: "framed-portrait",
    photoAlt: "Retrato da Dra. Aricya Teixeira — Atos Odonto Morpará",
    profileHref: "/equipe/dra-aricya-teixeira",
    validationNotes: [
      "Identificação de Ortodontia e lista de procedimentos extraídas da arte de divulgação; não classificadas como título de especialista sem validação formal.",
      "Vínculo com unidade, CRO-BA, agenda e autorização de uso de imagem sujeitos à validação da clínica.",
    ],
    sourceSummary:
      "Profissional anunciada em material de divulgação da unidade Morpará com foco em Ortodontia e procedimentos odontológicos clínicos e estéticos.",
  },
  {
    id: "dra-camila-souza",
    slug: "dra-camila-souza",
    name: "Dra. Camila Souza",
    practiceAreaLabel: "Cirurgiã-dentista",
    practiceAreaId: "cirurgiao-dentista",
    cro: "CRO-BA 30290",
    croNote: "Extraído da arte de divulgação · sujeito à validação",
    units: ["ipupiara"],
    unitDisplayLabel: "Ipupiara — BA",
    unitStatusNote: "Unidade anunciada em material de divulgação · sujeita à validação",
    procedures: [
      "Restaurações",
      "Extrações",
      "Limpeza",
      "Clareamento",
      "Botox",
      "Raio X",
      "Urgências",
    ],
    procedureFilterIds: [
      "restauracoes",
      "extracoes",
      "limpeza-profilaxia",
      "clareamento",
      "botox-harmonizacao",
      "rx-urgencias",
    ],
    photoSrc: "/images/equipe/camila-souza.webp",
    photoVariant: "framed-portrait",
    photoAlt: "Retrato da Dra. Camila Souza — Atos Odonto Ipupiara",
    profileHref: "/equipe/dra-camila-souza",
    validationNotes: [
      "Descrição como Cirurgiã-dentista e procedimentos divulgados extraídos da arte fornecida.",
      "Vínculo com unidade, CRO-BA, agenda e autorização de uso de imagem sujeitos à validação da clínica.",
    ],
    sourceSummary:
      "Cirurgiã-dentista anunciada em material de divulgação da unidade Ipupiara, com atuação em clínica geral, estética e atendimentos de urgência.",
  },
  {
    id: "dr-luis-fillipe-paixao",
    slug: "dr-luis-fillipe-paixao",
    name: "Dr. Luis Fillipe Paixão",
    practiceAreaLabel: "Cirurgião-dentista",
    practiceAreaId: "cirurgiao-dentista",
    cro: "CRO-BA 30715",
    croNote: "Extraído da arte de divulgação · sujeito à validação",
    units: ["ipupiara"],
    unitDisplayLabel: "Ipupiara — BA",
    unitStatusNote: "Unidade anunciada em material de divulgação · sujeita à validação",
    procedures: [
      "Limpezas",
      "Extrações",
      "Clareamentos",
      "Gengivoplastia",
      "Restaurações estéticas",
      "Prótese sobre implante",
      "Prótese removível e fixa",
    ],
    procedureFilterIds: [
      "limpeza-profilaxia",
      "extracoes",
      "clareamento",
      "gengivoplastia",
      "restauracoes",
      "proteses",
    ],
    bookingSpecialtyId: "proteses-dentarias",
    photoSrc: "/images/equipe/luis-fillipe-paixao.webp",
    photoVariant: "framed-portrait",
    photoAlt: "Retrato do Dr. Luis Fillipe Paixão — Atos Odonto Ipupiara",
    profileHref: "/equipe/dr-luis-fillipe-paixao",
    validationNotes: [
      "Descrição como Cirurgião-dentista e lista de procedimentos extraídas da arte fornecida.",
      "Vínculo com unidade, CRO-BA, agenda e autorização de uso de imagem sujeitos à validação da clínica.",
    ],
    sourceSummary:
      "Cirurgião-dentista anunciado em material de divulgação da unidade Ipupiara, com atuação em reabilitação protética, restaurações estéticas e clínica geral.",
  },
  {
    id: "dra-emilly-vitoria",
    slug: "dra-emilly-vitoria",
    name: "Dra. Emilly Vitória",
    practiceAreaLabel: "Clínica e estética (divulgados)",
    practiceAreaId: "procedimentos-clinicos-esteticos",
    cro: "CRO-BA a confirmar",
    croNote: "CRO ilegível na arte fornecida · pendente de validação",
    units: ["morpara"],
    unitDisplayLabel: "Morpará — BA",
    unitStatusNote: "Unidade anunciada em material de divulgação · sujeita à validação",
    procedures: [
      "Próteses",
      "Lentes em resina",
      "Clareamento",
      "Restaurações",
      "Limpeza",
      "Botox",
      "Raio X",
    ],
    procedureFilterIds: [
      "proteses",
      "facetas-lentes",
      "clareamento",
      "restauracoes",
      "limpeza-profilaxia",
      "botox-harmonizacao",
      "rx-urgencias",
    ],
    bookingSpecialtyId: "estetica-dental",
    photoSrc: "/images/equipe/emilly-vitoria.webp",
    photoVariant: "framed-portrait",
    photoAlt: "Retrato da Dra. Emilly Vitória — Atos Odonto Morpará",
    profileHref: "/equipe/dra-emilly-vitoria",
    validationNotes: [
      "Número de registro CRO-BA ilegível na arte original fornecida; confirmação obrigatória antes da publicação.",
      "Procedimentos listados conforme material de divulgação; não constituem título de especialista sem validação formal.",
    ],
    sourceSummary:
      "Profissional anunciada em material de divulgação da unidade Morpará com atendimentos clínicos, próteses e estética odontológica.",
  },
  {
    id: "dra-fernanda-sodre",
    slug: "dra-fernanda-sodre",
    name: "Dra. Fernanda Sodré",
    practiceAreaLabel: "Odontologia e estética",
    practiceAreaId: "odontologia-e-estetica",
    cro: "CRO-BA 18290",
    croNote: "Extraído da arte de divulgação · sujeito à validação",
    units: ["ipupiara"],
    unitDisplayLabel: "Ipupiara — BA",
    unitStatusNote: "Unidade anunciada em material de divulgação · sujeita à validação",
    procedures: [
      "Facetas/lentes em resina",
      "Botox",
      "Preenchimento labial",
      "Próteses em geral",
      "Clareamento",
      "Restaurações",
      "Extrações",
      "Limpezas",
    ],
    procedureFilterIds: [
      "facetas-lentes",
      "botox-harmonizacao",
      "proteses",
      "clareamento",
      "restauracoes",
      "extracoes",
      "limpeza-profilaxia",
    ],
    bookingSpecialtyId: "estetica-dental",
    photoSrc: "/images/equipe/fernanda-sodre.webp",
    photoVariant: "framed-portrait",
    photoAlt: "Retrato da Dra. Fernanda Sodré — Atos Odonto Ipupiara",
    profileHref: "/equipe/dra-fernanda-sodre",
    validationNotes: [
      "Descrição 'Odontologia e estética' e procedimentos divulgados extraídos da arte fornecida; não classificados como título de especialista.",
      "Vínculo com unidade, CRO-BA, agenda e autorização de uso de imagem sujeitos à validação da clínica.",
    ],
    sourceSummary:
      "Profissional anunciada em material de divulgação da unidade Ipupiara com atuação descrita em odontologia e estética.",
  },
  {
    id: "dra-erica-juy",
    slug: "dra-erica-juy",
    name: "Dra. Érica Juy",
    practiceAreaLabel: "Público adulto e infantil",
    practiceAreaId: "adulto-e-infantil",
    cro: "CRO-BA 16356",
    croNote: "Extraído da arte de divulgação · confirmar grafia do sobrenome",
    units: ["ipupiara"],
    unitDisplayLabel: "Ipupiara — BA",
    unitStatusNote: "Unidade anunciada em material de divulgação · sujeita à validação",
    procedures: [
      "Ortodontia",
      "Ortopedia facial",
      "Facetas em resina",
      "Clareamento",
      "Restaurações",
      "Limpeza",
      "Extrações",
      "Prótese",
    ],
    procedureFilterIds: [
      "ortodontia-ortopedia",
      "facetas-lentes",
      "clareamento",
      "restauracoes",
      "limpeza-profilaxia",
      "extracoes",
      "proteses",
    ],
    bookingSpecialtyId: "ortodontia",
    photoSrc: "/images/equipe/erica-juy.webp",
    photoVariant: "framed-portrait",
    photoAlt: "Retrato da Dra. Érica Juy — Atos Odonto Ipupiara",
    profileHref: "/equipe/dra-erica-juy",
    validationNotes: [
      "Confirmar grafia exata do sobrenome ('Juy') junto à clínica antes da publicação definitiva.",
      "Procedimentos divulgados extraídos da arte fornecida; não classificados como título de especialista sem validação formal.",
    ],
    sourceSummary:
      "Profissional anunciada em material de divulgação da unidade Ipupiara para atendimento ao público adulto e infantil.",
  },
] as const;

export const TEAM_CATALOG_META = {
  notice:
    "Informações e retratos extraídos das artes de divulgação da Atos Odonto. Registros CRO-BA, vínculos por unidade, procedimentos divulgados e uso de imagem seguem sujeitos à validação final da diretoria.",
} as const;

export function getTeamMemberBySlug(slug: string): TeamMemberProfile | undefined {
  return TEAM_MEMBERS.find((member) => member.slug === slug);
}

export function getTeamMembersByUnit(unitSlug: UnitSlug): TeamMemberProfile[] {
  return TEAM_MEMBERS.filter((member) => member.units.includes(unitSlug));
}

export type UnitSlug = "ipupiara" | "brotas-de-macaubas" | "morpara";

export type FacadePhotoState =
  | "confirmed-documentary"
  | "provisional-commercial"
  | "pending-confirmation";

export interface UnitFacadeMedia {
  readonly state: FacadePhotoState;
  /** Liberada expressamente para exibição na apresentação comercial (DT-04B). */
  readonly authorizedForDemo: boolean;
  /** Identificação interna de uso provisório para demonstração comercial (não definitivo para produção). */
  readonly provisionalCommercialDemo: boolean;
  /** Confirmação definitiva para publicação em produção. */
  readonly confirmedForProduction: boolean;
  readonly src: string | null;
  readonly alt: string;
  readonly objectPosition: string;
  readonly isAiRestored: boolean;
  readonly sourceFileReference: string | null;
  readonly auditNote: string;
  readonly placeholderBadge: string;
  readonly placeholderCaption: string;
}

export interface ClinicUnit {
  readonly slug: UnitSlug;
  readonly city: string;
  readonly state: "BA";
  readonly fullName: string;
  readonly unitTypeLabel: string;
  readonly shortDescription: string;
  readonly href: `/unidades/${UnitSlug}`;
  /** Endereço exato fornecido pelo responsável (sem alterações ou complementos inventados). */
  readonly address: string;
  readonly cep: string;
  readonly addressWithCep: string;
  /** URL oficial do Google Maps (pesquisa) codificada via URLSearchParams. */
  readonly mapsUrl: string;
  /** URL oficial do Google Maps (rotas/direções sem origem fictícia) codificada via URLSearchParams. */
  readonly directionsUrl: string;
  readonly hours: string;
  readonly receptionChannel: string;
  readonly facade: UnitFacadeMedia;
  readonly visualVariant:
    | "architectural-north"
    | "architectural-center"
    | "architectural-south";
  readonly coordinatesHint: string;
}

export function buildGoogleMapsSearchUrl(address: string, cep: string): string {
  const params = new URLSearchParams({
    api: "1",
    query: `${address}, CEP ${cep}, Brasil`,
  });
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

export function buildGoogleMapsDirectionsUrl(
  address: string,
  cep: string
): string {
  const params = new URLSearchParams({
    api: "1",
    destination: `${address}, CEP ${cep}, Brasil`,
  });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function createUnit(
  config: Omit<ClinicUnit, "addressWithCep" | "mapsUrl" | "directionsUrl">
): ClinicUnit {
  return {
    ...config,
    addressWithCep: `${config.address} · CEP ${config.cep}`,
    mapsUrl: buildGoogleMapsSearchUrl(config.address, config.cep),
    directionsUrl: buildGoogleMapsDirectionsUrl(config.address, config.cep),
  };
}

/**
 * Fonte única de verdade das unidades Atos Odonto na Bahia.
 * Ordem obrigatória: 1. Ipupiara — BA, 2. Brotas de Macaúbas — BA, 3. Morpará — BA.
 * Nenhuma unidade é identificada como matriz sem confirmação formal.
 */
export const CLINIC_UNITS: readonly ClinicUnit[] = [
  createUnit({
    slug: "ipupiara",
    city: "Ipupiara",
    state: "BA",
    fullName: "Ipupiara — BA",
    unitTypeLabel: "Unidade de Atendimento",
    shortDescription:
      "Atendimento odontológico integrado na região de Ipupiara, com acolhimento personalizado pela recepção local.",
    href: "/unidades/ipupiara",
    address: "Praça, 26-A, Comodo - Bairro: Centro – Ipupiara - BA",
    cep: "47590-000",
    hours: "Horário de funcionamento em validação com a unidade",
    receptionChannel:
      "Confirmação de agendamento via recepção local (canal a confirmar)",
    facade: {
      state: "provisional-commercial",
      authorizedForDemo: true,
      provisionalCommercialDemo: true,
      confirmedForProduction: false,
      src: "/images/unidades/ipupiara-fachada-original.webp",
      alt: "Fachada da clínica Atos Odonto em Ipupiara — BA com letreiro metálico Atos Odonto e Dr. Tiago Sodré (CRO BA 10967)",
      objectPosition: "50% 94%",
      isAiRestored: false,
      sourceFileReference:
        "referencias/unidades/originais/fachada-02-letreiro-metalico.webp",
      auditNote:
        "Autorizada na DT-04B para apresentação comercial (sujeita à confirmação final). Utilizado recorte não destrutivo da captura original preservando CRO BA 10967 intacto, conforme Regra 8, pois web/fachada-02-letreiro-metalico.webp alterou o registro para CRO BA 10067.",
      placeholderBadge: "Fachada em validação",
      placeholderCaption: "Confirmação da fotografia oficial pendente",
    },
    visualVariant: "architectural-north",
    coordinatesHint: "Chapada Diamantina · Bahia",
  }),
  createUnit({
    slug: "brotas-de-macaubas",
    city: "Brotas de Macaúbas",
    state: "BA",
    fullName: "Brotas de Macaúbas — BA",
    unitTypeLabel: "Unidade de Atendimento",
    shortDescription:
      "Estrutura preparada para levar odontologia de excelência e cuidado contínuo aos pacientes de Brotas de Macaúbas.",
    href: "/unidades/brotas-de-macaubas",
    address: "Rua Cel. José Campos, Centro - Brotas de Macaúbas, BA",
    cep: "47560-000",
    hours: "Horário de funcionamento em validação com a unidade",
    receptionChannel:
      "Confirmação de agendamento via recepção local (canal a confirmar)",
    facade: {
      state: "provisional-commercial",
      authorizedForDemo: true,
      provisionalCommercialDemo: true,
      confirmedForProduction: false,
      src: "/images/unidades/brotas-fachada-01-moldura-azul.webp",
      alt: "Fachada da clínica Atos Odonto em Brotas de Macaúbas — BA com moldura azul iluminada, número 31 e letreiro Atos Odonto Dr. Tiago Sodré",
      objectPosition: "50% 24%",
      isAiRestored: true,
      sourceFileReference:
        "referencias/unidades/web/fachada-01-moldura-azul.webp",
      auditNote:
        "Associação confirmada pelo responsável na DT-04B (Opção A) para apresentação comercial provisória. Versão restaurada web preservou textos, número 31 e letreiro íntegros em comparação à captura original.",
      placeholderBadge: "Fachada em validação",
      placeholderCaption: "Confirmação da fotografia oficial pendente",
    },
    visualVariant: "architectural-center",
    coordinatesHint: "Centro-Sul Baiano · Bahia",
  }),
  createUnit({
    slug: "morpara",
    city: "Morpará",
    state: "BA",
    fullName: "Morpará — BA",
    unitTypeLabel: "Unidade de Atendimento",
    shortDescription:
      "Cuidado odontológico humanizado e equipe multidisciplinar à disposição dos pacientes de Morpará e região.",
    href: "/unidades/morpara",
    address: "Avenida Rui Barbosa, Centro, Morpará - BA",
    cep: "47580-000",
    hours: "Horário de funcionamento em validação com a unidade",
    receptionChannel:
      "Confirmação de agendamento via recepção local (canal a confirmar)",
    facade: {
      state: "provisional-commercial",
      authorizedForDemo: true,
      provisionalCommercialDemo: true,
      confirmedForProduction: false,
      src: "/images/unidades/morpara-fachada-03-dois-pavimentos.webp",
      alt: "Fachada da clínica Atos Odonto em Morpará — BA em prédio de dois pavimentos com guarda-corpo de vidro e letreiro Atos Odonto Dr. Tiago Sodré",
      objectPosition: "50% 42%",
      isAiRestored: true,
      sourceFileReference:
        "referencias/unidades/web/fachada-03-predio-dois-pavimentos.webp",
      auditNote:
        "Associação confirmada pelo responsável na DT-04B (Opção A) para apresentação comercial provisória. Versão restaurada web preservou arquitetura de dois pavimentos e letreiro principal íntegros em comparação à captura original.",
      placeholderBadge: "Fachada em validação",
      placeholderCaption: "Confirmação da fotografia oficial pendente",
    },
    visualVariant: "architectural-south",
    coordinatesHint: "Vale São-Franciscano · Bahia",
  }),
] as const;

export function getUnitBySlug(slug: string): ClinicUnit | undefined {
  return CLINIC_UNITS.find((unit) => unit.slug === slug);
}

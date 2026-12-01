import type { ContentStatus } from "./site-config";

export interface GallerySpaceItem {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly category: string;
  readonly caption: string;
  readonly orientation: "landscape" | "portrait" | "wide";
  readonly aspectSpec: string;
  readonly status: ContentStatus;
  readonly tone: "navy-deep" | "slate-ice" | "cobalt-soft" | "navy-charcoal" | "steel-light";
}

export const CLINIC_GALLERY_ITEMS: readonly GallerySpaceItem[] = [
  {
    id: "recepcao-acolhimento",
    code: "01",
    title: "Recepção e acolhimento",
    category: "Ambiente de entrada",
    caption:
      "Espaço editorial reservado para fotografia real da recepção das unidades Atos Odonto, valorizando conforto, organização e atendimento presencial.",
    orientation: "wide",
    aspectSpec: "16:10 · Foto real pendente",
    status: "pending",
    tone: "navy-deep",
  },
  {
    id: "consultorio-clinico",
    code: "02",
    title: "Salas clínicas",
    category: "Atendimento odontológico",
    caption:
      "Espaço reservado para fotografia real dos consultórios odontológicos, iluminação clínica e ergonomia dos ambientes de atendimento.",
    orientation: "portrait",
    aspectSpec: "4:5 · Foto real pendente",
    status: "pending",
    tone: "slate-ice",
  },
  {
    id: "diagnostico-tecnologia",
    code: "03",
    title: "Recursos clínicos e planejamento",
    category: "Estrutura técnica",
    caption:
      "Espaço reservado para registros reais dos equipamentos e recursos de apoio ao diagnóstico utilizados pela equipe.",
    orientation: "landscape",
    aspectSpec: "4:3 · Foto real pendente",
    status: "pending",
    tone: "cobalt-soft",
  },
  {
    id: "sala-espera",
    code: "04",
    title: "Sala de espera",
    category: "Experiência do paciente",
    caption:
      "Espaço reservado para fotografia real das áreas de espera planejadas para o conforto de pacientes e acompanhantes.",
    orientation: "landscape",
    aspectSpec: "4:3 · Foto real pendente",
    status: "pending",
    tone: "steel-light",
  },
  {
    id: "biosseguranca-esterilizacao",
    code: "05",
    title: "Biossegurança e cuidados",
    category: "Padrão operacional",
    caption:
      "Espaço reservado para apresentação visual dos ambientes dedicados à higienização, esterilização e controle clínico.",
    orientation: "wide",
    aspectSpec: "16:9 · Foto real pendente",
    status: "pending",
    tone: "navy-charcoal",
  },
] as const;

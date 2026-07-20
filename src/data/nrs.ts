import { StaticImageData } from "next/image";
import trainingClassroom from "../../public/training-classroom.jpg";

export type Modality = "100% Online EaD";
export type Level = "Básico" | "Intermediário" | "Avançado";
export type Category =
  | "Altura"
  | "Espaço Confinado"
  | "Elétrica"
  | "CIPA"
  | "EPI"
  | "Máquinas"
  | "Ergonomia"
  | "Construção"
  | "Inflamáveis";

export const CATEGORIES: Category[] = [
  "Altura",
  "Espaço Confinado",
  "Elétrica",
  "CIPA",
  "EPI",
  "Máquinas",
  "Ergonomia",
  "Construção",
  "Inflamáveis",
];

export interface Training {
  slug: string;
  nr: string;
  nrNumber: string;
  title: string;
  short: string;
  longDescription?: string;
  category: Category;
  hours: number;
  modality: Modality;
  level: Level;
  validity: string;
  audience: string;
  price: string;
  featured?: boolean;
  trainingSchedule: string[];
  bannerImage: StaticImageData;
}

export function getTraining(slug: string) {
  return TRAININGS.find((t) => t.slug === slug);
}

export const TRAININGS: Training[] = [
  {
    slug: "nr-33-espaco-confinado",
    nr: "NR-33",
    nrNumber: "33",
    title: "Espaço Confinado",
    short:
      "Segurança e saúde nos trabalhos em espaços confinados — trabalhador e vigia.",
    category: "Espaço Confinado",
    hours: 16,
    modality: "100% Online EaD",
    level: "Intermediário",
    validity: "1 ano",
    audience: "Trabalhadores autorizados e vigias.",
    price: "R$ 640",
    featured: true,
    trainingSchedule: [
      "Definições e responsabilidades",
      "Reconhecimento, avaliação e controle de riscos",
      "Funcionamento de equipamentos utilizados",
      "Procedimentos e utilização da Permissão de Entrada e Trabalho",
      "Noções de resgate e primeiros socorros",
    ],
    bannerImage: trainingClassroom,
  },
];

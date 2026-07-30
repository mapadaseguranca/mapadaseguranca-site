import trainingsData from "./nrs.json";

export type Modality = "100% Online EaD";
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
  validity: string;
  audience?: string;
  price: string;
  featured?: boolean;
  trainingSchedule: string[];
  redirectLink?: string;
  bannerImage: string;
  mainImage?: string;
}

interface TrainingSeed
  extends Omit<Training, "bannerImage" | "mainImage"> {
  bannerImage?: string;
  mainImage?: string;
}

function mapTraining(training: TrainingSeed): Training {
  return {
    ...training,
    bannerImage: training.bannerImage ?? "",
    mainImage: training.mainImage ?? undefined,
  };
}

export function getTraining(slug: string) {
  return TRAININGS.find((t) => t.slug === slug);
}

export const TRAININGS: Training[] = (trainingsData as TrainingSeed[]).map(
  mapTraining,
);

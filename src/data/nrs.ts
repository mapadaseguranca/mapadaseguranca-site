import trainingsData from "./nrs.json";

export type Modality = "100% Online EaD";
export type Category =
  | "Administração e negócios"
  | "Atendimento ao cliente"
  | "Formação"
  | "Informática"
  | "Interativos"
  | "NR - Formação"
  | "NR - Reciclagem"
  | "Pacote Office"
  | "RAC - Vale";

export const CATEGORIES: Category[] = [
  "Administração e negócios",
  "Atendimento ao cliente",
  "Formação",
  "Informática",
  "Interativos",
  "NR - Formação",
  "NR - Reciclagem",
  "Pacote Office",
  "RAC - Vale",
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
  price: string;
  featured?: boolean;
  trainingSchedule: string[];
  redirectLink: string;
  bannerImage?: string;
  mainImage?: string;
}

function mapTraining(training: Training): Training {
  return {
    ...training,
    bannerImage: training.bannerImage ?? "https://imgh.in/host/mkdm0u",
    mainImage: training.mainImage ?? undefined,
  };
}

export function getTraining(slug: string) {
  return TRAININGS.find((t) => t.slug === slug);
}

export const TRAININGS: Training[] = (trainingsData as Training[]).map(
  mapTraining,
);

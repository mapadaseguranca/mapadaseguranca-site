import { Metadata } from "next";
import { Hero } from "@/components/PageComponents/Trainings/HeroTrainings";
import TrainingsClient from "@/components/PageComponents/Trainings/TrainingsClient";
import { Suspense } from "react";


export const metadata: Metadata = {
  title: "Treinamentos em NRs - Normas Regulamentadoras",
};

export default function TreinamentosPage() {
  return (
    <Suspense
      fallback={
        <div className="container-page py-14 md:py-20">Carregando...</div>
      }
    >
    <section className="container-page py-10 md:py-20 xl:max-w-full min-[1660px]:max-w-[75%]!">
      <div className="flex flex-col gap-6 md:justify-between">
        <Hero />
      </div>

      <TrainingsClient />
    </section>
    </Suspense>
  );
}

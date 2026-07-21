import { Metadata } from "next";
import { Hero } from "@/components/PageComponents/Trainings/HeroTrainings";
import TrainingsClient from "@/components/PageComponents/Trainings/TrainingsClient";


export const metadata: Metadata = {
  title: "Treinamentos de NRs",
};

export default function TreinamentosPage() {
  return (
    <section className="container-page py-10 md:py-20 xl:max-w-full min-[1660px]:max-w-[75%]!">
      <div className="flex flex-col gap-6 md:justify-between">
        <Hero />
      </div>

      <TrainingsClient />
    </section>
  );
}

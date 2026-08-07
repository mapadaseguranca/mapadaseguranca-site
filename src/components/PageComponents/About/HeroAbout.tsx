import trainingClassroom from "@/../public/training-classroom.jpg";
import Image from "next/image";

export const HeroAbout = () => {
    return(
        <section className="container-page py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <span className="eyebrow">Sobre nós</span>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-6xl">
              Segurança do trabalho é cuidar de vidas. <br/> Nós damos a maior importância.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              A Mapa da Segurança nasceu para preencher uma lacuna clara no
              mercado brasileiro: treinamentos de NR feitos com profundidade
              técnica, didática moderna e a seriedade que a sua empresa
              exige.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-border">
            <Image
              src={trainingClassroom}
              alt="Sala de treinamento Mapa da Segurança"
              width={1400}
              height={1000}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
    )
}
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Carrinho",
};

export default function CarrinhoPage() {
  return (
    <section>
      <div className="max-w-2xl">
        <span className="eyebrow">Seu carrinho</span>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight md:text-5xl">
          Revise os treinamentos antes de finalizar.
        </h1>
      </div>
    </section>
  );
}

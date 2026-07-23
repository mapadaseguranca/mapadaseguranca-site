import type { Metadata } from "next";
import FaqClient from "../../components/PageComponents/Faq/FaqClient";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Perguntas Frequentes",
};

export default function FaqPage() {
  return (
    <Suspense
      fallback={
        <div className="container-page py-14 md:py-20">Carregando...</div>
      }
    >
      <FaqClient />
    </Suspense>
  );
}

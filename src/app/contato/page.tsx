import { ContactForm } from "@/components/PageComponents/Contact/ContactForm";
import { ContactInfo } from "@/components/PageComponents/Contact/ContactInfo";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: "Contato",
};

export default function ContatoPage() {
  return (
    <section className="container-page py-14 md:py-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">

        <ContactInfo/>

        <ContactForm/>
      </div>
    </section>
  );
}
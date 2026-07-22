'use client'

import { Send } from "lucide-react";
import Form from "next/form"
import { handleSubmit } from "@/hooks/contactHandleSubmit";
import * as z from "zod";

const contactSchema = z.object({
    name: z.string().min(1, {error: "Este campo é obrigatório"}).max(100),
    company: z.string().min(1, {error: "Este campo é obrigatório"}).max(200),
    email: z.email().min(1, {error: "Este campo é obrigatório"}).max(100),
    phone: z.e164().min(1, {error: "Este campo é obrigatório"}),
    subject: z.string().min(1, {error: "Este campo é obrigatório"}).max(200),
    message: z.string().min(1, {error: "Este campo é obrigatório"}).max(10000)
})

export type ContactData = z.infer<typeof contactSchema>;

export const ContactForm = () => {
  return (
    <Form
      className="rounded-3xl border border-border bg-white p-8 shadow-(--shadow-card)"
      action={handleSubmit}
      onSubmit={(e) => e.preventDefault()}
    >
      <h2 className="font-display text-2xl font-semibold">
        Envie sua mensagem
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Conte um pouco sobre sua operação e as NRs de interesse.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Field label="Nome" placeholder="Seu nome" />
        <Field label="Empresa" placeholder="Razão social" />
        <Field label="E-mail" type="email" placeholder="voce@empresa.com" />
        <Field label="Telefone" placeholder="+55 (11) 99999-0000" />
      </div>

      <div className="mt-4">
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Interesse
        </label>
        <select className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary/50">
          <option>Turma in company</option>
          <option>Consultoria em NRs</option>
          <option>Dúvidas</option>
          <option>Outro</option>
        </select>
      </div>

      <div className="mt-4">
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Mensagem
        </label>
        <textarea
          rows={5}
          placeholder="Como podemos ajudar?"
          className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary/50"
        />
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-(--shadow-glow)"
      >
        Enviar mensagem <Send size={16} />
      </button>

    </Form>
  );
};

function Field({
  label,
  type = "text",
  placeholder,
}: {
  label: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary/50"
      />
    </label>
  );
}
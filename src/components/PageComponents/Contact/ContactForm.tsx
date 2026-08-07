'use client'

import { Send } from "lucide-react";
import { useEffect, useState } from "react";
import type { ChangeEvent, SyntheticEvent } from "react";
import { contactSchema, handleSubmit } from "@/hooks/contactHandleSubmit";

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  honeypot: string;
};

const initialState: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  subject: "Turma in company",
  message: "",
  honeypot: "",
};

export const ContactForm = () => {
  const [formData, setFormData] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const onSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setSuccessMessage("");

    if (isSubmitting || cooldown > 0) {
      return;
    }

    setIsSubmitting(true);

    const result = contactSchema.safeParse({
      name: formData.name.trim(),
      company: formData.company.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
      honeypot: formData.honeypot,
    });

    if (!result.success) {
      const fieldErrors = result.error.issues.reduce((acc, issue) => {
        const key = issue.path[0] as keyof FormState;
        if (!acc[key]) {
          acc[key] = issue.message;
        }
        return acc;
      }, {} as Partial<Record<keyof FormState, string>>);

      setErrors(fieldErrors);
      setIsSubmitting(false);
      return;
    }

    const response = await handleSubmit(result.data);

    if (response.success) {
      setSuccessMessage("Mensagem enviada com sucesso!");
      setFormData(initialState);
      setCooldown(60);
      setIsSubmitting(false);
      return;
    }

    setSuccessMessage(response.message || "Erro ao enviar mensagem. Tente novamente mais tarde.");
    setIsSubmitting(false);
  };

  useEffect(() => {
    if (cooldown <= 0) {
      return;
    }

    const timer = window.setInterval(() => {
      setCooldown((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [cooldown]);

  return (
    <form
      className="rounded-3xl border border-border bg-white p-8 shadow-(--shadow-card)"
      onSubmit={onSubmit}
    >
      <h2 className="font-display text-2xl font-semibold">Envie sua mensagem</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Conte um pouco sobre sua empresa e os treinamentos de interesse.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Field
          label="Nome"
          name="name"
          placeholder="Seu nome"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Field
          label="Empresa"
          name="company"
          placeholder="Razão social"
          value={formData.company}
          onChange={handleChange}
          error={errors.company}
        />
        <Field
          label="E-mail"
          name="email"
          type="email"
          placeholder="voce@empresa.com"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />
        <Field
          label="Telefone"
          name="phone"
          placeholder="(11) 99999-0000"
          value={formData.phone}
          onChange={handleChange}
          error={errors.phone}
        />
      </div>

      <div className="mt-4">
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Interesse
        </label>
        <select
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary/50"
        >
          <option value="Turma in company">Treinamentos in company</option>
          <option value="Consultoria em NRs">Consultoria</option>
          <option value="Solicitar Orçamento">Solicitar Orçamento</option>
          <option value="Dúvidas">Dúvidas</option>
          <option value="Outro">Outro</option>
        </select>
        {errors.subject && <p className="mt-2 text-sm text-red-600">{errors.subject}</p>}
      </div>

      <div className="mt-4">
        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Mensagem
        </label>
        <textarea
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Como podemos ajudar?"
          className="mt-2 w-full rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none focus:border-primary/50"
        />
        {errors.message && <p className="mt-2 text-sm text-red-600">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting || cooldown > 0}
        className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-(--shadow-glow) ${
          isSubmitting || cooldown > 0
            ? "cursor-not-allowed bg-primary/60"
            : "cursor-pointer bg-primary"
        }`}
      >
        {cooldown > 0 ? `Aguarde ${cooldown}s` : isSubmitting ? "Enviando..." : "Enviar mensagem"}
        <Send size={16} />
        </button>
      {successMessage && (
        <p className="mt-3 text-center text-sm text-green-600">{successMessage}</p>
      )}
    </form>
  );
};

function Field({
  label,
  type = "text",
  placeholder,
  name,
  value,
  onChange,
  error,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  name: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`mt-2 w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-primary/50 ${
          error ? "border-red-500" : "border-border"
        }`}
      />
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </label>
  );
}

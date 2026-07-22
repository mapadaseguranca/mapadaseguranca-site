import * as z from "zod";

export const contactSchema = z.object({
  name: z.string().min(1, { error: "Este campo é obrigatório" }).max(100),
  company: z.string().min(1, { error: "Este campo é obrigatório" }).max(200),
  email: z
    .email({ error: "Verifique se este e-mail é válido" })
    .min(1, { error: "Este campo é obrigatório" })
    .max(100),
  phone: z
    .string({ error: "Verifique se este número de telefone é válido" })
    .min(1, { error: "Este campo é obrigatório" })
    .regex(/^\s*(\((\d{2})\)|(\d{2}))[-. ]?(\d{5}|\d{4})[-. ]?(\d{4})[-. ]?\s*$/, {
      error: "Verifique se este número de telefone é válido",
    }),
  subject: z.string().min(1, { error: "Este campo é obrigatório" }).max(200),
  message: z.string().min(1, { error: "Este campo é obrigatório" }).max(10000),
  honeypot: z.string().optional(),
});

export type ContactData = z.infer<typeof contactSchema>;

export async function handleSubmit(data: ContactData) {
    data.phone = formatPhone(data.phone);

  const response = await fetch("/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => null);
    return {
      success: false,
      message: payload?.message || "Erro ao enviar mensagem.",
    };
  }

  return response.json();
}

function formatPhone(phone: string): string {
  const regex = /^\s*(\((\d{2})\)|(\d{2}))[-. ]?(\d{5}|\d{4})[-. ]?(\d{4})[-. ]?\s*$/;

  return phone.replace(regex, (_match, _dddGroup, dddParens, dddPlain, part1, part2) => {
    const ddd = dddParens ?? dddPlain;
    return `(${ddd}) ${part1}-${part2}`;
  });
}
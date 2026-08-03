import { contactSchema } from "@/hooks/contactHandleSubmit";
import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const resendApiTo: string = process.env.RESEND_API_TO!;
if (!resendApiKey) {
  throw new Error("Missing RESEND_API_KEY environment variable.");
}
const resend = new Resend(resendApiKey);

const rateLimitStore = new Map<string, { count: number; firstRequestAt: number }>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; 
const RATE_LIMIT_MAX_REQUESTS = 5;

function getClientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const now = Date.now();
  const existing = rateLimitStore.get(clientIp);

  if (existing) {
    if (now - existing.firstRequestAt < RATE_LIMIT_WINDOW_MS) {
      if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
        return new Response(
          JSON.stringify({ success: false, message: "Muitas tentativas. Tente novamente mais tarde." }),
          { status: 429 },
        );
      }
      existing.count += 1;
    } else {
      rateLimitStore.set(clientIp, { count: 1, firstRequestAt: now });
    }
  } else {
    rateLimitStore.set(clientIp, { count: 1, firstRequestAt: now });
  }

  const body = await request.json();
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return new Response(
      JSON.stringify({ success: false, message: "Dados inválidos." }),
      { status: 400 },
    );
  }

  const data = parsed.data;
  if (data.honeypot) {
    return new Response(
      JSON.stringify({ success: false, message: "Requisição suspeita." }),
      { status: 401 },
    );
  }

  const { name, company, email, phone, subject, message } = data;

  try {
    const { error } = await resend.emails.send({
      to: [resendApiTo],
      template: {
        id: "contacttemplate",
        variables: {
          user_email: email,
          user_name: name,
          user_phone: phone,
          user_company: company,
          email_category: subject,
          message,
        },
      },
    });

    if (error) {
      return new Response(
        JSON.stringify({ success: false, message: String(error) }),
        { status: 500 },
      );
    }

    return new Response(
      JSON.stringify({ success: true, message: "Mensagem enviada com sucesso!" }),
      { status: 200 },
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ success: false, message: String(err) }),
      { status: 500 },
    );
  }
}

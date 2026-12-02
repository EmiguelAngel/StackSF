import { NextResponse } from "next/server";
import { siteConfig } from "@/data/content";
import {
  escapeHtml,
  parseContactChannel,
  validateContactForm,
  type ContactFormValues,
} from "@/lib/contactValidation";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

// shortcut: rate limit en memoria por instancia; migrar a Upstash Redis si escala el tráfico.
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS,
  );

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readString(obj: Record<string, unknown>, key: string): string {
  const value = obj[key];
  return typeof value === "string" ? value : "";
}

export async function POST(request: Request) {
  if (isRateLimited(getClientIp(request))) {
    return NextResponse.json(
      {
        error:
          "Has enviado demasiadas solicitudes en pocos minutos. Intenta de nuevo más tarde o escríbenos directamente.",
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Formato de solicitud inválido." },
      { status: 400 },
    );
  }

  if (!isRecord(body)) {
    return NextResponse.json(
      { error: "Formato de solicitud inválido." },
      { status: 400 },
    );
  }

  // Honeypot anti-bots: si viene con contenido, responder 200 sin enviar correo.
  if (readString(body, "website").trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const values: ContactFormValues = {
    name: readString(body, "name"),
    contactChannel: readString(body, "contactChannel"),
    company: readString(body, "company"),
    projectBrief: readString(body, "projectBrief"),
  };

  const errors = validateContactForm(values);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { error: "Revisa los campos del formulario.", fieldErrors: errors },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "El servicio de correo aún no está configurado en el servidor. Escríbenos directamente a " +
          siteConfig.email,
      },
      { status: 503 },
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || "StackSF <onboarding@resend.dev>";

  const name = values.name.trim();
  const company = values.company.trim();
  const brief = values.projectBrief.trim();
  const parsedChannel = parseContactChannel(values.contactChannel);
  const channelDisplay = parsedChannel?.value ?? values.contactChannel.trim();

  const whatsappUrl =
    parsedChannel?.kind === "whatsapp"
      ? `https://wa.me/${parsedChannel.digits}`
      : null;

  const subject = `[StackSF] Nueva solicitud de diagnóstico — ${company}`;
  const text = [
    `Nueva solicitud desde ${siteConfig.brandName}`,
    "",
    `Nombre: ${name}`,
    `Empresa: ${company}`,
    `Contacto: ${channelDisplay}${whatsappUrl ? ` (${whatsappUrl})` : ""}`,
    "",
    "Qué necesita construir:",
    brief,
  ].join("\n");

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111318; max-width: 600px; line-height: 1.55;">
      <div style="border-top: 3px solid #FF6B00; border: 1px solid #E4E4E7; padding: 24px; background: #FFFFFF;">
        <p style="margin: 0 0 8px; font-family: monospace; font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #C24C00;">
          Nueva solicitud de diagnóstico · StackSF
        </p>
        <h2 style="margin: 0 0 20px; font-size: 20px; color: #111318;">
          ${escapeHtml(company)}
        </h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #E4E4E7; color: #6B7280; width: 120px;">Nombre</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #E4E4E7; font-weight: 600;">${escapeHtml(name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #E4E4E7; color: #6B7280;">Empresa</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #E4E4E7; font-weight: 600;">${escapeHtml(company)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; border-bottom: 1px solid #E4E4E7; color: #6B7280;">Contacto</td>
            <td style="padding: 8px 0; border-bottom: 1px solid #E4E4E7;">
              ${escapeHtml(channelDisplay)}
              ${
                whatsappUrl
                  ? ` · <a href="${whatsappUrl}" style="color: #00778A; font-weight: 600;">Abrir WhatsApp ↗</a>`
                  : ""
              }
            </td>
          </tr>
        </table>
        <p style="margin: 0 0 8px; font-family: monospace; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #6B7280;">
          Qué necesita construir
        </p>
        <div style="background: #F5F6F8; border: 1px solid #E4E4E7; padding: 14px; white-space: pre-wrap; font-size: 14px;">${escapeHtml(brief)}</div>
      </div>
    </div>
  `.trim();

  const resendPayload: Record<string, unknown> = {
    from: fromEmail,
    to: [toEmail],
    subject,
    text,
    html,
  };

  if (parsedChannel?.kind === "email") {
    resendPayload.reply_to = parsedChannel.value;
  }

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(resendPayload),
    });

    if (!response.ok) {
      const errorDetail = await response.text().catch(() => "");
      console.error("[api/contact] Resend error:", response.status, errorDetail);
      return NextResponse.json(
        {
          error:
            "No pudimos enviar tu solicitud en este momento. Intenta de nuevo o escríbenos directamente a " +
            siteConfig.email,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/contact] Network error:", err);
    return NextResponse.json(
      {
        error:
          "Error de conexión al enviar tu solicitud. Escríbenos directamente a " +
          siteConfig.email,
      },
      { status: 502 },
    );
  }
}

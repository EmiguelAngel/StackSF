import { NextResponse } from "next/server";
import { siteConfig } from "@/data/content";
import {
  escapeHtml,
  normalizeWhatsappDigits,
  validateContactForm,
  type ContactFormValues,
} from "@/lib/contactValidation";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const PUBLIC_ORIGIN = "https://stacksf.vercel.app";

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

function formatColombiaTimestamp(date: Date): string {
  return new Intl.DateTimeFormat("es-CO", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "America/Bogota",
  }).format(date);
}

interface EmailTemplateData {
  readonly name: string;
  readonly company: string;
  readonly email: string;
  readonly whatsapp: string;
  readonly whatsappUrl: string;
  readonly mailtoUrl: string;
  readonly brief: string;
  readonly receivedAt: string;
}

function buildLeadEmailHtml(data: EmailTemplateData): string {
  const logoUrl = `${PUBLIC_ORIGIN}${siteConfig.logo.src}`;

  return `
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  </head>
  <body style="margin:0;padding:24px 12px;background-color:#F5F6F8;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111318;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:620px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E4E4E7;">
      <!-- Barra superior tricolor StackSF -->
      <tr>
        <td style="padding:0;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td width="33.33%" height="4" style="background-color:#39FF14;font-size:0;line-height:0;">&nbsp;</td>
              <td width="33.34%" height="4" style="background-color:#FF6B00;font-size:0;line-height:0;">&nbsp;</td>
              <td width="33.33%" height="4" style="background-color:#00F5FF;font-size:0;line-height:0;">&nbsp;</td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- Cabecera de marca -->
      <tr>
        <td style="padding:20px 28px;background-color:#F5F6F8;border-bottom:1px solid #E4E4E7;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td valign="middle">
                <img src="${logoUrl}" alt="StackSF" height="28" style="display:block;height:28px;width:auto;border:0;" />
              </td>
              <td align="right" valign="middle">
                <span style="display:inline-block;padding:4px 10px;background-color:#FFFFFF;border:1px solid #E4E4E7;font-family:'Courier New',Courier,monospace;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#C24C00;">
                  NUEVO LEAD B2B
                </span>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- Título y fecha -->
      <tr>
        <td style="padding:28px 28px 20px;">
          <p style="margin:0 0 6px;font-family:'Courier New',Courier,monospace;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#6B7280;">
            Solicitud de diagnóstico · ${escapeHtml(data.receivedAt)}
          </p>
          <h1 style="margin:0;font-size:24px;line-height:1.2;font-weight:700;letter-spacing:-0.02em;color:#111318;">
            ${escapeHtml(data.company)}
          </h1>
          <p style="margin:6px 0 0;font-size:14px;color:#4B5563;">
            Enviada por <strong style="color:#111318;">${escapeHtml(data.name)}</strong>
          </p>
        </td>
      </tr>

      <!-- Ficha estructurada de contacto -->
      <tr>
        <td style="padding:0 28px 24px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #E4E4E7;background-color:#FFFFFF;">
            <tr>
              <td style="padding:11px 16px;border-bottom:1px solid #E4E4E7;background-color:#F5F6F8;width:130px;font-family:'Courier New',Courier,monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#6B7280;">
                Nombre
              </td>
              <td style="padding:11px 16px;border-bottom:1px solid #E4E4E7;font-size:14px;font-weight:600;color:#111318;">
                ${escapeHtml(data.name)}
              </td>
            </tr>
            <tr>
              <td style="padding:11px 16px;border-bottom:1px solid #E4E4E7;background-color:#F5F6F8;font-family:'Courier New',Courier,monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#6B7280;">
                Empresa
              </td>
              <td style="padding:11px 16px;border-bottom:1px solid #E4E4E7;font-size:14px;font-weight:600;color:#111318;">
                ${escapeHtml(data.company)}
              </td>
            </tr>
            <tr>
              <td style="padding:11px 16px;border-bottom:1px solid #E4E4E7;background-color:#F5F6F8;font-family:'Courier New',Courier,monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#6B7280;">
                Correo
              </td>
              <td style="padding:11px 16px;border-bottom:1px solid #E4E4E7;font-size:14px;">
                <a href="${data.mailtoUrl}" style="color:#00778A;font-weight:600;text-decoration:none;">
                  ${escapeHtml(data.email)}
                </a>
              </td>
            </tr>
            <tr>
              <td style="padding:11px 16px;background-color:#F5F6F8;font-family:'Courier New',Courier,monospace;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#6B7280;">
                WhatsApp
              </td>
              <td style="padding:11px 16px;font-size:14px;">
                <a href="${data.whatsappUrl}" style="color:#1B7A0B;font-weight:600;text-decoration:none;">
                  ${escapeHtml(data.whatsapp)} ↗
                </a>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- Descripción del proyecto -->
      <tr>
        <td style="padding:0 28px 26px;">
          <p style="margin:0 0 8px;font-family:'Courier New',Courier,monospace;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#6B7280;">
            Qué necesita construir
          </p>
          <div style="background-color:#F5F6F8;border:1px solid #E4E4E7;border-left:3px solid #FF6B00;padding:16px 18px;font-size:14px;line-height:1.65;color:#111318;white-space:pre-wrap;">${escapeHtml(data.brief)}</div>
        </td>
      </tr>

      <!-- Botones de respuesta rápida -->
      <tr>
        <td style="padding:0 28px 28px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0">
            <tr>
              <td style="padding-right:10px;padding-bottom:8px;">
                <a href="${data.whatsappUrl}" style="display:inline-block;padding:12px 20px;background-color:#FF6B00;color:#111318;font-size:13px;font-weight:700;text-decoration:none;border:1px solid #FF6B00;">
                  Escribir por WhatsApp ↗
                </a>
              </td>
              <td style="padding-bottom:8px;">
                <a href="${data.mailtoUrl}" style="display:inline-block;padding:12px 20px;background-color:#FFFFFF;color:#111318;font-size:13px;font-weight:600;text-decoration:none;border:1px solid #111318;">
                  Responder por correo ↗
                </a>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- Pie técnico -->
      <tr>
        <td style="padding:14px 28px;background-color:#F5F6F8;border-top:1px solid #E4E4E7;font-family:'Courier New',Courier,monospace;font-size:11px;color:#6B7280;">
          StackSF · Notificación automática desde <a href="${PUBLIC_ORIGIN}" style="color:#111318;text-decoration:none;">stacksf.vercel.app</a>
        </td>
      </tr>
    </table>
  </body>
</html>
`.trim();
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
  if (readString(body, "contactTrap").trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const values: ContactFormValues = {
    name: readString(body, "name"),
    email: readString(body, "email"),
    whatsapp: readString(body, "whatsapp"),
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
  const email = values.email.trim();
  const whatsapp = values.whatsapp.trim();
  const brief = values.projectBrief.trim();
  const whatsappDigits = normalizeWhatsappDigits(whatsapp) ?? "";
  const greeting = encodeURIComponent(
    `Hola ${name}, recibimos tu solicitud de diagnóstico para ${company} en StackSF. ¿En qué horario te queda bien conversar?`,
  );
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${greeting}`;
  const replySubject = encodeURIComponent(
    `Re: Diagnóstico técnico StackSF — ${company}`,
  );
  const mailtoUrl = `mailto:${encodeURIComponent(email)}?subject=${replySubject}`;
  const receivedAt = formatColombiaTimestamp(new Date());

  const subject = `[StackSF] Nueva solicitud de diagnóstico — ${company}`;
  const text = [
    `Nueva solicitud desde ${siteConfig.brandName} (${receivedAt})`,
    "",
    `Nombre: ${name}`,
    `Empresa: ${company}`,
    `Correo: ${email}`,
    `WhatsApp: ${whatsapp} (${whatsappUrl})`,
    "",
    "Qué necesita construir:",
    brief,
  ].join("\n");

  const html = buildLeadEmailHtml({
    name,
    company,
    email,
    whatsapp,
    whatsappUrl,
    mailtoUrl,
    brief,
    receivedAt,
  });

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text,
        html,
      }),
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

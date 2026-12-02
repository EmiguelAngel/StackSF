export interface ContactFormValues {
  name: string;
  contactChannel: string;
  company: string;
  projectBrief: string;
}

export type ContactFormField = keyof ContactFormValues;

export type ContactFormErrors = Partial<Record<ContactFormField, string>>;

export type ParsedContactChannel =
  | { readonly kind: "email"; readonly value: string }
  | { readonly kind: "whatsapp"; readonly value: string; readonly digits: string };

export const CONTACT_LIMITS = {
  nameMax: 120,
  companyMax: 120,
  contactChannelMax: 160,
  projectBriefMin: 20,
  projectBriefMax: 3000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_PATTERN = /^[+\d\s().-]+$/;

export function parseContactChannel(
  rawValue: string,
): ParsedContactChannel | null {
  const value = rawValue.trim();
  if (value.length === 0 || value.length > CONTACT_LIMITS.contactChannelMax) {
    return null;
  }

  if (EMAIL_PATTERN.test(value)) {
    return { kind: "email", value };
  }

  if (!PHONE_ALLOWED_PATTERN.test(value)) return null;
  const digits = value.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return null;

  return { kind: "whatsapp", value, digits };
}

export function isValidContactChannel(rawValue: string): boolean {
  return parseContactChannel(rawValue) !== null;
}

export function validateContactForm(
  values: ContactFormValues,
): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const company = values.company.trim();
  const brief = values.projectBrief.trim();

  if (name.length < 2) {
    errors.name = "Ingresa tu nombre completo.";
  } else if (name.length > CONTACT_LIMITS.nameMax) {
    errors.name = `Máximo ${CONTACT_LIMITS.nameMax} caracteres.`;
  }

  if (!isValidContactChannel(values.contactChannel)) {
    errors.contactChannel = "Ingresa un correo válido o un número de WhatsApp.";
  }

  if (company.length < 2) {
    errors.company = "Indica el nombre de tu empresa u organización.";
  } else if (company.length > CONTACT_LIMITS.companyMax) {
    errors.company = `Máximo ${CONTACT_LIMITS.companyMax} caracteres.`;
  }

  if (brief.length < CONTACT_LIMITS.projectBriefMin) {
    errors.projectBrief = `Cuéntanos un poco más sobre lo que necesitas construir (mínimo ${CONTACT_LIMITS.projectBriefMin} caracteres).`;
  } else if (brief.length > CONTACT_LIMITS.projectBriefMax) {
    errors.projectBrief = `Máximo ${CONTACT_LIMITS.projectBriefMax} caracteres.`;
  }

  return errors;
}

export function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

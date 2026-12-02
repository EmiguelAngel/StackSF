export interface ContactFormValues {
  name: string;
  email: string;
  whatsapp: string;
  company: string;
  projectBrief: string;
}

export type ContactFormField = keyof ContactFormValues;

export type ContactFormErrors = Partial<Record<ContactFormField, string>>;

export const CONTACT_LIMITS = {
  nameMax: 120,
  companyMax: 120,
  emailMax: 160,
  whatsappMax: 30,
  projectBriefMin: 20,
  projectBriefMax: 3000,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_PATTERN = /^[+\d\s().-]+$/;

export function isValidEmail(rawValue: string): boolean {
  const value = rawValue.trim();
  return (
    value.length > 0 &&
    value.length <= CONTACT_LIMITS.emailMax &&
    EMAIL_PATTERN.test(value)
  );
}

/**
 * Extrae los dígitos para `wa.me/<digits>`. Si el usuario escribe un celular
 * local de 10 dígitos sin indicativo (ej. 3001234567), antepone `57` (Colombia).
 */
export function normalizeWhatsappDigits(rawValue: string): string | null {
  const value = rawValue.trim();
  if (
    value.length === 0 ||
    value.length > CONTACT_LIMITS.whatsappMax ||
    !PHONE_ALLOWED_PATTERN.test(value)
  ) {
    return null;
  }

  const digits = value.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return null;

  if (!value.startsWith("+") && digits.length === 10 && digits.startsWith("3")) {
    return `57${digits}`;
  }

  return digits;
}

export function isValidWhatsapp(rawValue: string): boolean {
  return normalizeWhatsappDigits(rawValue) !== null;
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

  if (!isValidEmail(values.email)) {
    errors.email = "Ingresa un correo electrónico válido.";
  }

  if (!isValidWhatsapp(values.whatsapp)) {
    errors.whatsapp = "Ingresa un número de WhatsApp válido (8 a 15 dígitos).";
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

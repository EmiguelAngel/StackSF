export interface ContactFormValues {
  name: string;
  contactChannel: string;
  company: string;
  projectBrief: string;
}

export type ContactFormField = keyof ContactFormValues;

export type ContactFormErrors = Partial<Record<ContactFormField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_PATTERN = /^[+\d\s().-]+$/;

export function isValidContactChannel(rawValue: string): boolean {
  const value = rawValue.trim();
  if (value.length === 0) return false;
  if (EMAIL_PATTERN.test(value)) return true;

  if (!PHONE_ALLOWED_PATTERN.test(value)) return false;
  const digitCount = value.replace(/\D/g, "").length;
  return digitCount >= 8 && digitCount <= 15;
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Ingresa tu nombre completo.";
  }

  if (!isValidContactChannel(values.contactChannel)) {
    errors.contactChannel = "Ingresa un correo válido o un número de WhatsApp.";
  }

  if (values.company.trim().length < 2) {
    errors.company = "Indica el nombre de tu empresa u organización.";
  }

  if (values.projectBrief.trim().length < 20) {
    errors.projectBrief =
      "Cuéntanos un poco más sobre lo que necesitas construir (mínimo 20 caracteres).";
  }

  return errors;
}

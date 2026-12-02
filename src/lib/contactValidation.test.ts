import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  escapeHtml,
  isValidEmail,
  isValidWhatsapp,
  normalizeWhatsappDigits,
  validateContactForm,
  type ContactFormValues,
} from "./contactValidation.ts";

describe("contactValidation", () => {
  it("validates email addresses accurately", () => {
    assert.equal(isValidEmail("cto@empresa.com"), true);
    assert.equal(isValidEmail("correo-invalido"), false);
    assert.equal(isValidEmail(""), false);
  });

  it("normalizes Colombian 10-digit mobile numbers and preserves international codes", () => {
    assert.equal(normalizeWhatsappDigits("323 474 9624"), "573234749624");
    assert.equal(normalizeWhatsappDigits("+57 300 123 4567"), "573001234567");
    assert.equal(normalizeWhatsappDigits("+52 55 1234 5678"), "525512345678");
    assert.equal(isValidWhatsapp("12345"), false);
    assert.equal(isValidWhatsapp("abc+12345678"), false);
  });

  it("returns field errors when required values are missing or invalid", () => {
    const invalid: ContactFormValues = {
      name: "A",
      email: "no-valido",
      whatsapp: "123",
      company: "",
      projectBrief: "Necesito una app",
    };

    const errors = validateContactForm(invalid);
    assert.ok(errors.name);
    assert.ok(errors.email);
    assert.ok(errors.whatsapp);
    assert.ok(errors.company);
    assert.ok(errors.projectBrief);
  });

  it("rejects overly long project briefs", () => {
    const oversized: ContactFormValues = {
      name: "Camila Herrera",
      email: "camila@logistica.co",
      whatsapp: "+57 300 123 4567",
      company: "Logística Andina",
      projectBrief: "x".repeat(3001),
    };

    const errors = validateContactForm(oversized);
    assert.ok(errors.projectBrief);
  });

  it("returns no errors for a complete B2B inquiry with email and WhatsApp", () => {
    const valid: ContactFormValues = {
      name: "Camila Herrera",
      email: "camila@logistica.co",
      whatsapp: "300 123 4567",
      company: "Logística Andina",
      projectBrief:
        "Necesitamos reemplazar hojas de cálculo por un portal interno integrado con nuestro ERP.",
    };

    assert.deepEqual(validateContactForm(valid), {});
  });

  it("escapes HTML special characters safely", () => {
    assert.equal(
      escapeHtml('<script>alert("xss")</script> & \'test\''),
      "&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#39;test&#39;",
    );
  });
});

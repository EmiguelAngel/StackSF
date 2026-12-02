import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  isValidContactChannel,
  validateContactForm,
  type ContactFormValues,
} from "./contactValidation.ts";

describe("contactValidation", () => {
  it("accepts valid email addresses and WhatsApp numbers", () => {
    assert.equal(isValidContactChannel("cto@empresa.com"), true);
    assert.equal(isValidContactChannel("+57 300 123 4567"), true);
    assert.equal(isValidContactChannel("3001234567"), true);
  });

  it("rejects malformed emails or too-short phone numbers", () => {
    assert.equal(isValidContactChannel(""), false);
    assert.equal(isValidContactChannel("correo-invalido"), false);
    assert.equal(isValidContactChannel("12345"), false);
    assert.equal(isValidContactChannel("abc+12345678"), false);
  });

  it("returns field errors when required values are missing or too short", () => {
    const invalid: ContactFormValues = {
      name: "A",
      contactChannel: "no-valido",
      company: "",
      projectBrief: "Necesito una app",
    };

    const errors = validateContactForm(invalid);
    assert.ok(errors.name);
    assert.ok(errors.contactChannel);
    assert.ok(errors.company);
    assert.ok(errors.projectBrief);
  });

  it("returns no errors for a complete B2B inquiry", () => {
    const valid: ContactFormValues = {
      name: "Camila Herrera",
      contactChannel: "camila@logistica.co",
      company: "Logística Andina",
      projectBrief:
        "Necesitamos reemplazar hojas de cálculo por un portal interno integrado con nuestro ERP.",
    };

    assert.deepEqual(validateContactForm(valid), {});
  });
});

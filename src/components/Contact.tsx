"use client";

import { type ChangeEvent, type FormEvent, useState } from "react";
import { ArrowRight, Check, Mail } from "lucide-react";
import { FocusText } from "@/components/FocusText";
import { SpotlightCard } from "@/components/InteractiveSurface";
import { Reveal } from "@/components/Reveal";
import { contactContent, siteConfig } from "@/data/content";
import {
  type ContactFormErrors,
  type ContactFormField,
  type ContactFormValues,
  validateContactForm,
} from "@/lib/contactValidation";

type SubmissionState =
  | { readonly status: "idle" }
  | { readonly status: "submitting" }
  | { readonly status: "error"; readonly message: string }
  | {
      readonly status: "submitted";
      readonly submittedName: string;
      readonly email: string;
      readonly whatsapp: string;
    };

interface ContactApiErrorResponse {
  readonly error?: string;
  readonly fieldErrors?: ContactFormErrors;
}

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  whatsapp: "",
  company: "",
  projectBrief: "",
};

export function Contact() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({
    status: "idle",
  });

  const handleChange =
    (field: ContactFormField) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const nextValue = event.target.value;
      setValues((prev) => ({ ...prev, [field]: nextValue }));
      if (errors[field]) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[field];
          return next;
        });
      }
      if (submission.status === "error") {
        setSubmission({ status: "idle" });
      }
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmission({ status: "submitting" });

    const submittedName = values.name.trim();
    const email = values.email.trim();
    const whatsapp = values.whatsapp.trim();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: submittedName,
          email,
          whatsapp,
          company: values.company.trim(),
          projectBrief: values.projectBrief.trim(),
          contactTrap: trap,
        }),
      });

      if (!response.ok) {
        const data = (await response
          .json()
          .catch(() => ({}))) as ContactApiErrorResponse;
        if (data.fieldErrors) {
          setErrors(data.fieldErrors);
        }
        setSubmission({
          status: "error",
          message:
            data.error ||
            `No pudimos procesar tu solicitud. Escríbenos a ${siteConfig.email}.`,
        });
        return;
      }

      setSubmission({
        status: "submitted",
        submittedName,
        email,
        whatsapp,
      });
      setValues(INITIAL_VALUES);
      setTrap("");
    } catch {
      setSubmission({
        status: "error",
        message: `Error de red al enviar la solicitud. Escríbenos directamente a ${siteConfig.email}.`,
      });
    }
  };

  const isSubmitting = submission.status === "submitting";

  return (
    <section
      id="contacto"
      aria-labelledby="contact-heading"
      className="scroll-mt-18 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-copper-text uppercase">
              {contactContent.eyebrow}
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl sm:leading-[1.12]"
            >
              <FocusText text={contactContent.title} />
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {contactContent.description}
            </p>

            <ul className="mt-8 space-y-3.5 border-t border-line pt-8">
              {contactContent.expectations.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-ink"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-acid-text"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(17,19,24,0.04)]">
              <p className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-ink-subtle uppercase">
                Correo directo
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors duration-150 hover:text-copper-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <Mail className="h-4 w-4 text-teal-text" aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
              <p className="mt-2 text-xs text-ink-muted">
                {siteConfig.responseSla}
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={90} className="lg:col-span-7">
            <SpotlightCard>
              <div className="border border-line bg-surface p-6 shadow-[0_1px_3px_rgba(17,19,24,0.05)] sm:p-10">
                {submission.status === "submitted" ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="animate-hero-enter border border-line bg-canvas p-6 sm:p-8"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center bg-copper text-ink">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-ink">
                      {contactContent.form.successTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      Gracias,{" "}
                      <span className="font-medium text-ink">
                        {submission.submittedName}
                      </span>
                      . {contactContent.form.successMessage}
                    </p>
                    <dl className="mt-4 space-y-1 border-t border-line pt-4 font-mono text-xs text-teal-text">
                      <div>
                        <dt className="inline text-ink-subtle">Correo: </dt>
                        <dd className="inline font-medium">
                          {submission.email}
                        </dd>
                      </div>
                      <div>
                        <dt className="inline text-ink-subtle">WhatsApp: </dt>
                        <dd className="inline font-medium">
                          {submission.whatsapp}
                        </dd>
                      </div>
                    </dl>
                    <button
                      type="button"
                      onClick={() => setSubmission({ status: "idle" })}
                      className="mt-6 inline-flex h-10 items-center justify-center rounded-sm border border-line-strong bg-surface px-4 text-sm font-medium text-ink transition-colors duration-150 hover:border-ink active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                    >
                      {contactContent.form.resetLabel}
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    suppressHydrationWarning
                    className="space-y-5"
                  >
                    {/* Campo honeypot oculto con nombre no estándar para evitar falsos positivos de autofill */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden"
                    >
                      <label htmlFor="contact-trap-field">No completar</label>
                      <input
                        id="contact-trap-field"
                        name="contact_trap_x9"
                        type="text"
                        tabIndex={-1}
                        autoComplete="new-password"
                        suppressHydrationWarning
                        value={trap}
                        onChange={(event) => setTrap(event.target.value)}
                      />
                    </div>

                    {submission.status === "error" && (
                      <div
                        role="alert"
                        className="border border-copper bg-copper/10 px-4 py-3 text-sm text-ink"
                      >
                        {submission.message}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-ink-muted uppercase"
                        >
                          {contactContent.form.nameLabel}
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          required
                          suppressHydrationWarning
                          value={values.name}
                          onChange={handleChange("name")}
                          disabled={isSubmitting}
                          placeholder={contactContent.form.namePlaceholder}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? "contact-name-error" : undefined
                          }
                          className={`mt-2 block h-11 w-full rounded-sm border bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-subtle transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-1 focus-visible:ring-offset-surface disabled:opacity-60 ${
                            errors.name
                              ? "border-copper"
                              : "border-line hover:border-line-strong"
                          }`}
                        />
                        {errors.name && (
                          <p
                            id="contact-name-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-copper-text"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-ink-muted uppercase"
                        >
                          {contactContent.form.companyLabel}
                        </label>
                        <input
                          id="contact-company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          required
                          suppressHydrationWarning
                          value={values.company}
                          onChange={handleChange("company")}
                          disabled={isSubmitting}
                          placeholder={contactContent.form.companyPlaceholder}
                          aria-invalid={Boolean(errors.company)}
                          aria-describedby={
                            errors.company ? "contact-company-error" : undefined
                          }
                          className={`mt-2 block h-11 w-full rounded-sm border bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-subtle transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-1 focus-visible:ring-offset-surface disabled:opacity-60 ${
                            errors.company
                              ? "border-copper"
                              : "border-line hover:border-line-strong"
                          }`}
                        />
                        {errors.company && (
                          <p
                            id="contact-company-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-copper-text"
                          >
                            {errors.company}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-ink-muted uppercase"
                        >
                          {contactContent.form.emailLabel}
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          suppressHydrationWarning
                          value={values.email}
                          onChange={handleChange("email")}
                          disabled={isSubmitting}
                          placeholder={contactContent.form.emailPlaceholder}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "contact-email-error" : undefined
                          }
                          className={`mt-2 block h-11 w-full rounded-sm border bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-subtle transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-1 focus-visible:ring-offset-surface disabled:opacity-60 ${
                            errors.email
                              ? "border-copper"
                              : "border-line hover:border-line-strong"
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="contact-email-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-copper-text"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-whatsapp"
                          className="block font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-ink-muted uppercase"
                        >
                          {contactContent.form.whatsappLabel}
                        </label>
                        <input
                          id="contact-whatsapp"
                          name="whatsapp"
                          type="tel"
                          autoComplete="tel"
                          required
                          suppressHydrationWarning
                          value={values.whatsapp}
                          onChange={handleChange("whatsapp")}
                          disabled={isSubmitting}
                          placeholder={contactContent.form.whatsappPlaceholder}
                          aria-invalid={Boolean(errors.whatsapp)}
                          aria-describedby={
                            errors.whatsapp
                              ? "contact-whatsapp-error"
                              : undefined
                          }
                          className={`mt-2 block h-11 w-full rounded-sm border bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-subtle transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-1 focus-visible:ring-offset-surface disabled:opacity-60 ${
                            errors.whatsapp
                              ? "border-copper"
                              : "border-line hover:border-line-strong"
                          }`}
                        />
                        {errors.whatsapp && (
                          <p
                            id="contact-whatsapp-error"
                            role="alert"
                            className="mt-1.5 text-xs font-medium text-copper-text"
                          >
                            {errors.whatsapp}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-brief"
                        className="block font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-ink-muted uppercase"
                      >
                        {contactContent.form.briefLabel}
                      </label>
                      <textarea
                        id="contact-brief"
                        name="projectBrief"
                        rows={4}
                        required
                        suppressHydrationWarning
                        value={values.projectBrief}
                        onChange={handleChange("projectBrief")}
                        disabled={isSubmitting}
                        placeholder={contactContent.form.briefPlaceholder}
                        aria-invalid={Boolean(errors.projectBrief)}
                        aria-describedby={
                          errors.projectBrief ? "contact-brief-error" : undefined
                        }
                        className={`mt-2 block w-full resize-y rounded-sm border bg-canvas p-3.5 text-sm leading-relaxed text-ink placeholder:text-ink-subtle transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-1 focus-visible:ring-offset-surface disabled:opacity-60 ${
                          errors.projectBrief
                            ? "border-copper"
                            : "border-line hover:border-line-strong"
                        }`}
                      />
                      {errors.projectBrief && (
                        <p
                          id="contact-brief-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-copper-text"
                        >
                          {errors.projectBrief}
                        </p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-sm bg-copper px-6 text-sm font-semibold text-ink shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)] transition-[background-color,transform] duration-150 ease-out hover:bg-copper-hover active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-65 motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface sm:w-auto"
                      >
                        <span>
                          {isSubmitting
                            ? contactContent.form.submittingLabel
                            : contactContent.form.submitLabel}
                        </span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-1 motion-reduce:transform-none"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

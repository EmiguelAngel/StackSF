import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CookieSettingsButton } from "@/components/CookieBanner";
import { cookieContent, siteConfig } from "@/data/content";

export const metadata: Metadata = {
  title: `${cookieContent.policyPage.title} — ${siteConfig.brandName}`,
  description: cookieContent.policyPage.intro,
};

export default function CookiesPage() {
  const { policyPage } = cookieContent;
  const currentYear = new Date().getFullYear();

  return (
    <div className="bg-engineering-grid flex min-h-screen flex-col bg-canvas text-ink">
      <header className="sticky top-0 z-40 border-b border-line bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-4xl items-center justify-between px-6 lg:px-8">
          <Link
            href="/"
            aria-label={`${siteConfig.brandName} — Inicio`}
            className="inline-flex items-center transition-opacity duration-150 hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <Image
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              width={siteConfig.logo.width}
              height={siteConfig.logo.height}
              priority
              className="h-9 w-auto object-contain"
            />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors duration-150 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{policyPage.backLabel}</span>
          </Link>
        </div>
      </header>

      <main
        id="contenido-principal"
        className="mx-auto w-full max-w-4xl flex-1 px-6 py-14 sm:py-20 lg:px-8"
      >
        <article className="border border-line bg-surface shadow-[0_1px_3px_rgba(17,19,24,0.05)]">
          <div aria-hidden="true" className="grid h-1 w-full grid-cols-3">
            <span className="bg-acid" />
            <span className="bg-copper" />
            <span className="bg-teal" />
          </div>

          <div className="p-6 sm:p-10">
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-copper-text uppercase">
              {policyPage.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl">
              {policyPage.title}
            </h1>
            <p className="mt-2 font-mono text-xs text-ink-subtle">
              {policyPage.updatedAt}
            </p>
            <p className="mt-6 text-sm leading-relaxed text-ink-muted sm:text-base">
              {policyPage.intro}
            </p>

            <section className="mt-10 border-t border-line pt-8">
              <h2 className="font-display text-xl font-semibold tracking-tight text-ink">
                {policyPage.whatAreTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {policyPage.whatAreBody}
              </p>
            </section>

            <section className="mt-10 border-t border-line pt-8">
              <h2 className="font-display text-xl font-semibold tracking-tight text-ink">
                {policyPage.inventoryTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {policyPage.inventoryNote}
              </p>

              <div className="mt-5 overflow-x-auto border border-line">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="border-b border-line bg-canvas font-mono text-[0.6875rem] tracking-[0.1em] text-ink-subtle uppercase">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Cookie
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Tipo
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Finalidad
                      </th>
                      <th scope="col" className="px-4 py-3 font-medium">
                        Duración
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {policyPage.inventory.map((item) => (
                      <tr key={item.name} className="align-top">
                        <td className="px-4 py-3.5 font-mono text-xs font-medium text-ink">
                          <span className="block">{item.name}</span>
                          <span className="mt-0.5 block font-sans text-xs font-normal text-ink-subtle">
                            {item.provider}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-xs font-medium text-teal-text">
                          {item.category}
                        </td>
                        <td className="px-4 py-3.5 text-sm leading-relaxed text-ink-muted">
                          {item.purpose}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs whitespace-nowrap text-ink-muted">
                          {item.duration}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-10 border-t border-line pt-8">
              <h2 className="font-display text-xl font-semibold tracking-tight text-ink">
                {policyPage.manageTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {policyPage.manageBody}
              </p>
              <div className="mt-5">
                <CookieSettingsButton className="inline-flex h-10 cursor-pointer items-center justify-center rounded-sm bg-copper px-5 text-sm font-semibold text-ink shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)] transition-[background-color,transform] duration-150 ease-out hover:bg-copper-hover active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface" />
              </div>
            </section>

            <section className="mt-10 border-t border-line pt-8">
              <h2 className="font-display text-xl font-semibold tracking-tight text-ink">
                {policyPage.contactTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {policyPage.contactBody}{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-copper-text hover:decoration-copper-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            </section>
          </div>
        </article>
      </main>

      <footer className="border-t border-line bg-surface/70">
        <div className="mx-auto flex max-w-4xl flex-col gap-2 px-6 py-6 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>
            © {currentYear} {siteConfig.brandName}. Todos los derechos
            reservados.
          </p>
          <p className="font-mono">Software a la medida · Ingeniería B2B</p>
        </div>
      </footer>
    </div>
  );
}

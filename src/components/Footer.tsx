import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CookieSettingsButton } from "@/components/CookieBanner";
import {
  caseStudiesContent,
  cookieContent,
  footerContent,
  siteConfig,
} from "@/data/content";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface/70">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <a
              href="#"
              aria-label={`${siteConfig.brandName} — Volver al inicio`}
              className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              <Image
                src={siteConfig.logo.src}
                alt={siteConfig.logo.alt}
                width={siteConfig.logo.width}
                height={siteConfig.logo.height}
                className="h-9 w-auto object-contain"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              {footerContent.statement}
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-ink-subtle uppercase">
              {footerContent.linksTitle}
            </p>
            <ul className="mt-4 space-y-2.5">
              {footerContent.links.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-ink-muted transition-colors duration-150 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-ink-subtle uppercase">
              {footerContent.projectsTitle}
            </p>
            <ul className="mt-4 space-y-2.5">
              {caseStudiesContent.items.map((study) => (
                <li key={study.id}>
                  <a
                    href={study.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors duration-150 hover:text-teal-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                  >
                    <span>{study.clientName}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-ink-subtle transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-text motion-reduce:transform-none"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-ink-subtle uppercase">
              {footerContent.contactTitle}
            </p>
            <div className="mt-4 space-y-2 text-sm">
              <p>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-ink transition-colors duration-150 hover:text-copper-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  {siteConfig.email}
                </a>
              </p>
              <p className="text-ink-muted">{siteConfig.location}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteConfig.brandName}. Todos los derechos
            reservados.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/cookies"
              className="transition-colors duration-150 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
            >
              {cookieContent.policyLabel}
            </Link>
            <CookieSettingsButton className="cursor-pointer transition-colors duration-150 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface" />
            <span className="font-mono text-ink-subtle">
              Software a la medida · Ingeniería B2B
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

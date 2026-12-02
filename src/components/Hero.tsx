import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FocusText } from "@/components/FocusText";
import { TiltPanel } from "@/components/InteractiveSurface";
import { heroContent } from "@/data/content";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-line"
    >
      {/* Iluminación ambiental sutil inspirada en el brand board claro */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(540px_circle_at_6%_0%,rgba(57,255,20,0.08),transparent_62%),radial-gradient(540px_circle_at_94%_12%,rgba(255,107,0,0.09),transparent_62%),radial-gradient(620px_circle_at_85%_100%,rgba(0,245,255,0.11),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-16 sm:pt-24 sm:pb-24 lg:px-8 lg:pt-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7 xl:col-span-8">
            <p className="animate-hero-enter inline-flex items-center gap-2.5 border border-line bg-surface px-3 py-1 font-mono text-xs font-medium tracking-[0.12em] text-ink-muted uppercase">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 bg-copper"
              />
              {heroContent.eyebrow}
            </p>

            <h1
              id="hero-heading"
              className="mt-6 font-display text-4xl font-semibold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
            >
              <FocusText
                immediate
                text={heroContent.headlineLeading}
                accentText={heroContent.headlineAccent}
                baseDelayMs={60}
                stepMs={52}
              />
            </h1>

            <p
              style={{ animationDelay: "360ms" }}
              className="animate-hero-enter mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg sm:leading-relaxed"
            >
              {heroContent.subheadline}
            </p>

            <div
              style={{ animationDelay: "440ms" }}
              className="animate-hero-enter mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <a
                href={heroContent.primaryCta.href}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-copper px-6 text-sm font-semibold text-ink shadow-[inset_0_1px_0_0_rgba(255,255,255,0.3)] transition-[background-color,transform] duration-150 ease-out hover:bg-copper-hover active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <span>{heroContent.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 ease-out group-hover:translate-x-1 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </a>

              <a
                href={heroContent.secondaryCta.href}
                className="inline-flex h-12 items-center justify-center rounded-sm border border-line-strong bg-surface px-6 text-sm font-medium text-ink shadow-[0_1px_2px_rgba(17,19,24,0.04)] transition-[border-color,background-color,transform] duration-150 ease-out hover:border-ink hover:bg-surface-elevated active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                {heroContent.secondaryCta.label}
              </a>
            </div>
          </div>

          <div
            style={{ animationDelay: "340ms" }}
            className="animate-hero-enter lg:col-span-5 xl:col-span-4"
          >
            <TiltPanel>
              <aside
                aria-label="Proyectos desplegados en producción"
                className="relative border border-line bg-surface shadow-[0_2px_10px_rgba(17,19,24,0.05)]"
              >
                <div aria-hidden="true" className="grid h-1 w-full grid-cols-3">
                  <span className="bg-acid" />
                  <span className="bg-copper" />
                  <span className="bg-teal" />
                </div>
                <div className="flex items-center justify-between border-b border-line bg-surface-elevated/60 px-5 py-3.5">
                  <span className="inline-flex items-center gap-2 font-mono text-[0.6875rem] font-medium tracking-[0.14em] text-ink uppercase">
                    <span
                      aria-hidden="true"
                      className="animate-live-pulse inline-block h-2 w-2 border border-ink/15 bg-acid"
                    />
                    {heroContent.deploymentsCard.label}
                  </span>
                  <span className="font-mono text-[0.6875rem] font-semibold tabular-nums text-acid-text">
                    02 LIVE
                  </span>
                </div>

                <div className="p-5">
                  <p className="font-display text-base font-semibold tracking-tight text-ink">
                    {heroContent.deploymentsCard.title}
                  </p>

                  <ul className="mt-4 divide-y divide-line border-y border-line">
                    {heroContent.deploymentsCard.items.map((item) => (
                      <li key={item.domain}>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative flex items-start justify-between gap-3 py-3.5 pl-3 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute inset-y-2.5 left-0 w-0.5 origin-top scale-y-0 bg-copper transition-transform duration-200 ease-out group-hover:scale-y-100 motion-reduce:transition-none"
                          />
                          <div>
                            <p className="font-display text-sm font-semibold text-ink transition-colors duration-150 group-hover:text-copper-text">
                              {item.name}
                            </p>
                            <p className="mt-0.5 text-xs text-ink-muted">
                              {item.category}
                            </p>
                            <p className="mt-1.5 font-mono text-[0.6875rem] font-medium text-teal-text">
                              {item.domain}
                            </p>
                          </div>
                          <ArrowUpRight
                            className="mt-0.5 h-4 w-4 shrink-0 text-ink-subtle transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-copper-text motion-reduce:transform-none"
                            aria-hidden="true"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 font-mono text-[0.6875rem] leading-relaxed text-ink-subtle">
                    {heroContent.deploymentsCard.stackSummary}
                  </p>
                </div>
              </aside>
            </TiltPanel>
          </div>
        </div>

        <dl
          style={{ animationDelay: "500ms" }}
          className="animate-hero-enter mt-16 grid grid-cols-1 border-t border-line pt-8 sm:mt-20 md:grid-cols-3 md:divide-x md:divide-line md:pt-0"
        >
          {heroContent.proofPoints.map((point, idx) => (
            <div
              key={point.value}
              className={`py-4 md:py-8 ${
                idx === 0
                  ? "md:pr-8"
                  : idx === 1
                    ? "border-t border-line md:border-t-0 md:px-8"
                    : "border-t border-line md:border-t-0 md:pl-8"
              }`}
            >
              <dt className="overflow-hidden font-display text-lg font-semibold tracking-tight tabular-nums text-ink">
                <span
                  style={{ animationDelay: `${520 + idx * 80}ms` }}
                  className="animate-mask-rise inline-block"
                >
                  {point.value}
                </span>
              </dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                {point.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

import { ArrowUpRight } from "lucide-react";
import { FocusText } from "@/components/FocusText";
import { SpotlightCard } from "@/components/InteractiveSurface";
import { Reveal } from "@/components/Reveal";
import { caseStudiesContent } from "@/data/content";

export function CaseStudies() {
  return (
    <section
      id="casos-de-exito"
      aria-labelledby="case-studies-heading"
      className="scroll-mt-18 border-b border-line py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium tracking-[0.14em] text-copper-text uppercase">
                {caseStudiesContent.eyebrow}
              </p>
              <h2
                id="case-studies-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl sm:leading-[1.12]"
              >
                <FocusText text={caseStudiesContent.title} />
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base lg:col-span-5">
              {caseStudiesContent.description}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 space-y-8">
          {caseStudiesContent.items.map((study, idx) => (
            <Reveal key={study.id} delayMs={idx * 90}>
              <SpotlightCard>
                <article className="group relative border border-line bg-surface shadow-[0_1px_2px_rgba(17,19,24,0.04)] transition-colors duration-200 hover:border-line-strong">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-acid via-copper to-teal transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />

                  <div className="flex flex-col gap-3 border-b border-line bg-surface-elevated/60 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-xs font-semibold tabular-nums text-copper-text">
                        {study.index}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-3.5 w-px bg-line-strong"
                      />
                      <p className="font-display text-sm font-semibold tracking-tight text-ink">
                        {study.clientName}
                      </p>
                      <span
                        aria-hidden="true"
                        className="hidden h-3.5 w-px bg-line-strong sm:inline-block"
                      />
                      <p className="font-mono text-[0.6875rem] tracking-wide text-ink-muted uppercase">
                        {study.clientSector}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <span className="font-mono text-xs font-semibold text-copper-text">
                        {study.keyMetric}
                      </span>
                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1.5 rounded-sm border border-teal-deep/70 bg-surface px-3 py-1 font-mono text-xs font-medium text-teal-text transition-[border-color,background-color,color,transform] duration-150 hover:border-ink hover:bg-canvas hover:text-ink active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                      >
                        <span>{study.domain}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 motion-reduce:transform-none"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>

                  <div className="px-6 pt-7 pb-6 sm:px-8">
                    <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                      {study.title}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 divide-y divide-line border-t border-line lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                    <div className="p-6 sm:p-8">
                      <p className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-ink-subtle uppercase">
                        Problema
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        {study.problem}
                      </p>
                    </div>

                    <div className="p-6 sm:p-8">
                      <p className="font-mono text-[0.6875rem] font-semibold tracking-[0.12em] text-teal-text uppercase">
                        Solución técnica
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink">
                        {study.solution}
                      </p>
                    </div>

                    <div className="bg-canvas p-6 sm:p-8">
                      <p className="font-mono text-[0.6875rem] font-semibold tracking-[0.12em] text-copper-text uppercase">
                        Impacto / Resultado
                      </p>
                      <p className="mt-3 text-sm font-medium leading-relaxed text-ink">
                        {study.impact}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-line px-6 py-4 sm:px-8">
                    <span className="mr-2 font-mono text-[0.6875rem] tracking-[0.12em] text-ink-subtle uppercase">
                      Stack:
                    </span>
                    {study.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-line bg-canvas px-2.5 py-0.5 font-mono text-xs text-ink-muted transition-colors duration-150 hover:border-teal-deep hover:text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

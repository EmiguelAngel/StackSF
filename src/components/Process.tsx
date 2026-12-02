import { FocusText } from "@/components/FocusText";
import { SpotlightCard } from "@/components/InteractiveSurface";
import { Reveal } from "@/components/Reveal";
import { processContent } from "@/data/content";

export function Process() {
  return (
    <section
      id="proceso"
      aria-labelledby="process-heading"
      className="scroll-mt-18 border-b border-line bg-surface/65 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium tracking-[0.14em] text-copper-text uppercase">
                {processContent.eyebrow}
              </p>
              <h2
                id="process-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl sm:leading-[1.12]"
              >
                <FocusText text={processContent.title} />
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base lg:col-span-5">
              {processContent.description}
            </p>
          </div>
        </Reveal>

        <ol className="mt-14 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {processContent.steps.map((step, idx) => (
            <li key={step.number} className="bg-surface">
              <Reveal delayMs={idx * 85} className="h-full">
                <SpotlightCard className="h-full">
                  <div className="group relative flex h-full flex-col justify-between bg-surface p-7 transition-colors duration-200 hover:bg-canvas sm:p-8">
                    <span
                      aria-hidden="true"
                      style={{ transitionDelay: `${140 + idx * 120}ms` }}
                      className="draw-line pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-copper/80"
                    />

                    <div>
                      <span className="inline-block font-display text-3xl font-semibold tabular-nums text-copper-text transition-transform duration-200 ease-out group-hover:-translate-y-0.5 motion-reduce:transform-none">
                        {step.number}
                      </span>
                      <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        {step.description}
                      </p>
                    </div>

                    <p className="mt-8 border-t border-line pt-4 font-mono text-xs font-medium leading-relaxed text-teal-text">
                      {step.output}
                    </p>
                  </div>
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

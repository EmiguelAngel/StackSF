import { FocusText } from "@/components/FocusText";
import { SpotlightCard } from "@/components/InteractiveSurface";
import { Reveal } from "@/components/Reveal";
import { servicesContent } from "@/data/content";

export function Services() {
  return (
    <section
      id="servicios"
      aria-labelledby="services-heading"
      className="scroll-mt-18 border-b border-line bg-surface/65 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium tracking-[0.14em] text-copper-text uppercase">
                {servicesContent.eyebrow}
              </p>
              <h2
                id="services-heading"
                className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:text-4xl sm:leading-[1.12]"
              >
                <FocusText text={servicesContent.title} />
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base lg:col-span-5">
              {servicesContent.description}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2">
          {servicesContent.items.map((service, idx) => (
            <Reveal
              key={service.id}
              delayMs={idx * 75}
              className="h-full bg-surface"
            >
              <SpotlightCard className="h-full">
                <article className="group relative flex h-full flex-col justify-between bg-surface p-8 transition-colors duration-200 hover:bg-canvas sm:p-10">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-copper transition-transform duration-250 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                  />

                  <div>
                    <span className="font-mono text-xs font-semibold tabular-nums text-teal-text transition-colors duration-200 group-hover:text-copper-text">
                      {service.index}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-line pt-6">
                    <p className="font-mono text-[0.6875rem] font-medium tracking-[0.12em] text-ink-subtle uppercase">
                      Entregables clave
                    </p>
                    <ul className="mt-3.5 space-y-2.5">
                      {service.deliverables.map((deliverable) => (
                        <li
                          key={deliverable}
                          className="flex items-start gap-2.5 text-sm text-ink"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-copper"
                          />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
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

import { capabilitiesTicker } from "@/data/content";

export function TechTicker() {
  return (
    <div
      aria-label="Tecnologías y capacidades técnicas"
      className="group overflow-hidden border-b border-line bg-surface py-3.5"
    >
      <div className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
        {[0, 1].map((loopIndex) => (
          <ul
            key={loopIndex}
            aria-hidden={loopIndex === 1}
            className="flex shrink-0 items-center gap-8 pr-8"
          >
            {capabilitiesTicker.map((item, idx) => (
              <li
                key={`${loopIndex}-${item}`}
                className="flex items-center gap-8 font-mono text-xs font-medium tracking-[0.12em] text-ink-muted uppercase"
              >
                <span className="transition-colors duration-150 hover:text-ink">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-block h-1.5 w-1.5 ${
                    idx % 3 === 0
                      ? "bg-acid border border-ink/15"
                      : idx % 3 === 1
                        ? "bg-copper"
                        : "bg-teal-deep"
                  }`}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

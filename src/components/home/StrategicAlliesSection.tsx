import Image from "next/image";

import type { HomeCopy } from "@/i18n/home";

interface StrategicAlliesSectionProps {
  copy: HomeCopy["strategicAllies"];
}

const ALLIES = [
  { href: "https://suitable.mx", src: "/marketing/ally-suitable.svg", altKey: "suitableAlt" as const },
  { href: "https://angula.com", src: "/marketing/ally-angula.svg", altKey: "angulaAlt" as const },
] as const;

/**
 * Logos de aliados (SVG en `/public/marketing/`) — contenedor oscuro si el arte lleva fondo oscuro.
 */
export function StrategicAlliesSection({ copy }: StrategicAlliesSectionProps) {
  return (
    <section
      id="aliados-estrategicos"
      className="border-b border-brand-border bg-brand-bg py-16 sm:py-20"
      aria-labelledby="strategic-allies-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="strategic-allies-heading"
            className="font-heading text-lg font-semibold uppercase tracking-[0.12em] text-brand-muted sm:text-xl"
          >
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">{copy.subtitle}</p>
        </div>

        <ul className="mt-12 flex flex-wrap items-center justify-center gap-8 sm:gap-12 lg:gap-16">
          {ALLIES.map((ally) => (
            <li key={ally.src}>
              <a
                href={ally.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-32 w-44 items-center justify-center rounded-sm border border-white/10 bg-neutral-950 px-6 py-5 shadow-[0_8px_28px_-12px_rgba(0,0,0,0.45)] transition hover:border-brand-accent/35 hover:shadow-[0_12px_36px_-14px_rgba(26,30,97,0.35)] sm:h-36 sm:w-52 sm:px-8"
              >
                <Image
                  src={ally.src}
                  alt={copy[ally.altKey]}
                  width={320}
                  height={120}
                  unoptimized
                  className="max-h-[4.5rem] w-auto max-w-full object-contain opacity-95 transition group-hover:opacity-100 sm:max-h-[5.25rem]"
                  sizes="(max-width: 640px) 160px, 200px"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

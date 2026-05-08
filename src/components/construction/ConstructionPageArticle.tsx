import Link from "next/link";
import type { ReactNode } from "react";

import type { SiteContact } from "@/constants/site-contact";
import { localeQuery } from "@/i18n/home";
import type { ConstructionCopy } from "@/i18n/construction-page";
import type { Locale } from "@/i18n/types";
const PORTFOLIO_GRADIENTS = [
  "from-brand-accent-strong via-brand-accent to-brand-accent-strong",
  "from-slate-400 via-slate-500 to-slate-600",
  "from-stone-400 via-stone-500 to-stone-600",
  "from-neutral-400 via-neutral-500 to-neutral-600",
  "from-brand-accent-strong via-[#3d4a6b] to-brand-accent-strong",
] as const;

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-brand-accent">
      <span className="h-px w-6 bg-brand-accent" aria-hidden />
      {children}
    </p>
  );
}

export function ConstructionPageArticle({
  copy,
  contact,
  locale,
}: {
  copy: ConstructionCopy;
  contact: SiteContact;
  locale: Locale;
}) {
  const q = localeQuery(locale);
  const contactHref = `/contacto${q}`;
  const propiedadesHref = `/propiedades${q}`;
  const portfolioHref = `/construccion${q}#portafolio`;

  return (
    <article className="border-b border-brand-border bg-brand-bg">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-brand-border bg-brand-accent-strong text-brand-white">
        <div
          className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-brand-accent/15 blur-2xl"
          aria-hidden
        />
        <div className="mx-auto grid max-w-6xl lg:grid-cols-2">
          <div className="relative z-[1] flex flex-col justify-end px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
            <SectionLabel>{copy.hero.eyebrow}</SectionLabel>
            <h1 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.25rem]">
              {copy.hero.titleLines.map((line, i) => (
                <span key={line} className="block">
                  {i === copy.hero.emphasisLineIndex ? (
                    <em className="text-brand-accent not-italic">{line}</em>
                  ) : (
                    line
                  )}
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/70 sm:text-[15px]">{copy.hero.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={contactHref}
                className="inline-flex items-center justify-center rounded-full bg-brand-accent px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-accent-strong shadow-sm transition hover:bg-brand-accent-hover"
              >
                {copy.hero.primaryCta}
              </Link>
              <Link
                href={portfolioHref}
                scroll={false}
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white/85 transition hover:border-white/50 hover:text-white"
              >
                {copy.hero.secondaryCta}
              </Link>
            </div>
          </div>
          <div className="relative hidden min-h-[280px] bg-brand-surface lg:block">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-border via-brand-muted/40 to-brand-accent-strong/90" />
            <div className="absolute bottom-8 left-0 bg-brand-accent px-6 py-4 text-brand-accent-strong shadow-lg">
              <p className="font-heading text-3xl font-bold leading-none">{copy.hero.badgeValue}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em]">{copy.hero.badgeLabel}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Puente de marca */}
      <div className="border-b border-brand-border bg-brand-bg px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em]">
          <Link
            href={propiedadesHref}
            className="inline-flex items-center gap-2 rounded-full bg-brand-surface px-5 py-2 text-brand-text ring-1 ring-brand-border/70 transition hover:bg-brand-accent-strong hover:text-brand-white hover:ring-transparent"
          >
            {copy.brandBridge.realEstateLabel}
          </Link>
          <span className="text-brand-subtle" aria-hidden>
            ·
          </span>
          <Link
            href={`/construccion${q}#servicios`}
            scroll={false}
            className="inline-flex items-center gap-2 rounded-full bg-brand-accent-strong px-5 py-2 text-brand-white ring-1 ring-brand-accent-strong transition hover:bg-brand-accent hover:text-brand-accent-strong"
          >
            {copy.brandBridge.constructionLabel}
          </Link>
          <span className="ml-auto hidden text-[11px] font-medium normal-case tracking-normal text-brand-muted md:inline">
            {copy.brandBridge.caption}
          </span>
        </div>
      </div>

      {/* Servicios */}
      <section id="servicios" className="scroll-mt-28 border-b border-brand-border bg-brand-surface/60 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <SectionLabel>{copy.services.sectionLabel}</SectionLabel>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-brand-text sm:text-4xl">
                {copy.services.title}
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-brand-muted lg:text-[15px]">{copy.services.intro}</p>
          </div>
          <div className="grid gap-px bg-brand-border ring-1 ring-brand-border sm:grid-cols-2 xl:grid-cols-3">
            {copy.services.items.map((item, index) => (
              <div
                key={item.id}
                id={item.id}
                className="group scroll-mt-28 bg-brand-bg p-8 transition-colors hover:bg-brand-accent-strong lg:p-10"
              >
                <p className="float-right font-heading text-5xl leading-none text-brand-border transition-colors group-hover:text-white/10">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="clear-none pt-1 font-heading text-lg font-semibold text-brand-text transition-colors group-hover:text-brand-white">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-brand-muted transition-colors group-hover:text-white/65">
                  {item.body}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-brand-border bg-brand-surface px-2.5 py-1 text-[10px] font-medium text-brand-muted transition-colors group-hover:border-brand-accent/40 group-hover:bg-brand-accent/15 group-hover:text-brand-accent"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proceso */}
      <section className="relative overflow-hidden border-b border-brand-border bg-brand-accent-strong px-4 py-16 text-brand-white sm:px-6 sm:py-20 lg:px-8">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-brand-accent/10 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-6xl">
          <div className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <SectionLabel>{copy.process.sectionLabel}</SectionLabel>
              <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">{copy.process.title}</h2>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-white/60 lg:text-[15px]">{copy.process.intro}</p>
          </div>
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {copy.process.steps.map((step, i) => (
              <li key={step.title} className="text-center lg:text-left">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-brand-accent/50 bg-brand-accent-strong lg:mx-0">
                  <span className="font-heading text-base text-brand-accent">{i + 1}</span>
                </div>
                <p className="text-[13px] font-semibold leading-snug text-white">{step.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-white/45">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Portafolio */}
      <section id="portafolio" className="scroll-mt-28 border-b border-brand-border bg-brand-surface/50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <SectionLabel>{copy.portfolio.sectionLabel}</SectionLabel>
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-brand-text sm:text-4xl">{copy.portfolio.title}</h2>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-brand-muted lg:text-[15px]">{copy.portfolio.intro}</p>
          </div>
          <div className="grid gap-4 lg:grid-cols-12">
            {copy.portfolio.items.map((item, i) => {
              const span =
                i === 0 ? "lg:col-span-7" : i === 1 ? "lg:col-span-5" : "lg:col-span-4";
              const aspect = i === 0 ? "aspect-[16/9]" : i === 1 ? "aspect-[4/3]" : "aspect-[4/3]";
              const grad = PORTFOLIO_GRADIENTS[i % PORTFOLIO_GRADIENTS.length];
              return (
                <article
                  key={item.name}
                  className={`group overflow-hidden rounded-sm bg-brand-bg ring-1 ring-brand-border/80 ${span}`}
                >
                  <div
                    className={`relative ${aspect} overflow-hidden bg-gradient-to-br ${grad} transition duration-500 ease-out group-hover:scale-[1.03]`}
                  />
                  <div className="border-t border-brand-border/60 px-5 py-4">
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-brand-accent">{item.typeLabel}</p>
                    <p className="mt-1 font-heading text-[15px] font-semibold text-brand-text">{item.name}</p>
                    <p className="mt-0.5 text-xs text-brand-muted">{item.location}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Diferenciadores */}
      <section className="border-b border-brand-border bg-brand-bg px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <SectionLabel>{copy.differentiators.sectionLabel}</SectionLabel>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-brand-text sm:text-4xl">{copy.differentiators.title}</h2>
            <ul className="mt-10 space-y-8">
              {copy.differentiators.items.map((d) => (
                <li key={d.title} className="flex gap-4">
                  <span className="mt-0.5 shrink-0 font-heading text-sm text-brand-accent" aria-hidden>
                    —
                  </span>
                  <div>
                    <p className="font-semibold text-brand-text">{d.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-brand-muted">{d.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:mx-0">
            <div className="aspect-[3/4] rounded-sm bg-gradient-to-br from-brand-accent-strong to-brand-accent-strong/80 shadow-inner ring-1 ring-brand-border/40" />
            <div className="absolute -bottom-4 -right-4 max-w-[200px] rounded-sm bg-brand-accent px-5 py-5 text-brand-accent-strong shadow-lg ring-1 ring-brand-accent/40">
              <p className="font-heading text-3xl font-bold leading-none">{copy.differentiators.statValue}</p>
              <p className="mt-2 text-[11px] font-medium leading-snug">{copy.differentiators.statCaption}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contacto / cotización */}
      <section
        id="cotizacion"
        className="relative scroll-mt-28 overflow-hidden bg-brand-accent-strong px-4 py-16 text-center text-brand-white sm:px-6 sm:py-24 lg:px-8"
      >
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-accent/10 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-2xl">
          <SectionLabel>{copy.cta.sectionLabel}</SectionLabel>
          <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">{copy.cta.title}</h2>
          <p className="mt-5 text-sm leading-relaxed text-white/65 sm:text-[15px]">{copy.cta.intro}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={contactHref}
              className="inline-flex items-center justify-center rounded-full bg-brand-accent px-8 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-accent-strong shadow-sm transition hover:bg-brand-accent-hover"
            >
              {copy.cta.primaryCta}
            </Link>
            <a
              href={contact.phoneHref}
              className="inline-flex items-center justify-center rounded-full border border-white/25 px-8 py-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white/85 transition hover:border-white/50 hover:text-white"
            >
              {contact.phoneDisplay}
            </a>
          </div>
          <div className="mt-12 grid gap-8 border-t border-white/15 pt-10 sm:grid-cols-3">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-brand-accent">{copy.cta.emailLabel}</p>
              <a href={contact.emailHref} className="mt-2 inline-block text-sm text-white/65 transition hover:text-brand-accent">
                {contact.emailDisplay}
              </a>
            </div>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-brand-accent">{copy.cta.officeLabel}</p>
              <p className="mt-2 text-sm text-white/65">{contact.addressLine}</p>
            </div>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-brand-accent">{copy.cta.phoneLabel}</p>
              <a href={contact.phoneHref} className="mt-2 inline-block text-sm text-white/65 transition hover:text-brand-accent">
                {contact.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}

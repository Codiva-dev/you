import Image from "next/image";
import Link from "next/link";

import { EditableSection } from "@/components/admin/editable-section";
import { ConstructionSectionHeader } from "@/components/construction/ConstructionSectionHeader";
import { ConstructionServicesFlipGrid } from "@/components/construction/ConstructionServicesFlipGrid";
import { localeQuery } from "@/i18n/home";
import type { ConstructionCopy } from "@/i18n/construction-page";
import type { Locale } from "@/i18n/types";

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent";

const BTN_PRIMARY =
  `inline-flex min-h-[2.75rem] items-center justify-center rounded-sm bg-brand-accent px-8 py-3 text-sm font-semibold text-brand-white shadow-[0_1px_4px_rgba(0,0,0,0.2)] transition hover:bg-brand-accent-strong ${FOCUS_RING}`;

const BTN_SECONDARY_LIGHT =
  `inline-flex min-h-[2.75rem] items-center justify-center rounded-sm border border-brand-accent px-8 py-3 text-sm font-semibold text-brand-accent transition hover:bg-brand-accent/10 ${FOCUS_RING}`;

const BTN_SECONDARY_ON_DARK =
  `inline-flex min-h-[2.75rem] items-center justify-center rounded-sm border border-white/40 bg-white/10 px-8 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 ${FOCUS_RING}`;

export function ConstructionPageArticle({ copy, locale }: { copy: ConstructionCopy; locale: Locale }) {
  const q = localeQuery(locale);
  const contactHref = `/contacto${q}`;
  const portfolioHref = `/construccion${q}#portafolio`;

  return (
    <article className="border-b border-brand-border bg-brand-bg">
      <EditableSection sectionId="constructionHero" label="Editar hero">
        <section
          id="construccion-hero"
          className="scroll-mt-28 relative overflow-hidden border-b border-brand-border bg-gradient-to-br from-brand-accent-strong via-[#2a3358] to-brand-you text-brand-white"
          aria-labelledby="construction-hero-heading"
        >
          <div
            className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-brand-accent/15 blur-2xl"
            aria-hidden
          />
          <div className="mx-auto grid max-w-6xl lg:grid-cols-2">
            <div className="relative z-[1] flex flex-col justify-end px-4 py-14 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
              <h1
                id="construction-hero-heading"
                className="font-heading text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[3.25rem]"
              >
                {copy.hero.titleLines.map((line, i) => (
                  <span key={`${line}-${i}`} className="block">
                    {i === copy.hero.emphasisLineIndex ? (
                      <em className="text-brand-accent not-italic">{line}</em>
                    ) : (
                      line
                    )}
                  </span>
                ))}
              </h1>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">{copy.hero.description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href={contactHref} className={BTN_PRIMARY}>
                  {copy.hero.primaryCta}
                </Link>
                <Link href={portfolioHref} scroll={false} className={BTN_SECONDARY_ON_DARK}>
                  {copy.hero.secondaryCta}
                </Link>
              </div>
              <div className="mt-10 inline-flex max-w-xs flex-col rounded-sm border border-white/20 bg-white/10 px-5 py-4 lg:hidden">
                <p className="font-heading text-3xl font-bold leading-none text-white">{copy.hero.badgeValue}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white/80">{copy.hero.badgeLabel}</p>
              </div>
            </div>
            <div className="relative hidden min-h-[280px] bg-brand-surface lg:block">
              {copy.hero.imageSrc ? (
                <Image
                  src={copy.hero.imageSrc}
                  alt={copy.hero.imageAlt}
                  fill
                  priority
                  className="object-cover"
                  sizes="50vw"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-brand-border via-brand-muted/40 to-brand-accent-strong/90" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-accent-strong/50 via-brand-accent-strong/10 to-transparent" />
              <div className="absolute bottom-8 left-0 rounded-sm border border-white/15 bg-brand-accent px-6 py-4 text-brand-accent-strong shadow-lg">
                <p className="font-heading text-3xl font-bold leading-none">{copy.hero.badgeValue}</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.14em]">{copy.hero.badgeLabel}</p>
              </div>
            </div>
          </div>
        </section>
      </EditableSection>

      <EditableSection sectionId="constructionServices" label="Editar servicios">
        <ConstructionServicesFlipGrid
          sectionIntro={copy.services.intro}
          sectionLabel={copy.services.sectionLabel}
          sectionTitle={copy.services.title}
          services={copy.services}
          locale={locale}
        />
      </EditableSection>

      <EditableSection sectionId="constructionProcess" label="Editar proceso">
        <section
          className="relative overflow-hidden border-b border-brand-border bg-gradient-to-br from-brand-accent/[0.06] via-brand-bg to-brand-surface/90 px-4 py-16 text-brand-text sm:px-6 sm:py-20 lg:px-8"
          aria-labelledby="construction-process-heading"
        >
          <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-brand-accent/[0.07] blur-3xl" aria-hidden />
          <div className="relative mx-auto max-w-6xl">
            <ConstructionSectionHeader
              id="construction-process-heading"
              label={copy.process.sectionLabel}
              title={copy.process.title}
              intro={copy.process.intro}
            />
            <ol className="grid list-none gap-10 p-0 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
              {copy.process.steps.map((step, i) => (
                <li key={step.title} className="text-center lg:text-left">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-brand-accent/45 bg-brand-bg shadow-sm lg:mx-0">
                    <span className="font-heading text-base font-semibold text-brand-accent">{i + 1}</span>
                  </div>
                  <p className="text-[13px] font-semibold leading-snug text-brand-text">{step.title}</p>
                  <p className="mt-2 text-xs leading-relaxed text-brand-muted sm:text-sm">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </EditableSection>

      <EditableSection sectionId="constructionPortfolio" label="Editar portafolio">
        <section
          id="portafolio"
          className="scroll-mt-28 border-b border-brand-border bg-brand-surface py-16 sm:py-20"
          aria-labelledby="construction-portfolio-heading"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <ConstructionSectionHeader
              id="construction-portfolio-heading"
              label={copy.portfolio.sectionLabel}
              title={copy.portfolio.title}
              intro={copy.portfolio.intro}
            />
            <div className="grid gap-4 lg:grid-cols-12">
              {copy.portfolio.items.map((item, i) => {
                const span = i === 0 ? "lg:col-span-7" : i === 1 ? "lg:col-span-5" : "lg:col-span-4";
                const aspect = i === 0 ? "aspect-[16/9]" : i === 1 ? "aspect-[4/3]" : "aspect-[4/3]";
                const sizes =
                  i === 0
                    ? "(max-width: 1024px) 100vw, 58vw"
                    : i === 1
                      ? "(max-width: 1024px) 100vw, 42vw"
                      : "(max-width: 1024px) 100vw, 33vw";
                return (
                  <article
                    key={item.name}
                    className={`group overflow-hidden rounded-sm border border-brand-border/70 bg-brand-bg shadow-sm ring-1 ring-brand-border/35 transition-shadow duration-300 hover:shadow-md ${span}`}
                  >
                    <div
                      className={`relative ${aspect} overflow-hidden bg-brand-surface transition duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                    >
                      {item.imageSrc ? (
                        <Image
                          src={item.imageSrc}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes={sizes}
                        />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-brand-accent-strong via-brand-accent to-brand-accent-strong" />
                      )}
                    </div>
                    <div className="border-t border-brand-border/60 px-5 py-4">
                      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-brand-accent">{item.typeLabel}</p>
                      <p className="mt-1 font-heading text-[15px] font-semibold tracking-tight text-brand-text">{item.name}</p>
                      <p className="mt-0.5 text-xs text-brand-muted sm:text-sm">{item.location}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </EditableSection>

      <EditableSection sectionId="constructionDifferentiators" label="Editar diferenciadores">
        <section className="border-b border-brand-border bg-brand-bg px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="construction-diff-heading">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-16">
            <div className="rounded-2xl border border-brand-border/70 bg-brand-surface/60 p-8 shadow-sm sm:p-10">
              <ConstructionSectionHeader
                id="construction-diff-heading"
                label={copy.differentiators.sectionLabel}
                title={copy.differentiators.title}
                marginClassName="mb-0"
              />
              <ul className="mt-10 space-y-8">
                {copy.differentiators.items.map((d) => (
                  <li key={d.title} className="flex gap-4">
                    <span className="mt-0.5 shrink-0 font-heading text-sm text-brand-accent" aria-hidden>
                      —
                    </span>
                    <div>
                      <p className="font-semibold text-brand-text">{d.title}</p>
                      <p className="mt-2 text-sm leading-relaxed text-brand-muted sm:text-base">{d.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative mx-auto flex w-full max-w-md items-stretch lg:mx-0 lg:max-w-none">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-brand-border/50 bg-brand-surface shadow-inner ring-1 ring-brand-border/30">
                {copy.differentiators.imageSrc ? (
                  <Image
                    src={copy.differentiators.imageSrc}
                    alt={copy.differentiators.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-accent-strong to-brand-you/90" />
                )}
              </div>
              <div className="absolute -bottom-4 -right-2 max-w-[200px] rounded-sm border border-brand-accent/40 bg-brand-accent px-5 py-5 text-brand-accent-strong shadow-lg sm:-right-4">
                <p className="font-heading text-3xl font-bold leading-none">{copy.differentiators.statValue}</p>
                <p className="mt-2 text-[11px] font-medium leading-snug">{copy.differentiators.statCaption}</p>
              </div>
            </div>
          </div>
        </section>
      </EditableSection>

      <EditableSection sectionId="constructionClosing" label="Editar cierre">
        <section
          className="border-b border-brand-border bg-brand-surface py-16 sm:py-20"
          aria-labelledby="construction-closing-heading"
        >
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
            <h2
              id="construction-closing-heading"
              className="font-heading text-xl font-semibold uppercase tracking-wide text-brand-text sm:text-2xl"
            >
              {copy.closing.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">{copy.closing.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4">
              <Link href={contactHref} className={BTN_PRIMARY}>
                {copy.closing.contactCta}
              </Link>
              <Link href={portfolioHref} scroll={false} className={BTN_SECONDARY_LIGHT}>
                {copy.closing.portfolioCta}
              </Link>
            </div>
          </div>
        </section>
      </EditableSection>
    </article>
  );
}

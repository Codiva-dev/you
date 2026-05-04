import Link from "next/link";

import { HeroBackdropVideo } from "@/components/home/HeroBackdropVideo";
import { HomeHashLink } from "@/components/layout/HomeHashLink";
import type { HomeCopy } from "@/i18n/home";
import type { Locale } from "@/i18n/types";

interface HeroSectionProps {
  locale: Locale;
  copy: HomeCopy["hero"];
  catalogHref: string;
  contactHref: string;
  /** Chip superior — URL canónica con un solo fragmento (p. ej. sección descargables). */
  announcementHref: string;
}

function HeroHeadingTitle({ title, locale }: { title: string; locale: Locale }) {
  if (locale !== "en") return title;
  const suf = " YOU";
  const i = title.lastIndexOf(suf);
  if (i === -1) return title;
  return (
    <>
      {title.slice(0, i)}
      <span className="font-bold text-brand-you"> YOU</span>
    </>
  );
}

/**
 * Hero — video a pantalla con barra inferior de CTAs; título solo para SEO / lector de pantalla.
 */
export function HeroSection({ locale, copy, catalogHref, contactHref, announcementHref }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-brand-border bg-brand-bg" aria-labelledby="hero-heading">
      <div className="relative z-20 border-b border-brand-border bg-brand-surface px-4 py-3.5 text-center sm:px-6">
        <p className="mx-auto max-w-4xl text-[13px] font-semibold leading-snug text-brand-text sm:text-sm">
          <HomeHashLink
            href={announcementHref}
            className="inline-flex flex-wrap items-center justify-center gap-x-2 rounded-full border border-brand-accent/20 bg-brand-accent/[0.06] px-4 py-2 text-brand-accent-strong transition hover:border-brand-accent/35 hover:bg-brand-accent/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
          >
            {copy.announcement}
          </HomeHashLink>
        </p>
      </div>

      <div className="relative isolate min-h-[22rem] overflow-hidden sm:min-h-[28rem] lg:min-h-[min(85vh,40rem)]">
        <HeroBackdropVideo />
        {/* Ligero degradado solo en la base para legibilidad de la barra de CTAs */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-t from-brand-bg via-brand-bg/55 to-transparent sm:h-40"
          aria-hidden
        />

        <h1 id="hero-heading" className="sr-only">
          <HeroHeadingTitle title={copy.title} locale={locale} />
        </h1>
        <p className="sr-only">{copy.subtitle}</p>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-24 sm:px-6">
          <div className="pointer-events-auto flex w-full max-w-3xl flex-col gap-3 rounded-xl border border-white/20 bg-brand-bg/80 px-4 py-4 shadow-[0_12px_48px_-12px_rgba(26,30,97,0.45)] backdrop-blur-md sm:flex-row sm:items-center sm:justify-center sm:gap-4 sm:px-6">
            <Link
              href={catalogHref}
              className="inline-flex min-h-[2.75rem] flex-1 items-center justify-center rounded-sm bg-brand-accent px-6 py-3 text-center text-sm font-semibold text-brand-white shadow-[0_1px_4px_rgba(0,0,0,0.2)] transition hover:bg-brand-accent-strong sm:max-w-[14rem] sm:flex-initial"
            >
              {copy.primaryCta}
            </Link>
            <Link
              href={contactHref}
              className="inline-flex min-h-[2.75rem] flex-1 items-center justify-center rounded-sm border border-white/40 bg-white/10 px-6 py-3 text-center text-sm font-semibold text-brand-text backdrop-blur-sm transition hover:bg-white/20 sm:max-w-[14rem] sm:flex-initial"
            >
              {copy.secondaryCta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

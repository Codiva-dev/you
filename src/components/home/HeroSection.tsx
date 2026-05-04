import Image from "next/image";
import Link from "next/link";

import { HeroBackdropVideo } from "@/components/home/HeroBackdropVideo";
import type { HomeCopy } from "@/i18n/home";
import type { Locale } from "@/i18n/types";

interface HeroSectionProps {
  locale: Locale;
  copy: HomeCopy["hero"];
  catalogHref: string;
  contactHref: string;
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
export function HeroSection({ locale, copy, catalogHref, contactHref }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-brand-border bg-brand-bg" aria-labelledby="hero-heading">
      <div className="relative isolate min-h-[22rem] overflow-hidden sm:min-h-[28rem] lg:min-h-[min(85vh,40rem)]">
        <HeroBackdropVideo />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-t from-brand-bg via-brand-bg/55 to-transparent sm:h-40"
          aria-hidden
        />

        <div className="pointer-events-none absolute inset-0 z-[15] flex items-center justify-center px-6 pb-28 pt-12 sm:pb-36 sm:pt-16">
          <Image
            src="/marketing/logo-you-full.png"
            alt="YOU Soluciones Inmobiliarias"
            width={640}
            height={200}
            priority
            className="h-auto w-[min(88vw,22rem)] object-contain drop-shadow-[0_10px_40px_rgba(0,0,0,0.35)] sm:w-[min(85vw,28rem)]"
          />
        </div>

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

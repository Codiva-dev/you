"use client";

import Link from "next/link";

import { withYouWordmark } from "@/components/brand/you-wordmark";
import { useLiveSite } from "@/components/layout/MarketingPageFrame";
import { localeQuery } from "@/i18n/home";

/**
 * Franja bajo el navbar en inicio: dos CTAs en carril con marquee horizontal.
 */
export function HomeStickyTickerBar() {
  const { homeCopy: copy, locale } = useLiveSite();
  const q = localeQuery(locale);
  const catalogHref = `/propiedades${q}`;
  const proposalHref = `/nuestra-propuesta${q}`;

  const pillClass =
    "inline-flex max-w-none shrink-0 items-center rounded-full border border-brand-accent/25 bg-brand-accent/[0.08] px-5 py-2.5 text-[13px] font-semibold leading-snug text-brand-accent-strong no-underline transition hover:border-brand-accent/45 hover:bg-brand-accent/12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent";

  const pairClass = "flex shrink-0 items-center gap-8 px-4 sm:gap-12 sm:px-8 md:gap-16";

  const pair = (
    <div className={pairClass}>
      <Link href={catalogHref} className={pillClass}>
        {withYouWordmark(copy.hero.announcement)}
      </Link>
      <Link href={proposalHref} className={pillClass}>
        {withYouWordmark(copy.owner.title)}
      </Link>
    </div>
  );

  return (
    <div
      className="border-b border-brand-border/80 bg-brand-surface/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]"
      role="region"
      aria-label={locale === "en" ? "Featured links" : "Enlaces destacados"}
    >
      <div className="overflow-hidden py-2.5">
        <div className="home-ticker-track flex w-max">
          {pair}
          {pair}
        </div>
      </div>
    </div>
  );
}

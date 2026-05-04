"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { withYouWordmark } from "@/components/brand/you-wordmark";
import { useLiveSite } from "@/components/layout/MarketingPageFrame";
import { localeQuery } from "@/i18n/home";

const ROTATE_MS = 10_000;

/**
 * Franja bajo el navbar en inicio: alterna dos CTAs (una visible ~10 s, luego la otra).
 */
export function HomeStickyTickerBar() {
  const { homeCopy: copy, locale } = useLiveSite();
  const q = localeQuery(locale);
  const catalogHref = `/propiedades${q}`;
  const proposalHref = `/nuestra-propuesta${q}`;

  const items = [
    { href: catalogHref, label: copy.hero.announcement },
    { href: proposalHref, label: copy.owner.title },
  ] as const;

  const [active, setActive] = useState(0);

  useEffect(() => {
    setActive(0);
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % 2);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [copy.hero.announcement, copy.owner.title]);

  const pillClass =
    "inline-flex w-[min(42rem,calc(100%-2rem))] items-center justify-center rounded-full border border-brand-accent/25 bg-brand-accent/[0.08] px-5 py-2.5 text-center text-[13px] font-semibold leading-snug text-brand-accent-strong no-underline transition-[opacity,box-shadow,border-color,background-color] duration-500 ease-out hover:border-brand-accent/45 hover:bg-brand-accent/12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent motion-reduce:duration-150 sm:w-[min(42rem,calc(100%-3rem))]";

  return (
    <div
      className="border-b border-brand-border/80 bg-brand-surface/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]"
      role="region"
      aria-label={locale === "en" ? "Featured links" : "Enlaces destacados"}
    >
      <div className="relative flex min-h-[3.25rem] items-center justify-center overflow-hidden px-4 py-2.5 sm:px-6">
        {items.map((item, i) => {
          const isOn = i === active;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${pillClass} absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${
                isOn ? "z-10 opacity-100" : "z-0 opacity-0 pointer-events-none"
              }`}
              aria-hidden={!isOn}
              tabIndex={isOn ? undefined : -1}
            >
              {withYouWordmark(item.label)}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { withYouWordmark } from "@/components/brand/you-wordmark";
import { useLiveSite } from "@/components/layout/MarketingPageFrame";
import { localeQuery } from "@/i18n/home";

const ROTATE_MS = 10_000;

function Chevron({ direction }: { direction: "prev" | "next" }) {
  const rotate = direction === "prev" ? "rotate-180" : "";
  return (
    <svg
      className={`h-4 w-4 ${rotate}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

/**
 * Franja bajo el navbar en todo el sitio marketing: alterna dos CTAs (~10 s) con flechas; permanece visible al ocultarse la barra de navegación al hacer scroll.
 */
export function HomeStickyTickerBar() {
  const { homeCopy: copy, locale } = useLiveSite();
  const q = localeQuery(locale);
  const catalogHref = `/propiedades${q}`;
  const proposalHref = `/nuestra-propuesta${q}`;

  const promoLinesSig = copy.hero.tickerPromoLines.join("\u0001");
  const items = useMemo(() => {
    const promoItems = copy.hero.tickerPromoLines.map((label, i) => ({
      key: `catalog-${i}`,
      href: catalogHref,
      label,
    }));
    return [...promoItems, { key: "owner", href: proposalHref, label: copy.owner.title }];
  }, [promoLinesSig, catalogHref, proposalHref, copy.owner.title]);

  const [active, setActive] = useState(0);
  const n = items.length;

  useEffect(() => {
    setActive(0);
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % items.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [items]);

  const goPrev = () => setActive((i) => (i + n - 1) % n);
  const goNext = () => setActive((i) => (i + 1) % n);

  const prevLabel = locale === "en" ? "Previous announcement" : "Anuncio anterior";
  const nextLabel = locale === "en" ? "Next announcement" : "Siguiente anuncio";

  const pillClass =
    "inline-flex w-full max-w-[min(36rem,100%)] items-center justify-center rounded-full border border-brand-accent/25 bg-brand-accent/[0.08] px-4 py-2.5 text-center text-[13px] font-semibold leading-snug text-brand-accent-strong no-underline transition-[opacity,box-shadow,border-color,background-color] duration-500 ease-out hover:border-brand-accent/45 hover:bg-brand-accent/12 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent motion-reduce:duration-150 sm:px-5";

  const arrowBtnClass =
    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-border/60 bg-brand-bg/80 text-brand-accent-strong shadow-sm transition hover:border-brand-accent/40 hover:bg-brand-accent/10 hover:text-brand-you focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent motion-reduce:transition-none";

  return (
    <div
      className="border-b border-brand-border/80 bg-brand-surface/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]"
      role="region"
      aria-label={locale === "en" ? "Featured links" : "Enlaces destacados"}
    >
      <div className="mx-auto flex max-w-4xl min-h-[3.25rem] items-center justify-center gap-2 px-3 py-2.5 sm:gap-3 sm:px-5 lg:px-6 xl:max-w-5xl">
        <button type="button" className={arrowBtnClass} onClick={goPrev} aria-label={prevLabel}>
          <Chevron direction="prev" />
        </button>

        <div className="relative min-h-[3rem] min-w-0 flex-1">
          {items.map((item, i) => {
            const isOn = i === active;
            return (
              <Link
                key={item.key}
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

        <button type="button" className={arrowBtnClass} onClick={goNext} aria-label={nextLabel}>
          <Chevron direction="next" />
        </button>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";

import { CatalogPropertiesMap } from "@/components/propiedades/CatalogPropertiesMap";
import type { CatalogProperty } from "@/data/catalog-properties";
import { CATALOG_PAGE_COPY } from "@/i18n/marketing-pages";
import type { Locale } from "@/i18n/types";
import { localeQuery } from "@/i18n/home";

/**
 * Mapa del catálogo en inicio — mismo componente que el listado, sin filtros.
 */
export function LandingCatalogMapSection({
  locale,
  listings,
  title,
  subtitle,
}: {
  locale: Locale;
  listings: CatalogProperty[];
  title: string;
  subtitle: string;
}) {
  const copy = CATALOG_PAGE_COPY[locale];
  const q = localeQuery(locale);
  const catalogHref = `/propiedades${q}`;

  if (listings.length === 0) {
    return null;
  }

  return (
    <section
      className="border-b border-brand-border bg-gradient-to-b from-brand-surface/35 via-brand-bg to-brand-bg py-12 sm:py-16"
      aria-labelledby="landing-map-heading"
    >
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl space-y-2">
            <h2 id="landing-map-heading" className="font-heading text-2xl font-semibold tracking-tight text-brand-text sm:text-3xl">
              {title}
            </h2>
            <p className="text-sm leading-relaxed text-brand-muted sm:text-base">{subtitle}</p>
          </div>
          <Link
            href={catalogHref}
            className="inline-flex shrink-0 items-center justify-center rounded-full border border-brand-accent bg-brand-accent px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-brand-white no-underline transition hover:bg-brand-accent-strong"
          >
            {copy.title}
          </Link>
        </div>
        <CatalogPropertiesMap
          locale={locale}
          listings={listings}
          copy={{
            mapEmpty: copy.mapEmpty,
            mapError: copy.mapError,
            mapHint: copy.mapHint,
            mapLoading: copy.mapLoading,
          }}
        />
      </div>
    </section>
  );
}

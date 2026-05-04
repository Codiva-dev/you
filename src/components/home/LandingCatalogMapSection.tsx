"use client";

import { CatalogPropertiesMap } from "@/components/propiedades/CatalogPropertiesMap";
import type { CatalogProperty } from "@/data/catalog-properties";
import { CATALOG_PAGE_COPY } from "@/i18n/marketing-pages";
import type { Locale } from "@/i18n/types";

/**
 * Mapa del catálogo en inicio — mismo componente que el listado, sin filtros.
 */
export function LandingCatalogMapSection({
  locale,
  listings,
  title,
}: {
  locale: Locale;
  listings: CatalogProperty[];
  title: string;
}) {
  const copy = CATALOG_PAGE_COPY[locale];

  if (listings.length === 0) {
    return null;
  }

  return (
    <section
      className="border-b border-brand-border bg-gradient-to-b from-brand-surface/35 via-brand-bg to-brand-bg py-12 sm:py-16"
      aria-labelledby="landing-map-heading"
    >
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <h2 id="landing-map-heading" className="font-heading text-2xl font-semibold tracking-tight text-brand-text sm:text-3xl">
          {title}
        </h2>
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

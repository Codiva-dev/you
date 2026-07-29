"use client";

import dynamic from "next/dynamic";

import type { CatalogProperty } from "@/data/catalog-properties";
import { CATALOG_PAGE_COPY } from "@/i18n/marketing-pages";
import type { Locale } from "@/i18n/types";

/** Leaflet toca `window` al evaluarse: el mapa solo puede cargar en cliente. */
const CatalogPropertiesMap = dynamic(
  () => import("@/components/propiedades/CatalogPropertiesMap").then((m) => m.CatalogPropertiesMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-[min(420px,55vh)] min-h-[280px] w-full rounded-2xl border border-brand-border/70 bg-brand-surface/30" />
    ),
  },
);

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
      className="border-b border-brand-border bg-gradient-to-b from-brand-surface/35 via-brand-bg to-brand-bg py-16 sm:py-20 md:py-24"
      aria-labelledby="landing-map-heading"
    >
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <div className="space-y-2">
          <h2
            id="landing-map-heading"
            className="font-heading text-xl font-semibold uppercase tracking-wide text-brand-text sm:text-2xl"
          >
            {title}
          </h2>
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

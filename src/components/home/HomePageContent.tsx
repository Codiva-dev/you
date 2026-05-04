"use client";

import Link from "next/link";

import { DownloadablesSection } from "@/components/home/DownloadablesSection";
import { FeaturedPropertiesSection } from "@/components/home/FeaturedPropertiesSection";
import { HeroSection } from "@/components/home/HeroSection";
import { LandingCatalogMapSection } from "@/components/home/LandingCatalogMapSection";
import { OfficeSearchSection } from "@/components/home/OfficeSearchSection";
import { OwnerCtaSection } from "@/components/home/OwnerCtaSection";
import { VirtualToursSection } from "@/components/home/VirtualToursSection";
import { ZonesSection } from "@/components/home/ZonesSection";
import { EditableSection } from "@/components/admin/editable-section";
import { useLiveSite } from "@/components/layout/MarketingPageFrame";
import { useSiteContentEditOptional } from "@/components/admin/site-content-edit-provider";
import type { CatalogProperty } from "@/data/catalog-properties";
import type { DownloadableItem } from "@/data/downloadables";
import type { FeaturedProperty } from "@/data/properties";
import { mergeDownloadablesFromFile, mergeFeaturedFromFile } from "@/lib/site-content/merge-public";

export function HomePageContent({
  catalogHref,
  contactHref,
  proposalHref,
  tourEmbed,
  catalogZones,
  serverFeatured,
  serverDownloadables,
  serverCatalog,
}: {
  catalogHref: string;
  contactHref: string;
  proposalHref: string;
  tourEmbed?: string;
  catalogZones: readonly string[];
  serverFeatured: FeaturedProperty[];
  serverDownloadables: DownloadableItem[];
  serverCatalog: CatalogProperty[];
}) {
  const { homeCopy: copy, locale } = useLiveSite();
  const edit = useSiteContentEditOptional();
  const featured = edit ? mergeFeaturedFromFile(locale, edit.working, edit.previewEbCatalog) : serverFeatured;
  const downloadables = edit ? mergeDownloadablesFromFile(locale, edit.working) : serverDownloadables;
  const announcementHref = catalogHref;
  const catalogListings = edit ? [...edit.previewEbCatalog].filter((p) => p.active !== false) : serverCatalog;

  return (
    <>
      <EditableSection sectionId="hero" label="Editar">
        <HeroSection
          locale={locale}
          copy={copy.hero}
          catalogHref={catalogHref}
          contactHref={contactHref}
          announcementHref={announcementHref}
        />
      </EditableSection>

      <EditableSection sectionId="landingMap" label="Editar">
        <LandingCatalogMapSection
          locale={locale}
          listings={catalogListings}
          title={copy.landingMap.title}
          subtitle={copy.landingMap.subtitle}
        />
      </EditableSection>

      <EditableSection sectionId="zones" label="Editar">
        <ZonesSection title={copy.zones.title} zones={catalogZones} locale={locale} />
      </EditableSection>

      <EditableSection sectionId="featured" label="Editar">
        <>
          {edit ? (
            <p className="mx-auto mb-3 max-w-6xl px-4 text-center text-xs text-brand-muted sm:px-6 lg:px-8">
              <Link href="/admin/listas" className="font-semibold text-brand-accent no-underline hover:underline">
                {locale === "en" ? "Catalog and featured order" : "Catálogo y orden de destacados"}
              </Link>
              .
            </p>
          ) : null}
          <FeaturedPropertiesSection locale={locale} copy={copy.featured} properties={featured} />
        </>
      </EditableSection>

      <EditableSection sectionId="virtualTours" label="Editar">
        <VirtualToursSection copy={copy.virtualTours} contactHref={contactHref} embedUrl={tourEmbed} />
      </EditableSection>

      <EditableSection sectionId="owner" label="Editar">
        <OwnerCtaSection copy={copy.owner} proposalHref={proposalHref} />
      </EditableSection>

      <EditableSection sectionId="offices" label="Editar">
        <OfficeSearchSection copy={copy.offices} proposalHref={proposalHref} />
      </EditableSection>

      <EditableSection sectionId="downloadables" label="Editar">
        <>
          {edit ? (
            <p className="mx-auto mb-3 max-w-6xl px-4 text-center text-xs text-brand-muted sm:px-6 lg:px-8">
              <Link href="/admin/listas" className="font-semibold text-brand-accent no-underline hover:underline">
                {locale === "en" ? "PDF files and card images" : "Archivos PDF e imágenes de tarjetas"}
              </Link>
              .
            </p>
          ) : null}
          <DownloadablesSection copy={copy.downloadables} items={downloadables} />
        </>
      </EditableSection>
    </>
  );
}

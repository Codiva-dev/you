import { HomePageContent } from "@/components/home/HomePageContent";
import { MarketingPageFrame } from "@/components/layout/MarketingPageFrame";
import { localeQuery } from "@/i18n/home";
import { resolveMarketingLocale } from "@/lib/marketing-locale";
import { distinctLandingCatalogZones } from "@/lib/catalog-zone-filter";
import {
  getMergedCatalog,
  getMergedDownloadablesForLocale,
  getMergedFeaturedForLocale,
  getMergedSiteContext,
} from "@/lib/site-settings/merge";

interface HomePageProps {
  searchParams?: Promise<{ lang?: string }>;
}

/**
 * Marketing home — bloques modulares y copy por locale.
 */
export default async function Home({ searchParams }: HomePageProps) {
  const params = searchParams ? await searchParams : undefined;
  const locale = await resolveMarketingLocale(params?.lang);
  const [{ homeCopy: copy, contact }, featuredProperties, downloadables, catalog] = await Promise.all([
    getMergedSiteContext(locale),
    getMergedFeaturedForLocale(locale),
    getMergedDownloadablesForLocale(locale),
    getMergedCatalog(locale),
  ]);
  const catalogZones = distinctLandingCatalogZones(catalog, locale === "en" ? "en" : "es", 5);
  const q = localeQuery(locale);
  const catalogHref = `/propiedades${q}`;
  const contactHref = `/contacto${q}`;
  const proposalHref = `/nuestra-propuesta${q}`;
  const tourEmbed = process.env.NEXT_PUBLIC_VIRTUAL_TOUR_EMBED_URL;

  return (
    <MarketingPageFrame locale={locale} fallback={{ homeCopy: copy, contact }}>
      <HomePageContent
        catalogHref={catalogHref}
        contactHref={contactHref}
        proposalHref={proposalHref}
        tourEmbed={tourEmbed}
        catalogZones={catalogZones}
        serverFeatured={featuredProperties}
        serverDownloadables={downloadables}
        serverCatalog={catalog}
      />
    </MarketingPageFrame>
  );
}

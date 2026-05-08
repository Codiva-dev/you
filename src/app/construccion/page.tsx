import { ConstructionHashScroller } from "@/components/construction/ConstructionHashScroller";
import { ConstructionPageArticle } from "@/components/construction/ConstructionPageArticle";
import { MarketingLayout } from "@/components/layout/MarketingLayout";
import { CONSTRUCTION_COPY } from "@/i18n/construction-page";
import { resolveMarketingLocale } from "@/lib/marketing-locale";
import { getMergedSiteContext } from "@/lib/site-settings/merge";
import type { Metadata } from "next";

interface PageProps {
  searchParams?: Promise<{ lang?: string }>;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const sp = searchParams ? await searchParams : undefined;
  const locale = await resolveMarketingLocale(sp?.lang);
  const copy = CONSTRUCTION_COPY[locale];
  return {
    title: copy.title,
    description: copy.description,
  };
}

export default async function ConstruccionPage({ searchParams }: PageProps) {
  const sp = searchParams ? await searchParams : undefined;
  const locale = await resolveMarketingLocale(sp?.lang);
  const copy = CONSTRUCTION_COPY[locale];
  const { contact } = await getMergedSiteContext(locale);

  return (
    <MarketingLayout locale={locale}>
      <ConstructionHashScroller />
      <ConstructionPageArticle copy={copy} contact={contact} locale={locale} />
    </MarketingLayout>
  );
}

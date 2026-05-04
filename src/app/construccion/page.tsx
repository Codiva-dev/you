import { BuilderSection } from "@/components/home/BuilderSection";
import { EditableSection } from "@/components/admin/editable-section";
import { MarketingLayout } from "@/components/layout/MarketingLayout";
import { resolveMarketingLocale } from "@/lib/marketing-locale";
import { getMergedSiteContext } from "@/lib/site-settings/merge";
import type { Metadata } from "next";

interface PageProps {
  searchParams?: Promise<{ lang?: string }>;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const sp = searchParams ? await searchParams : undefined;
  const locale = await resolveMarketingLocale(sp?.lang);
  return {
    title: locale === "en" ? "Construction" : "Construcción",
    description:
      locale === "en"
        ? "YOU Constructora — construction line aligned with the YOU philosophy."
        : "YOU Constructora — línea de obra alineada con la filosofía YOU.",
  };
}

export default async function ConstruccionPage({ searchParams }: PageProps) {
  const sp = searchParams ? await searchParams : undefined;
  const locale = await resolveMarketingLocale(sp?.lang);
  const { homeCopy } = await getMergedSiteContext(locale);

  return (
    <MarketingLayout locale={locale}>
      <EditableSection sectionId="builder" label="Editar">
        <BuilderSection copy={homeCopy.builder} />
      </EditableSection>
    </MarketingLayout>
  );
}

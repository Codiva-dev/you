import { AboutNarrativePage } from "@/components/home/AboutNarrativeSection";
import { MarketingLayout } from "@/components/layout/MarketingLayout";
import { resolveMarketingLocale } from "@/lib/marketing-locale";
import { getMergedClientLogos } from "@/lib/site-settings/merge";
import type { Metadata } from "next";

interface PageProps {
  searchParams?: Promise<{ lang?: string }>;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const sp = searchParams ? await searchParams : undefined;
  const locale = await resolveMarketingLocale(sp?.lang);
  return {
    title: locale === "en" ? "About us" : "Nosotros",
    description:
      locale === "en"
        ? "YOU Soluciones Inmobiliarias — mission, story, and how we work in Mexico City."
        : "YOU Soluciones Inmobiliarias — misión, historia y cómo trabajamos en Ciudad de México.",
  };
}

export default async function NosotrosPage({ searchParams }: PageProps) {
  const sp = searchParams ? await searchParams : undefined;
  const locale = await resolveMarketingLocale(sp?.lang);
  const clientLogos = await getMergedClientLogos();

  return (
    <MarketingLayout locale={locale}>
      <AboutNarrativePage locale={locale} serverClientLogos={clientLogos} />
    </MarketingLayout>
  );
}

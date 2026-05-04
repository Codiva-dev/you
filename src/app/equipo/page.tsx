import { EquipoSection } from "@/components/home/EquipoSection";
import { MarketingLayout } from "@/components/layout/MarketingLayout";
import { resolveMarketingLocale } from "@/lib/marketing-locale";
import { getMergedTeamMembers } from "@/lib/site-settings/merge";
import type { Metadata } from "next";

interface PageProps {
  searchParams?: Promise<{ lang?: string }>;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const sp = searchParams ? await searchParams : undefined;
  const locale = await resolveMarketingLocale(sp?.lang);
  return {
    title: locale === "en" ? "Our team" : "Nuestro equipo",
    description:
      locale === "en"
        ? "Meet the YOU Soluciones Inmobiliarias team in Mexico City."
        : "Conoce al equipo de YOU Soluciones Inmobiliarias en Ciudad de México.",
  };
}

export default async function EquipoPage({ searchParams }: PageProps) {
  const sp = searchParams ? await searchParams : undefined;
  const locale = await resolveMarketingLocale(sp?.lang);
  const team = await getMergedTeamMembers();

  return (
    <MarketingLayout locale={locale}>
      <EquipoSection serverTeam={team} />
    </MarketingLayout>
  );
}

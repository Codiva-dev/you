import { MarketingLayout } from "@/components/layout/MarketingLayout";
import { CONSTRUCTION_PAGE_COPY } from "@/i18n/marketing-pages";
import { resolveMarketingLocale } from "@/lib/marketing-locale";
import type { Metadata } from "next";

interface PageProps {
  searchParams?: Promise<{ lang?: string }>;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const sp = searchParams ? await searchParams : undefined;
  const locale = await resolveMarketingLocale(sp?.lang);
  const copy = CONSTRUCTION_PAGE_COPY[locale];
  return {
    title: copy.title,
    description: copy.description,
  };
}

export default async function ConstruccionPage({ searchParams }: PageProps) {
  const sp = searchParams ? await searchParams : undefined;
  const locale = await resolveMarketingLocale(sp?.lang);
  const copy = CONSTRUCTION_PAGE_COPY[locale];

  return (
    <MarketingLayout locale={locale}>
      <article className="border-b border-brand-border bg-brand-bg">
        <div className="mx-auto max-w-lg px-4 py-24 text-center sm:px-6 sm:py-32">
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-brand-text sm:text-4xl">{copy.heading}</h1>
          <p className="mt-5 text-base leading-relaxed text-brand-muted">{copy.body}</p>
        </div>
      </article>
    </MarketingLayout>
  );
}

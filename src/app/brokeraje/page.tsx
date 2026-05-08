import Link from "next/link";

import { MarketingLayout } from "@/components/layout/MarketingLayout";
import { localeQuery } from "@/i18n/home";
import { resolveMarketingLocale } from "@/lib/marketing-locale";
import type { Metadata } from "next";

interface PageProps {
  searchParams?: Promise<{ lang?: string }>;
}

const COPY = {
  es: {
    title: "Brokeraje inmobiliario",
    description: "Brokeraje y intermediación — YOU Soluciones Inmobiliarias.",
    heading: "Brokeraje",
    body:
      "Estamos preparando esta página con información sobre nuestro servicio de brokeraje. Mientras tanto, el equipo puede orientarte en venta, renta o inversión desde contacto.",
    cta: "Ir a contacto",
  },
  en: {
    title: "Real estate brokerage",
    description: "Brokerage and transaction support — YOU Soluciones Inmobiliarias.",
    heading: "Brokerage",
    body:
      "We are preparing this page with more detail on our brokerage services. Meanwhile, our team can guide you on sale, lease, or investment — reach out via contact.",
    cta: "Go to contact",
  },
} as const;

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const sp = searchParams ? await searchParams : undefined;
  const locale = await resolveMarketingLocale(sp?.lang);
  const c = COPY[locale];
  return { title: c.title, description: c.description };
}

export default async function BrokerajePage({ searchParams }: PageProps) {
  const sp = searchParams ? await searchParams : undefined;
  const locale = await resolveMarketingLocale(sp?.lang);
  const c = COPY[locale];
  const q = localeQuery(locale);

  return (
    <MarketingLayout locale={locale}>
      <article className="border-b border-brand-border bg-brand-bg px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-heading text-3xl font-semibold tracking-tight text-brand-text sm:text-4xl">{c.heading}</h1>
          <p className="mt-6 text-base leading-relaxed text-brand-muted">{c.body}</p>
          <Link
            href={`/contacto${q}`}
            className="mt-10 inline-flex items-center justify-center rounded-sm bg-brand-accent px-8 py-3.5 text-sm font-semibold text-brand-white shadow-[0_1px_4px_rgba(0,0,0,0.2)] transition hover:bg-brand-accent-strong"
          >
            {c.cta}
          </Link>
        </div>
      </article>
    </MarketingLayout>
  );
}

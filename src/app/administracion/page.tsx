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
    title: "Administración de propiedades",
    description: "Administración y operación de inmuebles YOU Soluciones Inmobiliarias.",
    heading: "Administración",
    body:
      "Pronto ampliaremos este espacio con el alcance de nuestro servicio de administración de propiedades. Si necesitas apoyo hoy, escríbenos y te orientamos.",
    cta: "Ir a contacto",
  },
  en: {
    title: "Property management",
    description: "Property administration and operations — YOU Soluciones Inmobiliarias.",
    heading: "Management",
    body:
      "We will expand this page soon with details on our property management scope. If you need support now, contact us and we will guide you.",
    cta: "Go to contact",
  },
} as const;

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const sp = searchParams ? await searchParams : undefined;
  const locale = await resolveMarketingLocale(sp?.lang);
  const c = COPY[locale];
  return { title: c.title, description: c.description };
}

export default async function AdministracionPage({ searchParams }: PageProps) {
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

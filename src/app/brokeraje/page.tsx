import Link from "next/link";

import { withYouWordmark } from "@/components/brand/you-wordmark";
import { MarketingLayout } from "@/components/layout/MarketingLayout";
import { localeQuery } from "@/i18n/home";
import { BROKERAGE_PAGE_COPY } from "@/i18n/marketing-pages";
import { resolveMarketingLocale } from "@/lib/marketing-locale";
import type { Metadata } from "next";

interface PageProps {
  searchParams?: Promise<{ lang?: string }>;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const sp = searchParams ? await searchParams : undefined;
  const locale = await resolveMarketingLocale(sp?.lang);
  const c = BROKERAGE_PAGE_COPY[locale];
  return { title: c.title, description: c.description };
}

export default async function BrokerajePage({ searchParams }: PageProps) {
  const sp = searchParams ? await searchParams : undefined;
  const locale = await resolveMarketingLocale(sp?.lang);
  const c = BROKERAGE_PAGE_COPY[locale];
  const q = localeQuery(locale);
  const contactHref = `/contacto${q}`;
  const catalogHref = `/propiedades${q}`;

  return (
    <MarketingLayout locale={locale}>
      <article>
        <header className="relative overflow-hidden border-b border-brand-border bg-gradient-to-br from-brand-accent/[0.07] via-brand-bg to-brand-surface/90 px-4 py-16 text-brand-text sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl lg:text-[2.5rem] lg:leading-tight">
              {c.heroHeading}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-brand-muted sm:text-lg">{c.heroLead}</p>
            <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href={contactHref}
                className="inline-flex items-center justify-center rounded-sm bg-brand-accent px-8 py-3.5 text-sm font-semibold text-brand-white shadow-[0_1px_4px_rgba(0,0,0,0.2)] transition hover:bg-brand-accent-strong"
              >
                {withYouWordmark(c.ctaPrimary)}
              </Link>
              <a
                href="#proceso"
                className="inline-flex items-center justify-center rounded-sm border border-brand-accent px-8 py-3.5 text-sm font-semibold text-brand-accent transition hover:bg-brand-accent/10"
              >
                {c.ctaSecondary}
              </a>
            </div>
          </div>
        </header>

        <section
          className="border-b border-brand-border bg-brand-bg px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
          aria-labelledby="brokerage-scope-heading"
        >
          <div className="mx-auto max-w-5xl">
            <h2 id="brokerage-scope-heading" className="font-heading text-2xl font-semibold tracking-tight text-brand-text sm:text-3xl">
              {c.scopeHeading}
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-muted">{c.scopeLead}</p>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {c.pillars.map((pillar) => (
                <li
                  key={pillar.title}
                  className="flex flex-col rounded-sm border border-brand-border bg-brand-surface/40 p-6 shadow-[inset_0_1px_2px_rgba(0,0,0,0.03)]"
                >
                  <h3 className="font-heading text-lg font-semibold text-brand-text">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-brand-muted">{pillar.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="proceso"
          className="scroll-mt-24 border-b border-brand-border bg-brand-surface px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
          aria-labelledby="brokerage-process-heading"
        >
          <div className="mx-auto max-w-4xl">
            <h2 id="brokerage-process-heading" className="font-heading text-2xl font-semibold tracking-tight text-brand-text sm:text-3xl">
              {c.processHeading}
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-brand-muted">{c.processLead}</p>
            <ol className="mt-12 space-y-8">
              {c.steps.map((step, index) => (
                <li key={step.title} className="flex gap-5">
                  <span
                    aria-hidden
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-accent font-heading text-sm font-semibold text-brand-accent"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="pt-1">
                    <h3 className="font-heading text-lg font-semibold text-brand-text">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="border-b border-brand-border bg-brand-bg px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
          aria-labelledby="brokerage-strengths-heading"
        >
          <div className="mx-auto max-w-3xl">
            <h2 id="brokerage-strengths-heading" className="font-heading text-2xl font-semibold tracking-tight text-brand-text sm:text-3xl">
              {c.strengthsHeading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-brand-muted">{c.strengthsLead}</p>
            <ul className="mt-8 space-y-4 border-l-2 border-brand-accent pl-6">
              {c.strengths.map((line) => (
                <li key={line} className="text-sm leading-relaxed text-brand-text">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-b border-brand-border bg-gradient-to-b from-brand-you/[0.04] via-brand-bg to-brand-bg px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-brand-text sm:text-3xl">{c.closingHeading}</h2>
            <p className="mt-5 text-base leading-relaxed text-brand-muted">{c.closingLead}</p>
            <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href={contactHref}
                className="inline-flex items-center justify-center rounded-sm bg-brand-accent px-8 py-3.5 text-sm font-semibold text-brand-white shadow-[0_1px_4px_rgba(0,0,0,0.2)] transition hover:bg-brand-accent-strong"
              >
                {c.closingCta}
              </Link>
              <Link
                href={catalogHref}
                className="inline-flex items-center justify-center rounded-sm border border-brand-accent px-8 py-3.5 text-sm font-semibold text-brand-accent transition hover:bg-brand-accent/10"
              >
                {c.closingSecondaryCta}
              </Link>
            </div>
          </div>
        </section>
      </article>
    </MarketingLayout>
  );
}

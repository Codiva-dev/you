"use client";

import Image from "next/image";
import Link from "next/link";

import { withYouWordmark } from "@/components/brand/you-wordmark";
import { useSiteContentEditOptional } from "@/components/admin/site-content-edit-provider";
import { EditableSection } from "@/components/admin/editable-section";
import type { ClientLogo } from "@/lib/site-content/types";
import { mergeClientLogosFromFile } from "@/lib/site-content/merge-public";
import { useLiveSite } from "@/components/layout/MarketingPageFrame";
import type { Locale } from "@/i18n/types";
import { localeQuery } from "@/i18n/home";

interface AboutNarrativeSectionProps {
  locale: Locale;
  serverClientLogos: readonly ClientLogo[];
}

/**
 * Página «Nosotros» — layout narrativo: franja manifesto, historia en línea de tiempo, clientes.
 */
export function AboutNarrativeSection({ locale, serverClientLogos }: AboutNarrativeSectionProps) {
  const { homeCopy: copy } = useLiveSite();
  const edit = useSiteContentEditOptional();
  const adminEditing = !!edit;
  const clientLogos = edit ? mergeClientLogosFromFile(edit.working) : serverClientLogos;
  const q = localeQuery(locale);
  const contactHref = `/contacto${q}`;
  const { about } = copy;

  return (
    <article className="border-b border-brand-border bg-brand-bg">
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-accent/[0.07] via-brand-bg to-brand-surface/80 py-16 sm:py-24">
        <div
          className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full bg-brand-accent/10 blur-3xl"
          aria-hidden
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_14rem] lg:items-start">
            <div className="space-y-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-brand-accent-strong">YOU</p>
              <h1 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-brand-text sm:text-5xl lg:text-[3.25rem]">
                {about.title}
              </h1>
              <p className="max-w-xl font-heading text-xl font-semibold leading-snug text-brand-accent sm:text-2xl">{about.tagline}</p>
              <div className="max-w-2xl space-y-4 text-base leading-[1.8] text-brand-muted">
                {about.intro.map((p) => (
                  <p key={p}>{withYouWordmark(p)}</p>
                ))}
              </div>
            </div>
            <aside className="hidden lg:block">
              <div className="sticky top-28 rounded-sm border border-brand-border/60 bg-brand-surface/60 p-6 text-sm leading-relaxed text-brand-muted shadow-sm">
                <p className="font-heading text-sm font-semibold text-brand-text">{about.contactTitle}</p>
                <Link
                  href={contactHref}
                  className="mt-4 inline-flex w-full items-center justify-center rounded-sm bg-brand-accent px-4 py-3 text-center text-xs font-bold uppercase tracking-[0.12em] text-brand-white no-underline transition hover:bg-brand-accent-strong"
                >
                  {about.contactFormCta}
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="about-history-heading">
        <h2 id="about-history-heading" className="font-heading text-2xl font-semibold tracking-tight text-brand-text sm:text-3xl">
          {about.historyTitle}
        </h2>
        <ul className="relative mt-10 space-y-10 border-l-2 border-brand-accent/40 pl-8 sm:pl-10">
          {about.history.map((paragraph, i) => (
            <li key={`${i}-${paragraph.slice(0, 24)}`} className="relative">
              <span
                className="absolute -left-[calc(0.5rem+5px)] top-1.5 block h-3 w-3 rounded-full border-[3px] border-brand-bg bg-brand-accent"
                aria-hidden
              />
              <p className="text-base leading-[1.85] text-brand-muted">{withYouWordmark(paragraph)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-brand-border bg-brand-surface/40 py-16 sm:py-20" aria-labelledby="about-clients-heading">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <h2 id="about-clients-heading" className="font-heading text-2xl font-semibold text-brand-text sm:text-3xl">
              {about.clientsTitle}
            </h2>
            <p className="text-sm leading-relaxed text-brand-muted sm:text-base">{about.clientsSubtitle}</p>
          </div>

          {clientLogos.length > 0 ? (
            <ul className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-x-10 gap-y-8">
              {clientLogos.map((logo) => (
                <li key={`${logo.src}-${logo.alt}`} className="flex h-14 max-w-[9rem] items-center justify-center sm:h-16 sm:max-w-[10rem]">
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={200}
                    height={80}
                    className="max-h-14 w-auto max-w-full object-contain opacity-90 grayscale contrast-[1.05] transition hover:opacity-100 hover:grayscale-0 motion-reduce:transition-none sm:max-h-16"
                    unoptimized={logo.src.startsWith("http")}
                  />
                </li>
              ))}
            </ul>
          ) : adminEditing ? (
            <p className="mx-auto max-w-xl rounded-sm border border-dashed border-brand-border bg-brand-surface/80 px-6 py-8 text-center text-sm text-brand-muted">
              Añade logos en <code className="rounded bg-brand-border/25 px-1.5 py-0.5 text-xs text-brand-text">clientLogos</code> en{" "}
              <code className="rounded bg-brand-border/25 px-1.5 py-0.5 text-xs text-brand-text">content/site-content.json</code>.
            </p>
          ) : null}

          <div className="flex justify-center lg:hidden">
            <Link
              href={contactHref}
              className="inline-flex items-center justify-center rounded-sm bg-brand-accent px-6 py-3 text-xs font-bold uppercase tracking-[0.12em] text-brand-white no-underline transition hover:bg-brand-accent-strong"
            >
              {about.contactFormCta}
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}

/** Wrapper con sección editable admin. */
export function AboutNarrativePage({
  locale,
  serverClientLogos,
}: {
  locale: Locale;
  serverClientLogos: readonly ClientLogo[];
}) {
  return (
    <EditableSection sectionId="about" label="Editar">
      <AboutNarrativeSection locale={locale} serverClientLogos={serverClientLogos} />
    </EditableSection>
  );
}

import Image from "next/image";
import Link from "next/link";

import { withYouWordmark } from "@/components/brand/you-wordmark";
import { iconClasses } from "@/components/icons/SocialIcons";
import { MARKETING_SOCIAL_LINKS } from "@/constants/marketing-social";
import type { SiteContact } from "@/constants/site-contact";
import { TEXT_LINK_INLINE } from "@/lib/link-styles";
import { flattenNavItemsForFooter, localeQuery, type HomeCopy, type NavItem } from "@/i18n/home";
import type { Locale } from "@/i18n/types";

interface SiteFooterProps {
  locale: Locale;
  navItems: readonly NavItem[];
  footerCopy: HomeCopy["footer"];
  contact: SiteContact;
}

/** Enlaces columna derecha — misma base y hover que el resto de marketing. */
const FOOTER_ASIDE_LINK =
  "text-[12px] font-bold uppercase tracking-[0.14em] text-brand-muted no-underline transition-colors hover:text-brand-accent-strong";

/**
 * Pie — tipografía clara, redes y navegación en ritmo de marca.
 */
export function SiteFooter({ locale, navItems, footerCopy, contact }: SiteFooterProps) {
  const q = localeQuery(locale);
  const proposalHref = `/nuestra-propuesta${q}`;
  const flatNav = flattenNavItemsForFooter(navItems, locale).filter((x) => x.href !== proposalHref);

  return (
    <footer className="relative mt-auto border-t border-brand-border bg-gradient-to-b from-brand-surface/90 via-brand-bg to-brand-bg text-brand-text">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-accent/25 to-transparent" aria-hidden />
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_auto] lg:items-start lg:gap-16">
          <div className="space-y-8">
            <p className="font-heading text-xl font-semibold leading-snug tracking-tight text-brand-text sm:text-2xl">
              {withYouWordmark(footerCopy.tagline)}
            </p>
            <address className="max-w-md not-italic text-sm font-medium leading-relaxed text-brand-muted">{contact.addressLine}</address>
            <p className="text-sm text-brand-muted">
              {footerCopy.phoneLabel}{" "}
              <a href={contact.phoneHref} className={TEXT_LINK_INLINE}>
                {contact.phoneDisplay}
              </a>
            </p>
            <p className="text-sm text-brand-muted">
              <a href={contact.emailHref} className={TEXT_LINK_INLINE}>
                {contact.emailDisplay}
              </a>
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {MARKETING_SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-surface text-brand-muted ring-1 ring-brand-border/60 transition hover:bg-brand-accent hover:text-brand-white hover:ring-brand-accent"
                >
                  <span className="sr-only">{label}</span>
                  <Icon className={iconClasses()} />
                </a>
              ))}
            </div>
          </div>

          <nav className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-3 lg:flex-col lg:items-end lg:gap-4" aria-label="Pie">
            <Link href={proposalHref} className={FOOTER_ASIDE_LINK}>
              {footerCopy.proposalLinkLabel}
            </Link>
            <Link href={`/terminos${q}`} className={FOOTER_ASIDE_LINK}>
              {footerCopy.termsLinkLabel}
            </Link>
            <Link href={`/privacidad${q}`} className={FOOTER_ASIDE_LINK}>
              {footerCopy.privacyLinkLabel}
            </Link>
            {flatNav.map((item) => (
              <Link key={item.href} href={item.href} className={FOOTER_ASIDE_LINK}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-center gap-6 border-t border-brand-border/80 pt-10 text-center sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-4 sm:text-left">
          <p className="text-[11px] uppercase tracking-[0.16em] text-brand-subtle sm:justify-self-start">
            {withYouWordmark(`© ${new Date().getFullYear()} YOU Soluciones Inmobiliarias. ${footerCopy.copyright}`)}
          </p>
          <div className="order-first flex items-center gap-3 sm:order-none sm:justify-self-center">
            <Image
              src="/affiliations/gizp.png"
              width={256}
              height={256}
              sizes="48px"
              alt={footerCopy.affiliationName}
              className="h-12 w-12 shrink-0 object-contain"
            />
            <div className="text-left">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-subtle">
                {footerCopy.affiliationLabel}
              </p>
              <p className="mt-0.5 text-[13px] font-semibold leading-snug text-brand-text">{footerCopy.affiliationName}</p>
            </div>
          </div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-brand-muted sm:justify-self-end">CDMX · México</p>
        </div>

        <div className="border-t border-brand-border/60 pt-8 text-center">
          <p className="text-[11px] leading-relaxed text-brand-muted">
            {locale === "en" ? (
              <>
                Site developed by{" "}
                <a
                  href="https://www.codiva.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${TEXT_LINK_INLINE} font-semibold`}
                >
                  Codiva
                </a>
              </>
            ) : (
              <>
                Sitio desarrollado por{" "}
                <a
                  href="https://www.codiva.dev/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${TEXT_LINK_INLINE} font-semibold`}
                >
                  Codiva
                </a>
              </>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}

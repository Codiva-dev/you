"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";

import { iconClasses } from "@/components/icons/SocialIcons";
import { LangSwitcher, LangSwitcherFallback } from "@/components/layout/LangSwitcher";
import { MARKETING_MOBILE_MENU_HOST_ID } from "@/constants/marketing-mobile-menu-host";
import { MARKETING_SOCIAL_LINKS } from "@/constants/marketing-social";
import { HomeStickyTickerBar } from "@/components/home/HomeStickyTickerBar";
import { homePath, type NavItem } from "@/i18n/home";
import type { Locale } from "@/i18n/types";
import { canonicalHrefFromNavString, firstHashFragment } from "@/lib/browser-url";

interface SiteHeaderProps {
  locale: Locale;
  navItems: readonly NavItem[];
}

function parseNavHref(href: string): URL {
  return new URL(href, "https://yousoluciones.com");
}

function scrollToSectionHash(hash: string) {
  const id = firstHashFragment(hash);
  if (!id) return;
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior, block: "start" });
    });
  });
}

function MobileNavNested({
  items,
  depth,
  mobileLinkBase,
  mobileLinkActive,
  mobileLinkIdle,
  isChildActive,
  handleInPageNavClick,
}: {
  items: readonly NavItem[];
  depth: number;
  mobileLinkBase: string;
  mobileLinkActive: string;
  mobileLinkIdle: string;
  isChildActive: (child: NavItem) => boolean;
  handleInPageNavClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  return (
    <ul
      className={
        depth === 0
          ? "ml-2 space-y-0.5 border-l border-brand-border/45 pl-3"
          : "ml-2 mt-0.5 space-y-0.5 border-l border-brand-border/35 pl-3"
      }
    >
      {items.map((node) => {
        if (node.href) {
          const active = isChildActive(node);
          return (
            <li key={node.href}>
              <Link
                href={node.href}
                scroll={false}
                onClick={(e) => handleInPageNavClick(e, node.href!)}
                aria-current={active ? "page" : undefined}
                className={`${mobileLinkBase} ${active ? mobileLinkActive : mobileLinkIdle}`}
              >
                {node.label}
              </Link>
            </li>
          );
        }
        if (node.children?.length) {
          return (
            <li key={node.label} className="space-y-1 pb-0.5">
              <p className="px-3 pt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-subtle">{node.label}</p>
              <MobileNavNested
                items={node.children}
                depth={depth + 1}
                mobileLinkBase={mobileLinkBase}
                mobileLinkActive={mobileLinkActive}
                mobileLinkIdle={mobileLinkIdle}
                isChildActive={isChildActive}
                handleInPageNavClick={handleInPageNavClick}
              />
            </li>
          );
        }
        return null;
      })}
    </ul>
  );
}

function DesktopDropdownSections({
  items,
  isChildActive,
  handleInPageNavClick,
  stackLayout,
}: {
  items: readonly NavItem[];
  isChildActive: (child: NavItem) => boolean;
  handleInPageNavClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  /** Lista vertical (p. ej. Nosotros); si es falso, columnas para Real Estate + Construcción. */
  stackLayout: boolean;
}) {
  const linkClass = (subActive: boolean) =>
    `mx-1 block rounded-lg px-4 py-2.5 text-left text-[12px] font-bold uppercase tracking-[0.08em] no-underline transition-colors ${
      subActive ? "bg-brand-accent text-brand-white" : "text-brand-text hover:bg-brand-surface"
    }`;

  const outerClass = stackLayout
    ? "flex max-h-[min(70vh,520px)] min-w-[14rem] flex-col gap-1 overflow-y-auto px-2 py-2 sm:max-h-none sm:px-3 sm:py-3"
    : "flex max-h-[min(70vh,520px)] flex-col gap-4 overflow-y-auto px-2 py-2 sm:max-h-none sm:flex-row sm:gap-8 sm:overflow-visible sm:px-3 sm:py-3";

  return (
    <div className={outerClass}>
      {items.map((node) => {
        if (node.href) {
          const subActive = isChildActive(node);
          return (
            <div key={node.href} className={stackLayout ? "w-full shrink-0" : "min-w-[12rem] shrink-0"}>
              <Link
                role="menuitem"
                href={node.href}
                scroll={false}
                onClick={(e) => handleInPageNavClick(e, node.href!)}
                className={linkClass(subActive)}
              >
                {node.label}
              </Link>
            </div>
          );
        }
        if (node.children?.length) {
          return (
            <div key={node.label} className={stackLayout ? "w-full shrink-0" : "min-w-[12.5rem] shrink-0 sm:flex-1"}>
              <p className="mb-1.5 px-4 pt-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-subtle">{node.label}</p>
              <ul className="space-y-0.5" role="group">
                {node.children.map((leaf) => {
                  if (!leaf.href) return null;
                  const subActive = isChildActive(leaf);
                  return (
                    <li key={leaf.href} role="none">
                      <Link
                        role="menuitem"
                        href={leaf.href}
                        scroll={false}
                        onClick={(e) => handleInPageNavClick(e, leaf.href!)}
                        className={linkClass(subActive)}
                      >
                        {leaf.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}

/** Por encima de esto el nav puede ocultarse al bajar; histéresis suave con el umbral de “mostrar”. */
const SCROLL_TOP_SHOW_PX = 48;
const SCROLL_HIDE_BELOW_PX = 96;
const SCROLL_DELTA_PX = 16;
/**
 * Fixed header + spacer (altura medida) — pill nav desktop, drawer móvil; sin blur en barra.
 * Navbar y ticker son `position: fixed` por separado: al hacer scroll hacia abajo el nav se pliega (`-translate-y-full`)
 * y el ticker sube a `top: 0` para seguir visible. El nav (`z-40`) queda por encima del ticker (`z-30`) para los submenús.
 * Requiere que ningún ancestro del layout aplique `transform` a toda la página (p. ej. animación solo con opacidad en `page-transition-shell`).
 * Overlay en `#marketing-mobile-menu-host` (hermano del bloque `z-0`, z entre ticker y nav). Panel desde `top: nav`.
 */
export function SiteHeader({ locale, navItems }: SiteHeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileOverlayRoot, setMobileOverlayRoot] = useState<HTMLElement | null>(null);
  const navChromeRef = useRef<HTMLDivElement>(null);
  const tickerChromeRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);
  const scrollRaf = useRef<number | null>(null);
  /** Valores iniciales hasta el primer ResizeObserver: evita `top: 0` en el panel móvil (solapaba el navbar). */
  const [chromeHeights, setChromeHeights] = useState({ nav: 88, ticker: 54 });
  const [navHiddenByScroll, setNavHiddenByScroll] = useState(false);

  useLayoutEffect(() => {
    const navEl = navChromeRef.current;
    const tickEl = tickerChromeRef.current;
    const measure = () => {
      setChromeHeights({
        nav: navEl?.offsetHeight ?? 0,
        ticker: tickEl?.offsetHeight ?? 0,
      });
    };
    measure();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }
    const ro = new ResizeObserver(() => measure());
    if (navEl) ro.observe(navEl);
    if (tickEl) ro.observe(tickEl);
    return () => ro.disconnect();
  }, [pathname, mobileOpen]);

  const navBarHidden = navHiddenByScroll && !mobileOpen;
  const headerSpacerPx = navBarHidden ? chromeHeights.ticker : chromeHeights.nav + chromeHeights.ticker;
  const tickerTopPx = navBarHidden ? 0 : chromeHeights.nav;

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    setNavHiddenByScroll(false);
  }, [pathname]);

  /** Evita saltos de `dy` cuando cambia la altura del spacer (layout) sin gesto del usuario. */
  useEffect(() => {
    lastScrollY.current = window.scrollY;
  }, [headerSpacerPx]);

  useEffect(() => {
    if (mobileOpen) {
      setNavHiddenByScroll(false);
      return;
    }
    const onScroll = () => {
      if (scrollRaf.current != null) return;
      scrollRaf.current = window.requestAnimationFrame(() => {
        scrollRaf.current = null;
        const y = window.scrollY;
        const dy = y - lastScrollY.current;
        lastScrollY.current = y;
        if (y <= SCROLL_TOP_SHOW_PX) {
          setNavHiddenByScroll(false);
          return;
        }
        if (dy > SCROLL_DELTA_PX && y > SCROLL_HIDE_BELOW_PX) setNavHiddenByScroll(true);
        else if (dy < -SCROLL_DELTA_PX) setNavHiddenByScroll(false);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollRaf.current != null) window.cancelAnimationFrame(scrollRaf.current);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onResize = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  useLayoutEffect(() => {
    const el = document.getElementById(MARKETING_MOBILE_MENU_HOST_ID);
    setMobileOverlayRoot(el ?? document.body);
  }, [pathname]);

  function handleInPageNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (typeof window === "undefined") return;
    const dest = parseNavHref(href);
    const here = `${window.location.pathname}${window.location.search}`;
    const destLoc = `${dest.pathname}${dest.search}`;
    if (destLoc !== here) return;
    const fragment = firstHashFragment(dest.hash);
    if (!fragment) {
      setMobileOpen(false);
      return;
    }
    e.preventDefault();
    scrollToSectionHash(`#${fragment}`);
    window.history.pushState(window.history.state, "", canonicalHrefFromNavString(href));
    /** `pushState` no dispara `hashchange` en todos los navegadores; lo sintetizamos para anclas en la misma ruta. */
    window.dispatchEvent(new Event("hashchange"));
    setMobileOpen(false);
  }

  function pathMatchesNavPath(navPath: string, currentPath: string): boolean {
    if (navPath === "/contacto") return currentPath === "/contacto";
    if (navPath.startsWith("/propiedades")) return currentPath.startsWith("/propiedades");
    if (navPath === "/nosotros") return currentPath === "/nosotros" || currentPath.startsWith("/nosotros/");
    if (navPath === "/equipo") return currentPath === "/equipo" || currentPath.startsWith("/equipo/");
    if (navPath === "/construccion") return currentPath === "/construccion" || currentPath.startsWith("/construccion/");
    if (navPath === "/nuestra-propuesta") return currentPath.startsWith("/nuestra-propuesta");
    if (navPath.startsWith("/administracion")) return currentPath.startsWith("/administracion");
    if (navPath.startsWith("/brokeraje")) return currentPath.startsWith("/brokeraje");
    return currentPath === navPath;
  }

  function isNavItemActive(item: NavItem): boolean {
    if (item.href) {
      const u = parseNavHref(item.href);
      return pathMatchesNavPath(u.pathname, pathname);
    }
    if (item.children?.length) {
      return item.children.some((ch) => (ch.href ? isNavItemActive(ch) : false));
    }
    return false;
  }

  function isChildActive(child: NavItem): boolean {
    if (!child.href) return false;
    return isNavItemActive(child);
  }

  const desktopPillBase =
    "block rounded-full px-5 py-2.5 text-[13px] font-bold uppercase tracking-[0.1em] no-underline transition-all duration-200 ease-out motion-reduce:transition-none motion-reduce:transform-none";
  const desktopPillActive =
    "scale-[1.02] bg-brand-accent text-brand-white shadow-[0_2px_10px_rgba(26,30,97,0.32)] ring-1 ring-brand-accent/45";
  const desktopPillIdle =
    "text-brand-text hover:bg-brand-bg hover:text-brand-accent-strong hover:shadow-sm active:scale-[0.98]";

  const mobileLinkBase =
    "block rounded-md px-3 py-3 text-[13px] font-bold uppercase tracking-[0.12em] text-brand-text no-underline transition-colors duration-200 ease-out motion-reduce:transition-none";
  const mobileLinkActive = "bg-brand-accent/12 text-brand-accent-strong ring-1 ring-brand-accent/25";
  const mobileLinkIdle = "hover:bg-brand-surface hover:text-brand-accent-strong";

  const mobileNavPanel = (
    <div
      id="mobile-nav-panel"
      className={`absolute left-0 right-0 bottom-0 z-0 lg:hidden ${mobileOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      style={{ top: chromeHeights.nav }}
      aria-hidden={!mobileOpen}
    >
      <button
        type="button"
        className={`absolute inset-0 z-0 transition-opacity duration-300 ease-out motion-reduce:transition-none ${
          mobileOpen ? "bg-brand-text/35 opacity-100 backdrop-blur-[3px]" : "opacity-0"
        }`}
        tabIndex={mobileOpen ? 0 : -1}
        aria-label={locale === "en" ? "Close menu" : "Cerrar menú"}
        onClick={() => setMobileOpen(false)}
      />
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <div
          role="dialog"
          aria-modal="true"
          aria-label={locale === "en" ? "Main menu" : "Menú principal"}
          className={`absolute inset-x-0 top-0 flex max-h-full flex-col overflow-y-auto rounded-none border-0 border-b border-brand-border/70 bg-brand-bg/85 shadow-[0_10px_28px_-12px_rgba(47,46,46,0.18)] backdrop-blur-md transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${
            mobileOpen
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-full opacity-0"
          }`}
        >
          <nav
            className="px-4 pb-2 pt-4 sm:px-5 sm:pt-5"
            aria-label={locale === "en" ? "Mobile primary navigation" : "Navegación principal en móvil"}
          >
            <ul className="space-y-1">
              {navItems.map((item) => {
                if (item.children?.length) {
                  return (
                    <li key={item.label} className="space-y-1">
                      <p className="px-3 pt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-subtle">{item.label}</p>
                      <MobileNavNested
                        items={item.children}
                        depth={0}
                        mobileLinkBase={mobileLinkBase}
                        mobileLinkActive={mobileLinkActive}
                        mobileLinkIdle={mobileLinkIdle}
                        isChildActive={isChildActive}
                        handleInPageNavClick={handleInPageNavClick}
                      />
                    </li>
                  );
                }
                if (!item.href) return null;
                const active = isNavItemActive(item);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      scroll={false}
                      onClick={(e) => handleInPageNavClick(e, item.href!)}
                      aria-current={active ? "page" : undefined}
                      className={`${mobileLinkBase} ${active ? mobileLinkActive : mobileLinkIdle}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div
            className="border-t border-brand-border/35 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:px-5"
            role="group"
            aria-label={locale === "en" ? "Social media" : "Redes sociales"}
          >
            <div className="flex justify-center gap-3 sm:gap-4">
              {MARKETING_SOCIAL_LINKS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-surface/75 text-brand-muted ring-1 ring-brand-border/45 transition hover:bg-brand-accent hover:text-brand-white hover:ring-brand-accent"
                  aria-label={label}
                >
                  <Icon className={iconClasses("sm")} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const navSlideClass =
    navBarHidden
      ? "pointer-events-none -translate-y-full motion-reduce:translate-y-0 motion-reduce:pointer-events-auto"
      : "translate-y-0";

  return (
    <>
      <div className="shrink-0" style={{ height: headerSpacerPx }} aria-hidden />
      <div
        ref={navChromeRef}
        className={`fixed left-0 right-0 top-0 z-[40] border-b border-brand-border/70 bg-brand-bg/90 shadow-[0_4px_20px_-10px_rgba(47,46,46,0.09)] transition-transform duration-300 ease-out motion-reduce:transition-none ${navSlideClass}`}
      >
          <div className="relative mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-1 sm:px-5 lg:gap-5 lg:px-6 xl:max-w-5xl">
        <Link
          href={homePath(locale)}
          className="group flex shrink-0 items-center font-semibold tracking-tight text-brand-text"
        >
          <Image
            src="/logo-you-mark.png"
            width={256}
            height={256}
            sizes="(max-width: 640px) 96px, 112px"
            alt="YOU Soluciones Inmobiliarias"
            className="h-[72px] w-auto max-w-[5.5rem] object-contain object-left transition-opacity duration-200 group-hover:opacity-[0.92] sm:h-[88px] sm:max-w-[6.5rem]"
            priority
          />
        </Link>

        <nav
          className="hidden lg:flex lg:flex-1 lg:justify-center"
          aria-label={locale === "en" ? "Primary navigation" : "Navegación principal"}
        >
          <ul className="flex items-center gap-1 rounded-full bg-brand-surface/95 px-1 py-1 shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)] ring-1 ring-brand-border/55">
            {navItems.map((item) => {
              const active = isNavItemActive(item);
              const key = item.href ?? item.label;
              if (item.children?.length) {
                return (
                  <li key={key} className="group/drop relative">
                    <button
                      type="button"
                      className={`${desktopPillBase} flex cursor-default items-center gap-1 ${active ? desktopPillActive : desktopPillIdle}`}
                      aria-haspopup="true"
                      aria-expanded="false"
                    >
                      {item.label}
                      <span className="text-[9px] opacity-70" aria-hidden>
                        ▾
                      </span>
                    </button>
                    <ul
                      role="menu"
                      className={`pointer-events-none invisible absolute left-1/2 top-full z-[60] min-w-[16rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 pt-1 opacity-0 transition duration-150 group-focus-within/drop:pointer-events-auto group-focus-within/drop:visible group-focus-within/drop:opacity-100 group-hover/drop:pointer-events-auto group-hover/drop:visible group-hover/drop:opacity-100 motion-reduce:transition-none ${item.dropdownStackLinks ? "xl:min-w-[14rem]" : "xl:min-w-[28rem]"}`}
                    >
                      <li
                        className="rounded-xl border border-brand-border/80 bg-brand-bg shadow-[0_12px_40px_-16px_rgba(26,30,97,0.35)] ring-1 ring-brand-border/30"
                        role="presentation"
                      >
                        <DesktopDropdownSections
                          items={item.children}
                          isChildActive={isChildActive}
                          handleInPageNavClick={handleInPageNavClick}
                          stackLayout={Boolean(item.dropdownStackLinks)}
                        />
                      </li>
                    </ul>
                  </li>
                );
              }
              if (!item.href) return null;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    scroll={false}
                    onClick={(e) => handleInPageNavClick(e, item.href!)}
                    aria-current={active ? "page" : undefined}
                    className={`${desktopPillBase} ${active ? desktopPillActive : desktopPillIdle}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="hidden items-center gap-1 md:flex">
            {MARKETING_SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                title={label}
                className="group flex h-8 w-8 items-center justify-center rounded-full bg-brand-surface/90 text-brand-muted ring-1 ring-brand-border/55 transition hover:bg-brand-accent hover:text-brand-white hover:ring-brand-accent"
              >
                <span className="sr-only">{label}</span>
                <Icon className={iconClasses()} />
              </a>
            ))}
          </div>

          <Suspense fallback={<LangSwitcherFallback locale={locale} />}>
            <LangSwitcher locale={locale} />
          </Suspense>

          <button
            type="button"
            className="relative flex h-9 w-9 shrink-0 flex-col items-center justify-center gap-0.5 overflow-hidden rounded-md border border-brand-border/80 bg-brand-surface/90 text-brand-text lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen
                ? locale === "en"
                  ? "Close menu"
                  : "Cerrar menú"
                : locale === "en"
                  ? "Open menu"
                  : "Abrir menú"
            }
            onClick={() => setMobileOpen((o) => !o)}
          >
            <span
              className={`block h-[2px] w-[1.125rem] origin-center rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.34,1.2,0.55,1)] motion-reduce:transition-none ${
                mobileOpen ? "translate-y-[5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-[1.125rem] origin-center rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.34,1.2,0.55,1)] motion-reduce:transition-none ${
                mobileOpen ? "scale-x-0 opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-[1.125rem] origin-center rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.34,1.2,0.55,1)] motion-reduce:transition-none ${
                mobileOpen ? "-translate-y-[5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
          </div>
        </div>
      <div
        ref={tickerChromeRef}
        className="fixed left-0 right-0 z-[30] transition-[top] duration-300 ease-out motion-reduce:transition-none"
        style={{ top: tickerTopPx }}
      >
        <HomeStickyTickerBar />
      </div>
      {mobileOverlayRoot ? createPortal(mobileNavPanel, mobileOverlayRoot) : null}
    </>
  );
}

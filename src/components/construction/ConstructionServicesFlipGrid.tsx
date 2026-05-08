"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { ConstructionSectionHeader } from "@/components/construction/ConstructionSectionHeader";
import { firstHashFragment } from "@/lib/browser-url";
import type { ConstructionCopy } from "@/i18n/construction-page";
import type { Locale } from "@/i18n/types";

const FOCUS_RING =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent";

function readServiceHash(): string | null {
  if (typeof window === "undefined") return null;
  const raw = firstHashFragment(window.location.hash);
  if (!raw) return null;
  return raw;
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fn = () => setReduced(mq.matches);
    fn();
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, []);
  return reduced;
}

function TagList({ tags, variant }: { tags: readonly string[]; variant: "light" | "dark" }) {
  const chip =
    variant === "dark"
      ? "rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-medium text-brand-accent"
      : "rounded-full border border-brand-border bg-brand-surface px-2.5 py-1 text-[10px] font-medium text-brand-muted";
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span key={tag} className={chip}>
          {tag}
        </span>
      ))}
    </div>
  );
}

function replaceUrlPathSearchOnly() {
  if (typeof window === "undefined") return;
  const next = `${window.location.pathname}${window.location.search}`;
  window.history.replaceState(window.history.state, "", next);
}

export function ConstructionServicesFlipGrid({
  sectionIntro,
  sectionLabel,
  sectionTitle,
  services,
  locale,
}: {
  sectionIntro: string;
  sectionLabel: string;
  sectionTitle: string;
  services: ConstructionCopy["services"];
  locale: Locale;
}) {
  const ids = useMemo(() => new Set(services.items.map((i) => i.id)), [services.items]);
  const [openId, setOpenId] = useState<string | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const cardAriaLabel = useCallback(
    (title: string, expanded: boolean) => {
      if (locale === "en") {
        return expanded ? `${title} — click to return to summary` : `${title} — click to see full details`;
      }
      return expanded ? `${title} — pulsa para volver al resumen` : `${title} — pulsa para ver el detalle`;
    },
    [locale],
  );

  const syncFromHash = useCallback(() => {
    const h = readServiceHash();
    setOpenId(h && ids.has(h) ? h : null);
  }, [ids]);

  useEffect(() => {
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [syncFromHash]);

  /** Cierre: limpia hash (p. ej. ancla del menú) y estado. */
  function closeDetail() {
    setOpenId(null);
    replaceUrlPathSearchOnly();
  }

  /**
   * Clic en ficha: alterna reverso. No escribe hash (eso queda para el menú).
   * Si otra ficha está abierta, abre esta y limpia cualquier hash previo.
   */
  function handleCardActivate(serviceId: string) {
    if (openId === serviceId) {
      closeDetail();
      return;
    }
    replaceUrlPathSearchOnly();
    setOpenId(serviceId);
  }

  function onCardKeyDown(e: React.KeyboardEvent, serviceId: string) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleCardActivate(serviceId);
    }
  }

  return (
    <section
      id="servicios"
      className="scroll-mt-28 border-b border-brand-border bg-brand-surface py-16 sm:py-20"
      aria-labelledby="construction-services-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ConstructionSectionHeader
          id="construction-services-heading"
          label={sectionLabel}
          title={sectionTitle}
          intro={sectionIntro}
          marginClassName="mb-12"
        />

        <ul className="grid list-none gap-4 p-0 sm:grid-cols-2 xl:grid-cols-3">
          {services.items.map((item, index) => {
            const expanded = openId === item.id;
            const num = String(index + 1).padStart(2, "0");
            const interactiveSurface = `cursor-pointer select-none ${FOCUS_RING}`;

            if (reducedMotion) {
              return (
                <li key={item.id} id={item.id} className="scroll-mt-28">
                  <div
                    role="button"
                    tabIndex={0}
                    aria-expanded={expanded}
                    aria-label={cardAriaLabel(item.title, expanded)}
                    onClick={() => handleCardActivate(item.id)}
                    onKeyDown={(e) => onCardKeyDown(e, item.id)}
                    className={`rounded-sm border border-brand-border/80 bg-brand-bg p-6 shadow-sm ring-1 ring-brand-border/40 sm:p-8 ${interactiveSurface}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-heading text-lg font-semibold tracking-tight text-brand-text">{item.title}</h3>
                      <span className="shrink-0 font-heading text-4xl leading-none text-brand-border tabular-nums">{num}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">{item.body}</p>
                    {expanded ? <TagList tags={item.tags} variant="light" /> : null}
                  </div>
                </li>
              );
            }

            return (
              <li key={item.id} id={item.id} className="scroll-mt-28 bg-brand-bg p-1 [perspective:1200px]">
                <div
                  className={`relative min-h-[280px] w-full transition-transform duration-700 ease-out [transform-style:preserve-3d] lg:min-h-[300px] ${
                    expanded ? "[transform:rotateY(180deg)]" : ""
                  }`}
                >
                  <div
                    role="button"
                    tabIndex={expanded ? -1 : 0}
                    aria-expanded={expanded}
                    aria-label={cardAriaLabel(item.title, false)}
                    aria-hidden={expanded}
                    onClick={() => handleCardActivate(item.id)}
                    onKeyDown={(e) => !expanded && onCardKeyDown(e, item.id)}
                    className={`absolute inset-0 flex flex-col bg-brand-bg p-7 [backface-visibility:hidden] [transform:rotateY(0deg)] lg:p-9 ${interactiveSurface}`}
                  >
                    <p className="ml-auto font-heading text-5xl leading-none text-brand-border tabular-nums">{num}</p>
                    <h3 className="clear-both -mt-2 font-heading text-lg font-semibold tracking-tight text-brand-text">{item.title}</h3>
                    <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-brand-muted sm:text-base">{item.body}</p>
                  </div>

                  <div
                    role="button"
                    tabIndex={expanded ? 0 : -1}
                    aria-expanded={expanded}
                    aria-label={cardAriaLabel(item.title, true)}
                    aria-hidden={!expanded}
                    onClick={() => handleCardActivate(item.id)}
                    onKeyDown={(e) => expanded && onCardKeyDown(e, item.id)}
                    className={`absolute inset-0 flex flex-col overflow-hidden bg-brand-accent-strong p-7 text-brand-white lg:p-9 [backface-visibility:hidden] [transform:rotateY(180deg)] ${interactiveSurface}`}
                  >
                    <h3 className="font-heading text-lg font-semibold text-white">{item.title}</h3>
                    <div className="mt-4 flex-1 overflow-y-auto pr-1 text-sm leading-relaxed text-white/85 sm:text-[15px]">
                      <p>{item.body}</p>
                      <TagList tags={item.tags} variant="dark" />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

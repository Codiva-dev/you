"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ConstructionSectionHeader } from "@/components/construction/ConstructionSectionHeader";
import { firstHashFragment } from "@/lib/browser-url";
import type { ConstructionCopy } from "@/i18n/construction-page";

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

function replaceUrlHash(id: string) {
  if (typeof window === "undefined") return;
  const next = `${window.location.pathname}${window.location.search}#${id}`;
  window.history.replaceState(window.history.state, "", next);
}

export function ConstructionServicesFlipGrid({
  sectionIntro,
  sectionLabel,
  sectionTitle,
  services,
}: {
  sectionIntro: string;
  sectionLabel: string;
  sectionTitle: string;
  services: ConstructionCopy["services"];
}) {
  const ids = useMemo(() => new Set(services.items.map((i) => i.id)), [services.items]);
  const [openId, setOpenId] = useState<string | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const syncFromHash = useCallback(() => {
    const h = readServiceHash();
    setOpenId(h && ids.has(h) ? h : null);
  }, [ids]);

  useEffect(() => {
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [syncFromHash]);

  useEffect(() => {
    if (!openId) return;
    const id = window.requestAnimationFrame(() => closeBtnRef.current?.focus());
    return () => window.cancelAnimationFrame(id);
  }, [openId]);

  function openDetail(serviceId: string) {
    setOpenId(serviceId);
    replaceUrlHash(serviceId);
    window.requestAnimationFrame(() => {
      document.getElementById(serviceId)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  /** Cierra solo con estado en la tarjeta; limpia el fragmento para no reabrir al refrescar. */
  function closeDetail() {
    setOpenId(null);
    replaceUrlPathSearchOnly();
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
            const detailBtnClass = `mt-auto inline-flex pt-6 text-left text-sm font-semibold text-brand-accent underline decoration-brand-accent/40 underline-offset-4 transition hover:decoration-brand-accent ${FOCUS_RING}`;

            if (reducedMotion) {
              return (
                <li
                  key={item.id}
                  id={item.id}
                  className="scroll-mt-28 rounded-sm border border-brand-border/80 bg-brand-bg p-6 shadow-sm ring-1 ring-brand-border/40 sm:p-8"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-heading text-lg font-semibold tracking-tight text-brand-text">{item.title}</h3>
                    <span className="shrink-0 font-heading text-4xl leading-none text-brand-border tabular-nums">{num}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">{item.body}</p>
                  {expanded ? (
                    <>
                      <TagList tags={item.tags} variant="light" />
                      <button
                        type="button"
                        ref={expanded ? closeBtnRef : undefined}
                        onClick={closeDetail}
                        className={`mt-6 inline-flex items-center justify-center rounded-sm border border-brand-border bg-brand-bg px-6 py-2.5 text-sm font-semibold text-brand-text transition hover:bg-brand-surface ${FOCUS_RING}`}
                      >
                        {services.flipCloseLabel}
                      </button>
                    </>
                  ) : (
                    <button type="button" onClick={() => openDetail(item.id)} className={detailBtnClass}>
                      {services.flipDetailCta}
                    </button>
                  )}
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
                    className="absolute inset-0 flex flex-col bg-brand-bg p-7 [backface-visibility:hidden] [transform:rotateY(0deg)] lg:p-9"
                    aria-hidden={expanded}
                  >
                    <p className="ml-auto font-heading text-5xl leading-none text-brand-border tabular-nums">{num}</p>
                    <h3 className="clear-both -mt-2 font-heading text-lg font-semibold tracking-tight text-brand-text">{item.title}</h3>
                    <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-brand-muted sm:text-base">{item.body}</p>
                    <button type="button" onClick={() => openDetail(item.id)} className={detailBtnClass}>
                      {services.flipDetailCta}
                    </button>
                  </div>

                  <div
                    className="absolute inset-0 flex flex-col overflow-hidden bg-brand-accent-strong p-7 text-brand-white lg:p-9 [backface-visibility:hidden] [transform:rotateY(180deg)]"
                    aria-hidden={!expanded}
                  >
                    <h3 className="font-heading text-lg font-semibold text-white">{item.title}</h3>
                    <div className="mt-4 flex-1 overflow-y-auto pr-1 text-sm leading-relaxed text-white/85 sm:text-[15px]">
                      <p>{item.body}</p>
                      <TagList tags={item.tags} variant="dark" />
                    </div>
                    <button
                      type="button"
                      ref={expanded ? closeBtnRef : undefined}
                      onClick={closeDetail}
                      className={`mt-4 shrink-0 self-start rounded-sm border border-white/35 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/55 hover:bg-white/10 ${FOCUS_RING}`}
                    >
                      {services.flipCloseLabel}
                    </button>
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

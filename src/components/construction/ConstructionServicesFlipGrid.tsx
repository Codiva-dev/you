"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { firstHashFragment } from "@/lib/browser-url";
import type { ConstructionCopy } from "@/i18n/construction-page";

function readServiceHash(): string | null {
  if (typeof window === "undefined") return null;
  const raw = firstHashFragment(window.location.hash);
  return raw || null;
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
  const [flippedId, setFlippedId] = useState<string | null>(null);

  const syncFromHash = useCallback(() => {
    const h = readServiceHash();
    setFlippedId(h && ids.has(h) ? h : null);
  }, [ids]);

  useEffect(() => {
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [syncFromHash]);

  function closeFlip() {
    setFlippedId(null);
    if (typeof window === "undefined") return;
    const path = window.location.pathname;
    const search = window.location.search;
    window.history.replaceState(window.history.state, "", `${path}${search}#servicios`);
  }

  return (
    <section id="servicios" className="scroll-mt-28 border-b border-brand-border bg-brand-surface/60 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div>
            <p className="mb-4 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-brand-accent">
              <span className="h-px w-6 bg-brand-accent" aria-hidden />
              {sectionLabel}
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-brand-text sm:text-4xl">{sectionTitle}</h2>
          </div>
          <p className="max-w-lg text-sm leading-relaxed text-brand-muted lg:text-[15px]">{sectionIntro}</p>
        </div>

        <div className="grid gap-px bg-brand-border ring-1 ring-brand-border sm:grid-cols-2 xl:grid-cols-3">
          {services.items.map((item, index) => {
            const flipped = flippedId === item.id;
            return (
              <div
                key={item.id}
                id={item.id}
                className="scroll-mt-28 bg-brand-bg p-1 [perspective:1200px]"
              >
                <div
                  className={`relative min-h-[280px] w-full transition-transform duration-700 ease-out motion-reduce:transition-none [transform-style:preserve-3d] lg:min-h-[300px] ${
                    flipped ? "[transform:rotateY(180deg)]" : ""
                  }`}
                >
                  {/* Frente */}
                  <div
                    className="absolute inset-0 flex flex-col bg-brand-bg p-7 lg:p-9 [backface-visibility:hidden] [transform:rotateY(0deg)]"
                    aria-hidden={flipped}
                  >
                    <p className="ml-auto font-heading text-5xl leading-none text-brand-border">{String(index + 1).padStart(2, "0")}</p>
                    <h3 className="clear-both -mt-2 font-heading text-lg font-semibold text-brand-text">{item.title}</h3>
                    <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-brand-muted">{item.body}</p>
                  </div>

                  {/* Reverso — detalle */}
                  <div
                    className="absolute inset-0 flex flex-col overflow-hidden bg-brand-accent-strong p-7 text-brand-white lg:p-9 [backface-visibility:hidden] [transform:rotateY(180deg)]"
                    aria-hidden={!flipped}
                  >
                    <h3 className="font-heading text-lg font-semibold text-white">{item.title}</h3>
                    <div className="mt-4 flex-1 overflow-y-auto pr-1 text-sm leading-relaxed text-white/80">
                      <p>{item.body}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[10px] font-medium text-brand-accent"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={closeFlip}
                      className="mt-4 shrink-0 self-start rounded-full border border-white/30 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.1em] text-white transition hover:border-white/60 hover:bg-white/10"
                    >
                      {services.flipCloseLabel}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

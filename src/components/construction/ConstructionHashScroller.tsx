"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { firstHashFragment } from "@/lib/browser-url";

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
  /** Doble rAF: el DOM y estilos (p. ej. tarjeta volteada por hash) deben estar listos antes del scroll. */
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior, block: "start" });
    });
  });
}

/**
 * En `/construccion`, al cargar o al cambiar el hash (menú u otra ancla), desplaza suavemente al bloque.
 * Los enlaces del nav usan `scroll={false}`; aquí centralizamos el scroll.
 */
export function ConstructionHashScroller() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/construccion" && !pathname.startsWith("/construccion/")) return;

    function run() {
      const id = firstHashFragment(window.location.hash);
      if (!id) return;
      scrollToId(id);
    }

    run();
    window.addEventListener("hashchange", run);
    return () => window.removeEventListener("hashchange", run);
  }, [pathname]);

  return null;
}

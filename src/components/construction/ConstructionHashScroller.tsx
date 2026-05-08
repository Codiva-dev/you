"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { firstHashFragment } from "@/lib/browser-url";

/** Al llegar desde otra ruta con `#ancla`, hace scroll al bloque (los `Link` del nav usan `scroll={false}`). */
export function ConstructionHashScroller() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/construccion") return;
    const id = firstHashFragment(window.location.hash);
    if (!id) return;
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, [pathname]);

  return null;
}

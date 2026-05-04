import type { ReactNode } from "react";

/**
 * Se remonta en cada navegación — entrada suave (solo opacidad).
 * Evitar `transform` aquí: anularía el anclaje al viewport de `position: fixed` del header/ticker.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-transition-shell flex flex-1 flex-col">{children}</div>;
}

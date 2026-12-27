"use client";

import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";

/**
 * Bij navigatie schuift een donker doek met gouden rand weg van de nieuwe pagina.
 * Puur CSS en zonder View Transitions API: die kon in WebKit de navigatie ophouden.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const path = usePathname();
  const [last, setLast] = useState(path);
  const [turns, setTurns] = useState(0);
  if (path !== last) { setLast(path); setTurns(turns + 1); }
  return (
    <>
      {turns > 0 && <div key={turns} className="wipe no-print" aria-hidden data-testid="wipe" />}
      <main id="inhoud" tabIndex={-1} className="outline-none">{children}</main>
    </>
  );
}

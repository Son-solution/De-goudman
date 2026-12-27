"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { site } from "@/content/site";
import { getConsent, subscribeConsent } from "@/lib/consent";

const message = "Hallo De Goudman, ik heb een vraag over het verkopen van ";
const waHref = `${site.whatsapp}?text=${encodeURIComponent(message)}`;

/** Officiële vorm van het WhatsApp-logo, in één pad. */
function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden focusable="false">
      <path fill="currentColor" d="M16.04 3C9.02 3 3.3 8.7 3.3 15.72c0 2.24.59 4.43 1.7 6.36L3.2 28.8l6.88-1.8a12.7 12.7 0 0 0 5.96 1.5h.01c7.02 0 12.74-5.7 12.74-12.72C28.79 8.7 23.07 3 16.04 3Zm0 23.3h-.01c-1.9 0-3.76-.51-5.39-1.47l-.39-.23-4.08 1.07 1.09-3.98-.25-.41a10.55 10.55 0 0 1-1.62-5.6c0-5.84 4.76-10.59 10.65-10.59a10.6 10.6 0 0 1 10.63 10.6c0 5.84-4.77 10.6-10.63 10.6Zm5.83-7.93c-.32-.16-1.89-.93-2.18-1.04-.29-.1-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58a9.62 9.62 0 0 1-1.78-2.2c-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.72-.98-2.36-.26-.62-.52-.53-.72-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.14 3.08 1.3 3.3.16.21 2.25 3.42 5.44 4.8.76.33 1.36.52 1.82.67.77.24 1.46.2 2.01.12.61-.09 1.89-.77 2.15-1.51.27-.75.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

/**
 * Vaste knoppen rechtsonder: WhatsApp en terug naar boven.
 * Wijken voor de cookiemelding en de introductie, en blijven binnen de veilige zone van telefoons.
 */
export function FloatingActions() {
  const consent = useSyncExternalStore(subscribeConsent, () => getConsent() !== null, () => true);
  const [reopened, setReopened] = useState(false);
  const [up, setUp] = useState(false);
  const ring = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const open = () => setReopened(true);
    const closed = () => setReopened(false);
    addEventListener("dg-consent-open", open);
    addEventListener("dg-consent-change", closed);
    return () => { removeEventListener("dg-consent-open", open); removeEventListener("dg-consent-change", closed); };
  }, []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, scrollY / max) : 0;
      ring.current?.style.setProperty("stroke-dashoffset", String(1 - p));
      setUp(scrollY > innerHeight * 1.2);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);

  const toTop = () => {
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
    // Toetsenbordgebruikers beginnen weer bovenaan de inhoud
    document.getElementById("inhoud")?.focus({ preventScroll: true });
  };

  return (
    <div className="fab no-print" data-away={!consent || reopened || undefined}>
      <button type="button" onClick={toTop} className="fab-top" data-on={up || undefined} tabIndex={up ? 0 : -1} aria-hidden={!up} aria-label="Terug naar boven">
        <svg viewBox="0 0 48 48" className="fab-ring" aria-hidden><circle cx="24" cy="24" r="22.5" pathLength={1} /><circle ref={ring} cx="24" cy="24" r="22.5" pathLength={1} className="fab-ring-on" /></svg>
        <ArrowUp aria-hidden size={18} strokeWidth={1.6} />
      </button>
      <a href={waHref} target="_blank" rel="noopener noreferrer" className="fab-wa" aria-label="Stel uw vraag via WhatsApp (opent in een nieuw venster)">
        <span className="fab-wa-label" aria-hidden><span className="block text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-champagne">WhatsApp</span><span className="block whitespace-nowrap text-[0.98rem]">Stel uw vraag</span></span>
        <span className="fab-wa-icon"><WhatsAppGlyph className="size-[1.6rem]" /></span>
      </a>
    </div>
  );
}

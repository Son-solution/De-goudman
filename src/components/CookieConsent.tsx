"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { getConsent, openConsent, setConsent, subscribeConsent } from "@/lib/consent";

export function CookieConsent() {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, () => null);
  const [prefs, setPrefs] = useState(false);
  const [forced, setForced] = useState(false);
  const [media, setMedia] = useState(false);
  const box = useRef<HTMLElement>(null);
  const back = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const open = () => { back.current = document.activeElement as HTMLElement; setMedia(getConsent()?.media ?? false); setPrefs(true); setForced(true); requestAnimationFrame(() => box.current?.focus()); };
    addEventListener("dg-consent-open", open);
    return () => removeEventListener("dg-consent-open", open);
  }, []);

  // Staat al in de HTML, zodat de melding meteen verschijnt. Is de keuze eerder gemaakt, dan verbergt CSS hem voor het eerste beeld.
  if (consent && !forced) return null;
  const save = (v: boolean) => { setConsent(v); setForced(false); setPrefs(false); back.current?.focus(); };

  return (
    <section ref={box} tabIndex={-1} aria-label="Cookievoorkeuren" data-testid="consent" data-forced={forced || undefined} className="consent no-print fixed inset-x-0 bottom-0 z-[60] max-h-[85dvh] overflow-y-auto rounded-t-menu border border-ivory/15 bg-charcoal/95 p-6 text-ivory shadow-[0_-20px_60px_rgb(0_0_0/.5)] outline-none backdrop-blur-xl sm:bottom-4 sm:left-auto sm:right-4 sm:w-[29rem] sm:rounded-menu">
      <h2 className="t-3">Uw privacy</h2>
      <p className="mt-3 text-[1rem] leading-relaxed text-mist">
        Wij bewaren alleen wat nodig is om de site te laten werken. De kaart van Google Maps laden we pas als u dat goedvindt, omdat Google daarbij cookies kan plaatsen. <Link href="/privacyverklaring/" className="link text-ivory">Privacybeleid</Link>
      </p>
      {prefs && (
        <fieldset className="mt-5 border-t border-ivory/15">
          <legend className="sr-only">Kies per categorie</legend>
          <div className="flex items-start gap-4 border-b border-ivory/15 py-4">
            <input id="c-func" type="checkbox" checked disabled className="mt-1 size-5 accent-gold" />
            <label htmlFor="c-func"><strong className="font-semibold">Functioneel</strong><span className="block text-[0.95rem] text-mist">Altijd actief. Onthoudt uw keuzes voor privacy en animaties.</span></label>
          </div>
          <div className="flex items-start gap-4 py-4">
            <input id="c-media" type="checkbox" checked={media} onChange={(e) => setMedia(e.target.checked)} className="mt-1 size-5 accent-gold" />
            <label htmlFor="c-media"><strong className="font-semibold">Externe inhoud</strong><span className="block text-[0.95rem] text-mist">Kaarten van Google Maps op onze locatiepagina&apos;s.</span></label>
          </div>
        </fieldset>
      )}
      <div className="mt-5 grid grid-cols-2 gap-3">
        <button type="button" className="btn btn-line !min-h-12 !px-3" onClick={() => save(false)}>Weigeren</button>
        <button type="button" className="btn btn-line !min-h-12 !px-3" onClick={() => save(true)}>Accepteren</button>
        {prefs
          ? <button type="button" className="btn btn-gold col-span-2 !min-h-12" onClick={() => save(media)}>Voorkeuren opslaan</button>
          : <button type="button" className="col-span-2 min-h-11 underline decoration-gold underline-offset-4" onClick={() => setPrefs(true)}>Voorkeuren aanpassen</button>}
      </div>
    </section>
  );
}
export function CookieButton({ className }: { className?: string }) {
  return <button type="button" className={className} onClick={openConsent}>Cookievoorkeuren</button>;
}

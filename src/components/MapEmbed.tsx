"use client";

import { MapPin } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { getConsent, setConsent, subscribeConsent } from "@/lib/consent";

/** Google Maps verschijnt pas na toestemming; tot die tijd blijft alleen de routelink staan. */
export function MapEmbed({ src, title, address, route }: { src: string; title: string; address: string; route: string }) {
  const consent = useSyncExternalStore(subscribeConsent, getConsent, () => null);
  const [once, setOnce] = useState(false);
  if (consent?.media || once)
    return <iframe src={src} title={title} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-full min-h-[26rem] w-full border-0 grayscale-[.35]" />;
  return (
    <div className="flex h-full min-h-[26rem] flex-col items-start justify-end gap-5 bg-graphite p-7 text-ivory lg:p-10" data-ambient>
      <svg viewBox="0 0 600 260" aria-hidden className="pointer-events-none mb-auto w-full" fill="none" stroke="var(--color-gold)" strokeWidth="1">
        <g opacity=".45"><path d="M0 190C120 170 180 60 330 80S520 180 600 120" /><path d="M60 0C90 90 240 140 250 260M420 0C400 90 470 190 460 260M0 60C160 40 260 200 600 210" /></g>
        <path className="trace" pathLength={1} d="M0 190C120 170 180 60 330 80S520 180 600 120" strokeWidth="2.4" stroke="var(--color-champagne)" />
        <g transform="translate(330 80)"><circle r="6" fill="var(--color-gold)" /><circle className="twinkle" r="24" /></g>
      </svg>
      <p className="t-3">{address}</p>
      <p className="max-w-md text-mist">De kaart komt van Google Maps. Bij het laden kan Google cookies plaatsen en uw IP-adres ontvangen.</p>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn btn-gold" onClick={() => { setOnce(true); }}>Kaart één keer tonen</button>
        <button type="button" className="btn btn-line" onClick={() => setConsent(true)}>Altijd toestaan</button>
      </div>
      <a className="link inline-flex min-h-11 items-center gap-2" href={route} target="_blank" rel="noopener noreferrer"><MapPin aria-hidden size={17} />Open de route in Google Maps</a>
    </div>
  );
}

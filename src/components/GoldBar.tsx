"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Draaiende goudbaar in 3D op sterke apparaten; elders hetzelfde beeld als foto. */
export function GoldBar() {
  const host = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const ok = matchMedia("(min-width: 64rem) and (hover: hover)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches && (navigator.hardwareConcurrency ?? 4) >= 4;
    if (!ok && !location.search.includes("bar3d")) return;
    let stop: (() => void) | undefined;
    let gone = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      import("@/lib/gold-bar").then(({ mountGoldBar }) => { if (gone) return; stop = mountGoldBar(el, () => setLive(true)); }).catch(() => {});
    }, { rootMargin: "300px" });
    io.observe(el);
    return () => { gone = true; io.disconnect(); stop?.(); };
  }, []);

  return (
    <div ref={host} className="relative aspect-[5/4] w-full" data-live={live}>
      <div className={`absolute inset-0 transition-opacity duration-1000 ${live ? "opacity-0" : "opacity-100"}`}>
        <Image src="/images/goudbaar-dg.webp" alt="Illustratie van een goudbaar met het logo van De Goudman" fill sizes="(min-width: 64rem) 50vw, 100vw" className="object-contain" />
        {/* Studiolicht dat over het metaal glijdt, precies binnen de vorm van de baar */}
        <div className="bar-sheen" aria-hidden />
      </div>
    </div>
  );
}

"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ImageKey } from "@/content/images";
import { getPaused, setPaused, subscribePaused } from "@/lib/motion";
import { KeyLight } from "./Ambient";
import { FULL, Pic } from "./Pic";

export type Slide = { image: ImageKey; label: string; pos?: string };

/**
 * Beelden die elke zeven seconden wisselen, ook als de bezoeker niets doet.
 * Een schuine snede met een gouden lichtrand onthult het volgende beeld terwijl de camera terugveert.
 * Op desktop schuiven de beelden licht tegen de muis in en volgt een zachte lichtvlek de cursor.
 */
export function HeroStage({ slides, sizes = FULL, controls = true }: { slides: Slide[]; sizes?: string; controls?: boolean }) {
  const [s, setS] = useState({ on: 0, prev: -1, n: 0 });
  const [ready, setReady] = useState(false);
  const paused = useSyncExternalStore(subscribePaused, getPaused, () => false);
  const stage = useRef<HTMLDivElement>(null);
  const go = (i: number) => setS((c) => (c.on === i ? c : { on: i, prev: c.on, n: c.n + 1 }));

  useEffect(() => {
    // De overige beelden pas laden nadat het eerste beeld staat.
    const t = setTimeout(() => setReady(true), 2500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let t: ReturnType<typeof setTimeout>;
    const plan = () => { clearTimeout(t); if (!document.hidden) t = setTimeout(() => setS((c) => ({ on: (c.on + 1) % slides.length, prev: c.on, n: c.n + 1 })), 7000); };
    plan();
    document.addEventListener("visibilitychange", plan);
    return () => { clearTimeout(t); document.removeEventListener("visibilitychange", plan); };
  }, [s.on, paused, slides.length]);

  // Diepte op de muis: zet --mx en --my (-1 tot 1) op de sectie en dempt de beweging.
  useEffect(() => {
    const host = stage.current?.closest("section");
    if (!host || !matchMedia("(hover: hover) and (pointer: fine) and (min-width: 64rem)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const step = () => {
      x += (tx - x) * 0.06; y += (ty - y) * 0.06;
      host.style.setProperty("--mx", x.toFixed(4)); host.style.setProperty("--my", y.toFixed(4));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(step) : 0;
    };
    const move = (e: PointerEvent) => {
      if (getPaused()) return;
      tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1;
      if (!raf) raf = requestAnimationFrame(step);
    };
    const leave = () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(step); };
    host.addEventListener("pointermove", move, { passive: true });
    host.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(raf); host.removeEventListener("pointermove", move); host.removeEventListener("pointerleave", leave); };
  }, []);

  const state = (i: number) => (i === s.on ? "on" : i === s.prev ? "prev" : "off");

  return (
    <>
      <div ref={stage} className="hero-stage" data-hero-stage data-testid="hero-stage" data-active={s.on}>
        <div className="hero-depth">
          {slides.map((sl, i) => (
            <div key={sl.image} className="slide" data-state={state(i)} data-enter={i === s.on && s.n > 0 ? "" : undefined} aria-hidden={i !== s.on}>
              {(i === 0 || ready || i === s.on) && (
                <div className="slide-zoom"><div className={`absolute inset-0 ${i % 2 ? "drift-2" : "drift"}`}><Pic name={sl.image} sizes={sizes} priority={i === 0} pos={sl.pos} /></div></div>
              )}
            </div>
          ))}
          {s.n > 0 && <span key={`w${s.n}`} className="blade wide" aria-hidden />}
          {s.n > 0 && <span key={`b${s.n}`} className="blade" aria-hidden />}
          <KeyLight delay={-6} />
          <div className="sheen absolute inset-0 overflow-hidden" aria-hidden />
        </div>
        <div className="hero-spot" aria-hidden />
      </div>
      {controls && (
        <div className="absolute inset-x-0 bottom-0 z-10">
          <div className="wrap flex items-end gap-4 pb-5 pl-20 pr-20 lg:pb-8 lg:pl-(--gutter) lg:pr-[calc(var(--gutter)+3.5rem)]">
            <div role="group" aria-label="Beelden in de kop" className="ml-auto flex w-full max-w-3xl gap-2 lg:w-[56%] lg:gap-4">
              {slides.map((sl, i) => (
                <button key={sl.image} type="button" onClick={() => go(i)} aria-label={`Toon beeld: ${sl.label}`} aria-current={i === s.on} className="group min-h-11 flex-1 pt-3 text-left text-[0.95rem]">
                  <span className="relative block h-[2px] overflow-hidden rounded-full bg-ivory/25">{i === s.on && <span key={`${s.n}-${paused}`} className="progress absolute inset-0 block bg-gradient-to-r from-gold to-champagne" />}</span>
                  <span className={`mt-2.5 hidden transition-colors lg:block ${i === s.on ? "text-ivory" : "text-ivory/70 group-hover:text-ivory"}`}>{sl.label}</span>
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setPaused(!paused)} aria-pressed={paused} className="hidden size-11 items-center justify-center rounded-btn border border-ivory/15 text-ivory/80 transition-colors hover:border-gold hover:text-ivory motion-reduce:hidden lg:flex">
              {paused ? <Play aria-hidden size={16} /> : <Pause aria-hidden size={16} />}<span className="sr-only">Pauzeer de wisselende beelden</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}

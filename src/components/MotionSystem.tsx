"use client";

import { Pause, Play } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { getPaused, setPaused, subscribePaused } from "@/lib/motion";

/**
 * Eén plek voor alle beweging:
 * 1. doorlopende animaties: secties met [data-ambient] krijgen .is-live zolang ze in beeld zijn;
 * 2. scrollanimaties: GSAP ScrollTrigger op [data-reveal], [data-mask] en [data-parallax];
 * 3. interactie: magnetische knoppen.
 */
export function MotionSystem() {
  const path = usePathname();

  useEffect(() => {
    // Pas na de eerste meting gaat het pauzeren buiten beeld aan (html[data-io], zie globals.css)
    const io = new IntersectionObserver((es) => { es.forEach((e) => e.target.classList.toggle("is-live", e.isIntersecting)); document.documentElement.setAttribute("data-io", ""); }, { rootMargin: "80px 0px" });
    const seen = new WeakSet<Element>();
    const scan = () => document.querySelectorAll("[data-ambient]").forEach((el) => { if (!seen.has(el)) { seen.add(el); io.observe(el); } });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    const vis = () => document.documentElement.toggleAttribute("data-hidden", document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => { io.disconnect(); mo.disconnect(); document.documentElement.removeAttribute("data-io"); document.removeEventListener("visibilitychange", vis); };
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let revert: (() => void) | undefined;
    let dead = false;
    const start = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        const below = (el: Element) => el.getBoundingClientRect().top > innerHeight * 0.92;
        document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
          if (!below(el)) return;
          const kids = el.dataset.reveal === "stagger" ? Array.from(el.children) : [el];
          gsap.from(kids, { y: 34, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.09, clearProps: "all", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
        });
        document.querySelectorAll<HTMLElement>("[data-mask]").forEach((el) => {
          if (!below(el)) return;
          const r = getComputedStyle(el).borderRadius || "0px";
          gsap.fromTo(el, { clipPath: `inset(100% 0% 0% 0% round ${r})` }, { clipPath: `inset(0% 0% 0% 0% round ${r})`, duration: 1.35, ease: "power4.inOut", clearProps: "clipPath", scrollTrigger: { trigger: el.parentElement ?? el, start: "top 86%", once: true } });
        });
        if (matchMedia("(min-width: 64rem)").matches)
          document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
            const d = Number(el.dataset.parallax) || 50;
            gsap.fromTo(el, { y: d }, { y: -d, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 } });
          });
      });
      const onLoad = () => ScrollTrigger.refresh();
      addEventListener("load", onLoad);
      revert = () => { removeEventListener("load", onLoad); ctx.revert(); };
    };
    // Pas starten als de pagina staat: beweging mag het laden niet vertragen.
    const id = "requestIdleCallback" in window ? requestIdleCallback(start, { timeout: 900 }) : setTimeout(start, 250);
    return () => { dead = true; if ("cancelIdleCallback" in window) cancelIdleCallback(id as number); else clearTimeout(id); revert?.(); };
  }, [path]);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let el: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      const t = (e.target as Element).closest?.<HTMLElement>("[data-magnetic]") ?? null;
      if (el && el !== t) { el.style.transition = "transform .7s cubic-bezier(.22,.8,.2,1), background-color .4s, border-color .4s"; el.style.transform = ""; }
      el = t;
      if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.transition = "transform .15s linear, background-color .4s, border-color .4s";
      t.style.transform = `translate(${((e.clientX - r.left) / r.width - 0.5) * 9}px, ${((e.clientY - r.top) / r.height - 0.5) * 9}px)`;
    };
    document.addEventListener("pointermove", move, { passive: true });
    return () => document.removeEventListener("pointermove", move);
  }, []);

  return null;
}

export function MotionToggle() {
  const paused = useSyncExternalStore(subscribePaused, getPaused, () => false);
  return (
    <button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)} className="no-print fixed bottom-4 left-4 z-40 flex size-12 items-center justify-center rounded-btn border border-ivory/25 bg-obsidian/80 text-ivory shadow-[0_10px_30px_-10px_rgb(0_0_0/.7)] backdrop-blur-md transition-colors hover:border-gold motion-reduce:hidden" title={paused ? "Animaties hervatten" : "Animaties pauzeren"}>
      {paused ? <Play aria-hidden size={17} strokeWidth={1.6} /> : <Pause aria-hidden size={17} strokeWidth={1.6} />}
      <span className="sr-only">Animaties pauzeren</span>
    </button>
  );
}

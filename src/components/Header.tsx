"use client";

import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from "motion/react";
import { ChevronDown, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";

type Item = { href: string; label: string };
type Props = {
  services: (Item & { children: Item[] })[];
  locations: (Item & { note: string })[];
  pages: Item[];
};

export function Header({ services, locations, pages }: Props) {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState<null | "verkopen" | "locatie">(null);
  const [menu, setMenu] = useState(false);
  const [lastPath, setLastPath] = useState(path);
  const burger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  if (path !== lastPath) {
    setLastPath(path);
    setOpen(null);
    setMenu(false);
  }

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (menu) burger.current?.focus();
        if (open) nav.current?.querySelector<HTMLButtonElement>(`[data-trigger="${open}"]`)?.focus();
        setOpen(null);
        setMenu(false);
      }
      if (e.key === "Tab" && menu && panel.current && burger.current) {
        const f = [burger.current, ...panel.current.querySelectorAll<HTMLElement>("a, button, summary")].filter((el) => el.offsetParent !== null);
        const i = f.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    };
    const outside = (e: PointerEvent) => { if (open && !nav.current?.contains(e.target as Node)) setOpen(null); };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    document.documentElement.style.overflow = menu ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
      document.documentElement.style.overflow = "";
    };
  }, [menu, open]);

  const hover = (id: typeof open) => ({
    onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType === "mouse") { clearTimeout(closeTimer.current); setOpen(id); } },
    onPointerLeave: (e: React.PointerEvent) => { if (e.pointerType === "mouse") closeTimer.current = setTimeout(() => setOpen(null), 180); },
    onBlur: (e: React.FocusEvent) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen((o) => (o === id && e.relatedTarget ? null : o)); },
  });
  const current = (href: string) => (path === href ? ("page" as const) : undefined);
  const dark = solid || menu || open !== null;

  return (
    <header className="fixed inset-x-0 top-0 z-50 text-ivory">
      <div aria-hidden className={`absolute inset-0 -z-10 bg-obsidian/92 backdrop-blur-xl backdrop-saturate-150 transition-opacity duration-500 ${dark ? "opacity-100" : "opacity-0"}`} />
      <span aria-hidden className={`rule !absolute inset-x-0 bottom-0 transition-opacity duration-500 ${solid && !menu && open === null ? "opacity-100" : "opacity-0"}`} style={{ "--d": "1s" } as React.CSSProperties} />
      <div aria-hidden className={`absolute inset-x-0 top-0 -z-20 h-36 bg-gradient-to-b from-black/75 to-transparent transition-opacity duration-500 ${dark ? "opacity-0" : "opacity-100"}`} />
      <div className={`wrap flex items-center justify-between gap-6 transition-[height] duration-500 ${solid ? "h-[4.5rem]" : "h-[5.5rem]"}`}>
        <Link href="/" className="brand-link block shrink-0 py-2" aria-label="De Goudman, naar de homepage">
          <Logo className={`w-auto transition-[height] duration-500 ${solid ? "h-11 max-[359px]:h-10" : "h-13 max-[359px]:h-10"}`} />
        </Link>

        <nav ref={nav} aria-label="Hoofdmenu" className="hidden items-stretch gap-6 self-stretch text-[1.0rem] xl:gap-9 lg:flex">
          <div className={`flex items-center ${open === "verkopen" ? "nav-open" : ""}`} {...hover("verkopen")}>
            <Link href="/edelmetalen-verkopen/" className="nav-link py-3" aria-current={current("/edelmetalen-verkopen/")}>Verkopen</Link>
            <button type="button" data-trigger="verkopen" className="-mr-3 p-3" aria-expanded={open === "verkopen"} aria-controls="menu-verkopen" aria-label="Toon alle inkoopdiensten" onClick={() => setOpen(open === "verkopen" ? null : "verkopen")}>
              <ChevronDown aria-hidden size={16} strokeWidth={1.6} className={`transition-transform duration-500 ${open === "verkopen" ? "rotate-180" : ""}`} />
            </button>
            <div id="menu-verkopen" className="nav-panel absolute inset-x-0 top-full px-(--gutter) pt-2">
              <div className="menu-card mx-auto grid max-w-[calc(100rem-2*var(--gutter))] grid-cols-6 gap-8 p-10">
                {services.map((s) => (
                  <div key={s.href}>
                    <Link href={s.href} className="nav-link inline-block pb-1 font-serif text-2xl hover:text-champagne" aria-current={current(s.href)}>{s.label}</Link>
                    <ul className="mt-3">
                      {s.children.map((c) => (
                        <li key={c.href}><Link href={c.href} aria-current={current(c.href)} className="-mx-2.5 block rounded-[0.6rem] px-2.5 py-1.5 text-mist transition-[color,background-color,translate] duration-300 hover:translate-x-1 hover:bg-white/5 hover:text-ivory aria-[current=page]:text-gold">{c.label}</Link></li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className={`relative flex items-center ${open === "locatie" ? "nav-open" : ""}`} {...hover("locatie")}>
            <Link href="/locatie/" className="nav-link py-3" aria-current={current("/locatie/")}>Locatie</Link>
            <button type="button" data-trigger="locatie" className="-mr-3 p-3" aria-expanded={open === "locatie"} aria-controls="menu-locatie" aria-label="Toon locaties" onClick={() => setOpen(open === "locatie" ? null : "locatie")}>
              <ChevronDown aria-hidden size={16} strokeWidth={1.6} className={`transition-transform duration-500 ${open === "locatie" ? "rotate-180" : ""}`} />
            </button>
            <ul id="menu-locatie" className="nav-panel menu-card absolute -left-7 top-[calc(100%+0.5rem)] w-80 p-2.5">
              {locations.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} aria-current={current(l.href)} className="block rounded-[0.7rem] px-4 py-3 transition-colors hover:bg-white/6">
                    <span className="block font-serif text-2xl">{l.label}</span>
                    <span className="text-[0.95rem] text-mist">{l.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {pages.map((p) => (
            <Link key={p.href} href={p.href} className="nav-link flex items-center" aria-current={current(p.href)}><span className="py-3">{p.label}</span></Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="tel:+31591547900" className="btn btn-gold !min-h-12 !px-4 text-[0.98rem] sm:!px-5" style={{ "--d": "5s" } as React.CSSProperties}>
            <Phone aria-hidden strokeWidth={1.7} className="ico-phone" /><span className="hidden sm:inline lg:hidden xl:inline">Bel 0591 547 900</span><span className="whitespace-nowrap max-[359px]:sr-only sm:hidden lg:inline xl:hidden">Bel ons</span>
          </a>
          <button ref={burger} type="button" className="relative -mr-3 size-13 lg:hidden" aria-expanded={menu} aria-controls="mobiel-menu" aria-label={menu ? "Menu sluiten" : "Menu openen"} onClick={() => setMenu(!menu)}>
            <span aria-hidden className={`absolute left-3 right-3 h-px bg-current transition-all duration-500 ${menu ? "top-1/2 rotate-45" : "top-[42%]"}`} />
            <span aria-hidden className={`absolute left-3 right-3 h-px bg-current transition-all duration-500 ${menu ? "top-1/2 -rotate-45" : "top-[58%]"}`} />
          </button>
        </div>
      </div>

      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <AnimatePresence>
            {menu && (
              <m.div
                ref={panel}
                id="mobiel-menu"
                className="no-bar absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-ivory/10 bg-obsidian lg:hidden"
                initial={{ clipPath: "inset(0 0 100% 0)" }}
                animate={{ clipPath: "inset(0 0 0% 0)", transition: { duration: 0.6, ease: [0.22, 0.8, 0.2, 1] } }}
                exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.35, ease: "easeIn" } }}
              >
                <m.nav aria-label="Mobiel menu" className="wrap pb-16 pt-4" initial="hide" animate="show" variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } } }}>
                  {[
                    ...services.map((s) => (
                      <details key={s.href} name="mobiel" className="border-b border-ivory/15">
                        <summary className="flex min-h-15 items-center justify-between py-3 font-serif text-[1.75rem] leading-tight">{s.label}<span className="plus text-gold" /></summary>
                        <ul className="pb-4">
                          <li><Link href={s.href} className="block py-2.5 text-champagne">Alles over {s.label.toLowerCase()} verkopen</Link></li>
                          {s.children.map((c) => <li key={c.href}><Link href={c.href} className="block py-2.5 text-mist">{c.label}</Link></li>)}
                        </ul>
                      </details>
                    )),
                    <details key="loc" name="mobiel" className="border-b border-ivory/15">
                      <summary className="flex min-h-15 items-center justify-between py-3 font-serif text-[1.75rem] leading-tight">Locatie<span className="plus text-gold" /></summary>
                      <ul className="pb-4">
                        <li><Link href="/locatie/" className="block py-2.5 text-champagne">Alle locaties en openingstijden</Link></li>
                        {locations.map((l) => <li key={l.href}><Link href={l.href} className="block py-2.5">{l.label} <span className="block text-[0.95rem] text-mist">{l.note}</span></Link></li>)}
                      </ul>
                    </details>,
                    <ul key="pages" className="grid grid-cols-2 gap-x-6 pt-6">
                      {[{ href: "/", label: "Home" }, { href: "/edelmetalen-verkopen/", label: "Overzicht" }, ...pages].map((p) => (
                        <li key={p.href}><Link href={p.href} className="block py-2.5 text-[1.1rem]" aria-current={current(p.href)}>{p.label}</Link></li>
                      ))}
                    </ul>,
                  ].map((el) => (
                    <m.div key={el.key} variants={{ hide: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 0.8, 0.2, 1] } } }}>{el}</m.div>
                  ))}
                </m.nav>
              </m.div>
            )}
          </AnimatePresence>
        </MotionConfig>
      </LazyMotion>
    </header>
  );
}

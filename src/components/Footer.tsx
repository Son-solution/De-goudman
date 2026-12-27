import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { cityRegions } from "@/content/cities";
import { infoNav, legalNav, serviceNav } from "@/content/navigation";
import { branches, site } from "@/content/site";
import { CookieButton } from "./CookieConsent";
import { Logo } from "./Logo";

const a = "inline-block py-1.5 text-mist transition-colors hover:text-ivory";
const Fb = () => <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden><path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21z" /></svg>;
const Ig = () => <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><rect x="3.5" y="3.5" width="17" height="17" rx="4.6" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r=".8" fill="currentColor" /></svg>;

export function Footer() {
  return (
    <footer className="dark relative overflow-clip pb-24 pt-20 lg:pb-10 lg:pt-28" data-ambient>
      <span className="rule !absolute inset-x-0 top-0" />
      <div className="aura" aria-hidden />
      <div className="wrap relative">
        <div className="grid gap-x-12 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="sheen relative inline-block overflow-hidden" aria-label="De Goudman, naar de homepage"><Logo className="h-20 w-auto" /></Link>
            <p className="mt-7 max-w-sm text-mist">Inkoop van goud, zilver, platina, horloges, diamanten en verzamelingen. Meer dan 20 jaar ervaring, met een winkel in Emmen en op maandag een inkooppunt in Coevorden.</p>
            <div className="mt-6 flex gap-2">
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="De Goudman op Facebook" className="grid size-12 place-items-center rounded-btn border border-ivory/20 bg-white/[.03] transition-[color,border-color,background-color,translate] duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold/10 hover:text-gold"><Fb /></a>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="De Goudman op Instagram" className="grid size-12 place-items-center rounded-btn border border-ivory/20 bg-white/[.03] transition-[color,border-color,background-color,translate] duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold/10 hover:text-gold"><Ig /></a>
            </div>
          </div>

          {Object.values(branches).map((b) => (
            <address key={b.id} className="not-italic rounded-card border border-ivory/8 bg-white/[.02] p-6 sm:max-w-md lg:col-span-4 lg:p-7">
              <h2 className="t-3"><Link href={b.path} className="hover:text-champagne">{b.city}</Link></h2>
              <p className="mt-4 flex gap-3 text-mist"><MapPin aria-hidden size={18} strokeWidth={1.5} className="mt-1.5 shrink-0 text-gold" /><span>{b.place}<br />{b.street}{b.postal && <><br />{b.postal} {b.city}</>}</span></p>
              <a href={b.phoneHref} className="mt-2 flex min-h-11 items-center gap-3 hover:text-champagne"><Phone aria-hidden size={18} strokeWidth={1.5} className="text-gold" />{b.phone}</a>
              {b.id === "emmen" && <a href={`mailto:${site.email}`} className="flex min-h-11 items-center gap-3 hover:text-champagne"><Mail aria-hidden size={18} strokeWidth={1.5} className="text-gold" />{site.email}</a>}
              <dl className="mt-3 text-[1rem] text-mist">
                {b.hours.map((h) => <div key={h.days + h.time} className="flex justify-between gap-4 border-t border-ivory/12 py-2"><dt>{h.days}</dt><dd className="text-right">{h.time}{h.note && <span className="block">{h.note}</span>}</dd></div>)}
              </dl>
            </address>
          ))}
        </div>

        <div className="mt-16 grid gap-x-12 gap-y-12 lg:grid-cols-12">
          <nav aria-label="Wat wij kopen" className="lg:col-span-9">
            <h2 className="t-3">Wat wij kopen</h2>
            <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 xl:grid-cols-6">
              {serviceNav.map((s) => (
                <div key={s.href}>
                  <Link href={s.href} className="inline-block py-1.5 font-semibold hover:text-champagne">{s.label}</Link>
                  <ul>{s.children.map((c) => <li key={c.href}><Link href={c.href} className={a}>{c.label}</Link></li>)}</ul>
                </div>
              ))}
            </div>
          </nav>
          <nav aria-label="Meer informatie" className="lg:col-span-3">
            <h2 className="t-3">Meer informatie</h2>
            <ul className="mt-5">{[...infoNav, ...legalNav].map((l) => <li key={l.href}><Link href={l.href} className={a}>{l.label}</Link></li>)}<li><CookieButton className={`${a} text-left`} /></li></ul>
          </nav>
        </div>

        <nav aria-label="Goud verkopen in uw regio" className="mt-14">
          <span className="rule" />
          <details className="group" data-testid="footer-regio">
            <summary className="flex min-h-18 items-center justify-between gap-6 py-4"><span className="t-3 font-serif">Goud verkopen in uw regio</span><span className="plus text-gold" /></summary>
            <div className="grid gap-10 pb-10 pt-3 lg:grid-cols-2">
              {cityRegions.map((r) => (
                <div key={r.region}>
                  <h3 className="font-sans text-[1.05rem] font-semibold tracking-normal">{r.region}</h3>
                  <ul className="mt-3 grid grid-cols-1 gap-x-8 min-[400px]:grid-cols-2 sm:grid-cols-3">
                    {r.cities.map((c) => <li key={c.slug}><Link href={c.path} className={a}>{c.name}</Link></li>)}
                  </ul>
                </div>
              ))}
            </div>
            <p className="pb-8"><Link href="/goud-verkopen-in-uw-regio/" className="link">Bekijk alle plaatsen en reisinformatie</Link></p>
          </details>
          <span className="rule" />
        </nav>

        <p className="flex flex-wrap justify-between gap-x-8 gap-y-2 pt-8 text-[0.95rem] text-mist"><span>Copyright © {new Date().getFullYear()} De Goudman</span><span>Created by {site.builder}</span></p>
      </div>
    </footer>
  );
}

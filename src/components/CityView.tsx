import Link from "next/link";
import { getCity, type CityPage } from "@/content/cities";
import { branches } from "@/content/site";
import { getService } from "@/content/services";
import { serviceLd } from "@/lib/seo";
import { Flare, Lines } from "./Ambient";
import { Breadcrumbs } from "./Breadcrumbs";
import { Button } from "./Button";
import { Faq } from "./Faq";
import { JsonLd } from "./JsonLd";
import { Pic } from "./Pic";
import { Rich } from "./Rich";
import { ContactSection, Hours, RelatedServices } from "./Sections";

/** Echte ligging van de plaats ten opzichte van beide adressen, uit de coördinaten. */
function RouteMap({ c }: { c: CityPage }) {
  const pts = { stad: c.geo, emmen: [52.785, 6.8976], coevorden: [52.661, 6.7405] } as const;
  const lat = Object.values(pts).map((p) => p[0]), lon = Object.values(pts).map((p) => p[1]);
  const midLat = (Math.min(...lat) + Math.max(...lat)) / 2, midLon = (Math.min(...lon) + Math.max(...lon)) / 2;
  const kx = Math.cos((52.8 * Math.PI) / 180);
  const scale = Math.min(330 / Math.max((Math.max(...lon) - Math.min(...lon)) * kx, 0.05), 300 / Math.max(Math.max(...lat) - Math.min(...lat), 0.05));
  const at = (p: readonly number[]) => ({ x: Math.round(300 + (p[1] - midLon) * kx * scale), y: Math.round(250 - (p[0] - midLat) * scale) });
  const s = at(pts.stad), near = at(pts[c.nearest]), other = at(pts[c.nearest === "emmen" ? "coevorden" : "emmen"]);
  const bend = `Q${(s.x + near.x) / 2 + (near.y - s.y) * 0.16} ${(s.y + near.y) / 2 - (near.x - s.x) * 0.16}`;
  const label = (p: { x: number; y: number }, t: string, sub: string) => {
    const right = p.x < 330;
    return <g transform={`translate(${p.x + (right ? 18 : -18)} ${p.y})`} textAnchor={right ? "start" : "end"}><text y="4" fontFamily="var(--font-serif)" fontSize="25" fill="currentColor">{t}</text><text y="25" fontSize="15" fill="var(--color-mist)">{sub}</text></g>;
  };
  return (
    <svg viewBox="0 0 600 500" className="h-auto w-full overflow-visible" role="img" aria-label={`${c.name} ligt hemelsbreed ${c.km.emmen} kilometer van Emmen en ${c.km.coevorden} kilometer van Coevorden`}>
      <g fill="none" stroke="var(--color-gold)">
        {[70, 140, 210, 280].map((r) => <circle key={r} cx={near.x} cy={near.y} r={r} opacity={0.34 - r / 1100} />)}
        <circle className="twinkle" cx={near.x} cy={near.y} r="34" strokeWidth="1.5" />
        <path d={`M${s.x} ${s.y}L${other.x} ${other.y}`} strokeDasharray="2 7" opacity=".55" />
        <path d={`M${s.x} ${s.y}${bend} ${near.x} ${near.y}`} strokeWidth="1.4" opacity=".6" />
        <path className="trace" pathLength={1} d={`M${s.x} ${s.y}${bend} ${near.x} ${near.y}`} strokeWidth="3" stroke="var(--color-champagne)" />
      </g>
      <circle cx={s.x} cy={s.y} r="7" fill="var(--color-ivory)" /><circle cx={near.x} cy={near.y} r="8" fill="var(--color-gold)" /><circle cx={other.x} cy={other.y} r="5" fill="var(--color-gold)" />
      <text x={s.x} y={s.y + (s.y < near.y ? -20 : 40)} textAnchor="middle" fontFamily="var(--font-serif)" fontSize="31" fill="currentColor">{c.name}</text>
      {(["emmen", "coevorden"] as const).map((k) => <g key={k}>{label(at(pts[k]), branches[k].city, `${c.km[k]} km hemelsbreed`)}</g>)}
    </svg>
  );
}

export function CityView({ c }: { c: CityPage }) {
  const b = branches[c.nearest];
  const first = getService(c.services[0]);
  return (
    <>
      <JsonLd data={serviceLd(`Goud verkopen vanuit ${c.name}`, c.description, c.path, [c.name])} />
      <section className="dark relative overflow-clip pb-16 pt-32 lg:flex lg:min-h-[min(94svh,58rem)] lg:items-center lg:pt-36" data-ambient>
        <div className="aura" aria-hidden />
        <Lines variant="rise" />
        <Flare y="62%" delay={4} />
        <div className="wrap relative grid items-center gap-x-14 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Breadcrumbs items={[{ name: "Uw regio", path: "/goud-verkopen-in-uw-regio/" }, { name: c.name, path: c.path }]} className="settle mb-7" />
            <h1 className="t-1"><span className="line"><span>{c.h1}</span></span></h1>
            <p className="lead settle mt-7 max-w-[38rem]">{c.lead}</p>
            <div className="ctas settle mt-9 flex flex-wrap gap-3">
              <Button href={b.path}>Bekijk {c.nearest === "emmen" ? "de winkel in Emmen" : "het inkooppunt in Coevorden"}</Button>
              <Button href={b.mapsRoute} variant="line" icon="none">Plan uw route</Button>
            </div>
          </div>
          <div className="settle lg:col-span-6"><RouteMap c={c} /></div>
        </div>
      </section>

      <section className="sec light" data-ambient data-tone={first.tone}>
        <div className="wrap grid gap-x-20 gap-y-14 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-7">
            {c.sections.map((s) => (
              <div key={s.h} data-reveal><h2 className="t-2">{s.h}</h2><div className="prose mt-6 max-w-[62ch]">{s.p.map((p) => <p key={p.slice(0, 30)}><Rich text={p} /></p>)}</div></div>
            ))}
          </div>
          <div className="lg:col-span-5"><div className="layer lg:sticky lg:top-32"><div className="frame sheen aspect-[4/3] rounded-stage lg:aspect-[4/5]" data-mask><div className="drift absolute inset-0"><Pic name={first.images[0]} sizes="(min-width: 64rem) 40vw, 100vw" /></div></div></div></div>
        </div>
      </section>

      <section className="sec coal" data-ambient>
        <div className="wrap grid gap-x-20 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="t-2" data-reveal>Zo komt u bij ons vanuit {c.name}</h2>
            <ul className="mt-10" data-reveal="stagger">
              {c.travel.map((t, i) => (
                <li key={t.n}><span className="rule" style={{ "--d": `${i * -2}s` } as React.CSSProperties} /><div className="grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[13rem_1fr]"><h3 className="t-3">{t.n}</h3><p className="muted"><Rich text={t.d} /></p></div></li>
              ))}
            </ul>
          </div>
          <div className="panel self-start lg:col-span-5">
            <h2 className="t-3">{b.place}, {b.city}</h2>
            <p className="muted mb-5 mt-2">{b.street}{b.postal && `, ${b.postal} ${b.city}`}</p>
            <Hours b={b} />
            <p className="border-t border-ivory/15 pt-4"><a className="link inline-block py-2" href={b.phoneHref}>{b.phone}</a></p>
          </div>
        </div>
      </section>

      <RelatedServices paths={c.services} title={`Wat u vanuit ${c.name} kunt meenemen`} />
      <Faq items={c.faqs} title={`Vragen uit ${c.name}`} />
      <ContactSection title={`Een vraag vanuit ${c.name}?`} intro={`Laat uw gegevens achter, dan bellen wij u terug. Wij vertellen u ook welk adres vanuit ${c.name} het handigst is. Liever direct iemand spreken? Bel of stuur een bericht via WhatsApp.`} />

      <nav className="dark py-16" aria-label="Plaatsen in de buurt" data-ambient>
        <div className="wrap">
          <h2 className="t-3">In de buurt van {c.name}</h2>
          <ul className="mt-5 flex flex-wrap gap-x-10 gap-y-2">
            {c.nearby.map((n) => { const x = getCity(n); return <li key={n}><Link href={x.path} className="link inline-block py-2">Goud verkopen vanuit {x.name}</Link></li>; })}
            <li><Link href="/goud-verkopen-in-uw-regio/" className="link inline-block py-2">Alle plaatsen</Link></li>
          </ul>
        </div>
      </nav>
    </>
  );
}

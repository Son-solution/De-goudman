import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { Visit } from "@/components/Sections";
import { cities, cityRegions } from "@/content/cities";
import { branches } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Goud verkopen in uw regio: Zuidoost-Drenthe en omgeving | De Goudman",
  description: "Woont u in de omgeving van Emmen, Coevorden of Hardenberg? Bekijk per plaats hoe u De Goudman bereikt om goud, zilver of sieraden te verkopen.",
  path: "/goud-verkopen-in-uw-regio/",
});

const lon = (v: number) => (v - 6.33) * 1000, lat = (v: number) => (53.02 - v) * 1650;

/** Naamplaatsing waar dorpen dicht op elkaar liggen. */
const side: Record<string, "l" | "b" | "t"> = { "nieuw-amsterdam": "l", erica: "b", klazienaveen: "b", zwartemeer: "t", schoonebeek: "b", schoonoord: "l", sleen: "l", "emmer-compascuum": "t", hoogeveen: "b", dalen: "l" };
const place = { r: { x: 9, y: 5, textAnchor: "start" }, l: { x: -9, y: 5, textAnchor: "end" }, b: { x: 0, y: 21, textAnchor: "middle" }, t: { x: 0, y: -11, textAnchor: "middle" } } as const;

/** Kaart op basis van de echte coördinaten. */
function RegionMap() {
  const hubs = [{ ...branches.emmen, at: [52.785, 6.8976] }, { ...branches.coevorden, at: [52.661, 6.7405] }];
  return (
    <svg viewBox="0 0 860 860" className="h-auto w-full" aria-hidden>
      <g fill="none" stroke="var(--color-gold)">
        {hubs.map((h) => [60, 130, 200].map((r, i) => <circle key={h.id + r} cx={lon(h.at[1])} cy={lat(h.at[0])} r={r} opacity={0.3 - i * 0.08} />))}
        {cities.map((c, i) => {
          const h = hubs.find((x) => x.id === c.nearest)!;
          const d = `M${lon(c.geo[1])} ${lat(c.geo[0])}L${lon(h.at[1])} ${lat(h.at[0])}`;
          return <g key={c.slug}><path d={d} opacity=".22" /><path d={d} className="trace" pathLength={1} stroke="var(--color-champagne)" strokeWidth="1.6" style={{ "--d": `${i * -0.7}s` } as React.CSSProperties} /></g>;
        })}
      </g>
      {cities.map((c) => <g key={c.slug} transform={`translate(${lon(c.geo[1])} ${lat(c.geo[0])})`}><circle r="4" fill="var(--color-ivory)" /><text {...place[side[c.slug] ?? "r"]} fontSize="16" fill="var(--color-mist)">{c.name}</text></g>)}
      {hubs.map((h) => <g key={h.id} transform={`translate(${lon(h.at[1])} ${lat(h.at[0])})`}><circle className="twinkle" r="30" fill="none" stroke="var(--color-gold)" /><circle r="9" fill="var(--color-gold)" /><text x={h.id === "emmen" ? 17 : -17} y="9" textAnchor={h.id === "emmen" ? "start" : "end"} fontSize="31" fontFamily="var(--font-serif)" fill="var(--color-ivory)">{h.city}</text></g>)}
    </svg>
  );
}

export default function Page() {
  return (
    <>
      <section className="dark relative overflow-clip pb-16 pt-32 lg:pt-40" data-ambient>
        <div className="aura" aria-hidden />
        <div className="wrap relative grid items-center gap-x-10 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Breadcrumbs items={[{ name: "Uw regio", path: "/goud-verkopen-in-uw-regio/" }]} className="settle mb-7" />
            <h1 className="t-1"><span className="line"><span>Goud verkopen in uw regio</span></span></h1>
            <p className="lead settle mt-7">Wij hebben één winkel, in Emmen, en één inkooppunt, op maandag in Coevorden. In de andere plaatsen hebben we geen vestiging. Wel leest u hier per plaats hoe u ons het handigst bereikt.</p>
          </div>
          <div className="settle lg:col-span-7"><RegionMap /></div>
        </div>
      </section>
      <section className="sec light" data-ambient>
        <div className="wrap space-y-16">
          {cityRegions.map((r) => (
            <div key={r.region} className="grid gap-x-20 gap-y-6 lg:grid-cols-12">
              <div className="lg:col-span-4"><h2 className="t-2" data-reveal>{r.region}</h2><p className="muted mt-4">{r.region.startsWith("Emmen") ? "In en rond de gemeente Emmen, tot aan Ter Apel en Stadskanaal." : "In de gemeente Coevorden, met Hoogeveen en het Vechtdal."}</p></div>
              <ul className="grid gap-x-12 sm:grid-cols-2 lg:col-span-8">
                {r.cities.map((c) => (
                  <li key={c.slug} className="border-t border-black/15"><Link href={c.path} className="group flex items-baseline justify-between gap-4 py-4"><span className="t-3 font-serif transition-colors group-hover:text-bronze">{c.name}</span><span className="muted shrink-0">{c.km[c.nearest]} km van {branches[c.nearest].city}</span></Link></li>
                ))}
              </ul>
            </div>
          ))}
          <p className="muted">Afstanden zijn hemelsbreed, gemeten tot het dichtstbijzijnde adres van De Goudman.</p>
        </div>
      </section>
      <Visit />
      <Faq items={[
        { q: "Mijn dorp staat er niet bij. Kan ik toch komen?", a: "Natuurlijk. Iedereen is welkom, waar u ook woont. Deze pagina's zijn alleen bedoeld om u op weg te helpen." },
        { q: "Hebben jullie vestigingen in al deze plaatsen?", a: "Nee. Onze winkel staat in [Emmen](/locatie/emmen/) en op maandag zijn we in [Coevorden](/locatie/coevorden/)." },
        { q: "Komen jullie ook bij mensen thuis in de regio?", a: "Desgewenst wel, op afspraak. Bel ons met uw woonplaats, dan bespreken we wat mogelijk is. Zie ook [taxatie aan huis](/taxatie-aan-huis/)." },
        { q: "Welk adres is voor mij het handigst?", a: "Kijk op de pagina van uw plaats. Daar staat de afstand tot beide adressen en hoe u er met bus, trein of auto komt." },
      ]} title="Vragen over de regio" />
    </>
  );
}

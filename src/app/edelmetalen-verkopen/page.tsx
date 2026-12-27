import Link from "next/link";
import { Button } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { Pic } from "@/components/Pic";
import { ContactSection, PageHero, Visit } from "@/components/Sections";
import { homeRows } from "@/content/home";
import { childrenOf } from "@/content/services";
import type { QA } from "@/content/types";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Edelmetalen verkopen in Emmen en Coevorden | De Goudman",
  description: "Goud, zilver, platina, horloges, diamanten of een verzameling verkopen? Bekijk alles wat De Goudman koopt en hoe de gratis analyse en taxatie verloopt.",
  path: "/edelmetalen-verkopen/",
});

const faqs: QA[] = [
  { q: "Kan ik goud en zilver tegelijk laten bekijken?", a: "Ja. Neem alles gerust in één keer mee. We sorteren per metaal en per gehalte en bespreken elk onderdeel apart met u." },
  { q: "Moet ik mijn sieraden eerst schoonmaken?", a: "Nee, liever niet. Bij munten en antieke stukken kan poetsen zelfs waarde kosten. Laat alles zoals het is." },
  { q: "Kopen jullie ook verzilverd bestek?", a: "Dat hangt af van de staat en de hoeveelheid. Op de pagina over [verzilverd bestek](/zilver/verzilverd-verkopen/) leest u hoe u het verschil met massief zilver ziet." },
  { q: "Wat doen jullie met merksieraden?", a: "Een bekend merk of een bijzondere maker kan extra waarde hebben. Zulke stukken beoordelen we apart van de metaalwaarde." },
  { q: "Zijn er dingen die jullie niet kopen?", a: "Gewone modesieraden zonder edelmetaal hebben voor ons geen inkoopwaarde. Twijfelt u, neem het dan toch mee. We kijken het kosteloos met u na." },
  { q: "Kan ik ook alleen laten taxeren?", a: "Ja, een taxatie is vrijblijvend. U hoeft niets te verkopen." },
  { q: "Hoe word ik betaald?", a: "Direct na uw akkoord. Tot en met € 2.999,99 kan dat contant, vanaf € 3.000 maken wij het bedrag over." },
  { q: "Kan het ook per post?", a: "Neem dan eerst contact met ons op, zodat we de verzending met u kunnen doorspreken. Meer staat op de pagina [inkoop per post](/inkoop-per-post/)." },
];

export default function Page() {
  return (
    <>
      <PageHero title="Sieraden verkopen? Wij kopen ze." lead="En niet alleen sieraden. Ook baren, munten, bestek, horloges, losse diamanten en complete verzamelingen. Wij analyseren en taxeren uw edelmetalen kosteloos." image="kettingen" crumbs={[{ name: "Verkopen", path: "/edelmetalen-verkopen/" }]}>
        <Button href="/contact/">Maak een afspraak</Button>
        <Button href="/werkwijze/" variant="line">Zo werkt het</Button>
      </PageHero>
      {homeRows.map((r, i) => (
        <section key={r.href} className={`sec ${i % 2 ? "dark" : "light"} !py-[clamp(3.5rem,7vw,7rem)]`} data-ambient data-tone={r.href.slice(1, -1)}>
          {i % 2 === 1 && <div className="aura" aria-hidden />}
          <div className="wrap relative grid items-center gap-x-20 gap-y-9 lg:grid-cols-12">
            <div className={`layer lg:col-span-6 ${i % 2 ? "lg:order-2" : "flip"}`}><Link href={r.href} className="frame sheen group block aspect-[3/2] rounded-stage" data-mask aria-label={`${r.label} verkopen`} tabIndex={-1}><div className={`${i % 2 ? "drift-2" : "drift"} absolute inset-0`}><Pic name={r.image} sizes="(min-width: 64rem) 50vw, 100vw" /></div></Link></div>
            <div className="lg:col-span-6" data-reveal>
              <p className="eyebrow mb-5">0{i + 1}</p>
              <h2 className="t-1"><Link href={r.href}>{r.label}</Link></h2>
              <p className="lead muted mt-5 max-w-lg">{r.text}</p>
              <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-1">{childrenOf(r.href.slice(1, -1)).map((c) => <li key={c.path}><Link href={`/${c.path}/`} className="link inline-block py-2">{c.nav}</Link></li>)}</ul>
              <Button href={r.href} variant="line" className="mt-7">{r.label} verkopen</Button>
            </div>
          </div>
        </section>
      ))}
      <section className="sec coal" data-ambient>
        <div className="wrap grid gap-x-20 gap-y-8 lg:grid-cols-12">
          <h2 className="t-1 lg:col-span-6" data-reveal>Analyse en scheiding, zorgvuldig uitgevoerd</h2>
          <div className="prose lead lg:col-span-6" data-reveal>
            <p>Edelmetaal in sieraden is bijna altijd gemengd met andere metalen. Om te weten wat iets waard is, moet u weten hoeveel zuiver goud, zilver of platina erin zit. Dat stellen wij vast met de loep, de weegschaal en waar nodig een chemische analyse.</p>
            <p>Wat wij inkopen om te smelten, wordt daarna gescheiden en geraffineerd. Hoe dat gaat, leest u in het artikel <Link href="/kennisbank/wat-gebeurt-er-met-verkocht-goud/" className="link">Wat gebeurt er met verkocht goud?</Link></p>
          </div>
        </div>
      </section>
      <Faq items={faqs} />
      <Visit />
      <ContactSection topic="Afspraak maken" title="Plan een rustig moment" intro="Met een afspraak nemen we alvast de tijd voor uw spullen. Geef door wat u ongeveer heeft en wanneer het u uitkomt." />
    </>
  );
}

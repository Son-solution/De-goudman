import { GearsArt, Hallmark } from "@/components/Art";
import { Button } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { Pic } from "@/components/Pic";
import { ArticleLinks, ContactSection, PageHero, Visit } from "@/components/Sections";
import type { ImageKey } from "@/content/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Werkwijze: zo verkoopt u goud en zilver | De Goudman",
  description: "Van binnenkomst tot uitbetaling: lees hoe De Goudman uw goud, zilver en sieraden bekijkt, test, weegt en uitbetaalt. Vrijblijvend en waar u bij bent.",
  path: "/werkwijze/",
});

const steps: { n: string; p: string; d: string; img: ImageKey }[] = [
  { n: "Neem alles mee, ook wat kapot is", p: "Sieraden, munten, bestek, horloges: leg het ongepoetst in een tasje. Certificaten, doosjes en oude aankoopbonnen helpen ons bij de beoordeling. Wilt u verkopen, neem dan een geldig legitimatiebewijs mee.", d: "In Emmen heeft u geen afspraak nodig.", img: "erfstukken" },
  { n: "We kijken eerst met de loep", p: "Onze specialist zoekt naar keurmerken en stempels. In Nederland gaat het bij goud meestal om 585 (14 karaat) of 750 (18 karaat). Op oudere en veel gedragen stukken is zo'n merk soms weggesleten.", d: "Geen keurmerk is dus geen probleem.", img: "taxateur" },
  { n: "Bij twijfel testen we het metaal", p: "Met een chemische analyse stellen we het gehalte vast. Daarvoor gebruiken we speciale testvloeistoffen, ook wel koningswater genoemd. Dat is een beproefde manier om goud te onderzoeken.", d: "U ziet wat we doen en hoort waarom.", img: "goudsmid" },
  { n: "Wegen doen we waar u bij bent", p: "De weegschaal is geijkt en u kijkt mee op het display. Verschillende gehaltes wegen we apart. Stenen en onderdelen die niet van edelmetaal zijn, tellen niet mee in het goudgewicht.", d: "Gehalte, gewicht en dagkoers bepalen de waarde.", img: "weegschaal" },
  { n: "U krijgt een bod met uitleg", p: "We vertellen hoe het bedrag is opgebouwd. Heeft een stuk mogelijk meer waarde dan het metaal, bijvoorbeeld door een merk, een diamant of zeldzaamheid, dan bespreken we dat apart.", d: "Neem de tijd. Nee zeggen kost niets.", img: "aan-tafel" },
  { n: "Akkoord? Dan betalen we direct", p: "Tot en met € 2.999,99 betalen we desgewenst contant. Bedragen vanaf € 3.000 maken we over naar uw bankrekening. De aankoop registreren we met uw legitimatie in het Digitaal Opkoop Register (DOR).", d: "Zo is de verkoop voor beide partijen goed vastgelegd.", img: "goudbaren-munten" },
];

export default function Page() {
  return (
    <>
      <PageHero title="Zo verloopt een taxatie bij De Goudman" lead="U zit aan tafel, stelt uw vragen en ziet elke stap. Van de eerste blik door de loep tot de uitbetaling." image="weegschaal" crumbs={[{ name: "Werkwijze", path: "/werkwijze/" }]}>
        <Button href="/contact/">Maak een afspraak</Button>
      </PageHero>
      <section className="sec light !overflow-x-clip !overflow-y-visible" data-ambient>
        <ol className="wrap space-y-20 lg:space-y-32">
          {steps.map((s, i) => (
            <li key={s.n} className="grid items-center gap-x-20 gap-y-8 lg:grid-cols-12">
              <div className={`layer lg:col-span-6 ${i % 2 ? "lg:order-2" : "flip"}`}><div className="frame sheen aspect-[3/2] rounded-stage" data-mask style={{ "--d": `${i * 1.5}s` } as React.CSSProperties}><div className={`${i % 2 ? "drift-2" : "drift"} absolute inset-0`}><Pic name={s.img} sizes="(min-width: 64rem) 48vw, 100vw" /></div></div></div>
              <div className="lg:col-span-6" data-reveal>
                <span className="gilded font-serif text-7xl leading-none" style={{ "--d": `${i * -1.5}s` } as React.CSSProperties} aria-hidden>{i + 1}</span>
                <h2 className="t-2 mt-4">{s.n}</h2>
                <p className="mt-5 max-w-[56ch]">{s.p}</p>
                <p className="mt-4 font-semibold">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="sec coal" data-ambient>
        <GearsArt className="pointer-events-none absolute right-0 -top-4 hidden w-[22rem] opacity-30 lg:block" />
        <div className="wrap relative">
          <h2 className="t-1 max-w-3xl" data-reveal>De stempels die we het vaakst zien</h2>
          <ul className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-5" data-reveal="stagger">
            {[["585", "14 karaat goud"], ["750", "18 karaat goud"], ["925", "Sterling zilver"], ["835", "Zilver, veel in ouder bestek"], ["950", "Platina"]].map(([m, d], i) => (
              <li key={m}><div className="float" style={{ "--d": `${i * -1.7}s` } as React.CSSProperties}><Hallmark mark={m} className="w-36 max-w-full" /></div><p className="mt-5">{d}</p></li>
            ))}
          </ul>
        </div>
      </section>
      <Faq items={[
        { q: "Hoe lang duurt een taxatie?", a: "Dat hangt af van wat u meeneemt. Eén ring is snel bekeken, een doos met gemengde sieraden of een verzameling vraagt meer tijd. Heeft u veel, maak dan een afspraak." },
        { q: "Beschadigt een test mijn sieraad?", a: "Voor de test is een klein beetje materiaal nodig. We bespreken het vooraf en doen niets zonder uw toestemming." },
        { q: "Kan ik telefonisch een prijs krijgen?", a: "Nee. Zonder het metaal te testen en te wegen zou dat een gok zijn. In de winkel weet u het direct." },
        { q: "Welk legitimatiebewijs is geldig?", a: "Bijvoorbeeld een paspoort, identiteitskaart of rijbewijs dat niet is verlopen." },
        { q: "Mag ik een deel verkopen en de rest houden?", a: "Ja. U beslist per stuk wat u verkoopt en wat u weer mee naar huis neemt." },
        { q: "Welke goudkoers gebruiken jullie?", a: "De actuele koers van de dag van uw bezoek. Daarom kan het bedrag morgen anders zijn dan vandaag." },
        { q: "Krijg ik meteen mijn geld?", a: "Na uw akkoord betalen we direct uit, contant tot en met € 2.999,99 of per bank. Vanaf € 3.000 gaat het altijd per bank." },
        { q: "Ik verkoop namens mijn ouders. Kan dat?", a: "Bel ons vooraf even, dan bespreken we wat u mee moet nemen. De verkoper moet de rechtmatige eigenaar zijn of namens de eigenaar mogen handelen." },
      ]} />
      <Visit />
      <ArticleLinks slugs={["professionele-taxatie", "wat-meenemen-goud-verkopen", "hoe-wordt-goud-gewaardeerd"]} title="Goed voorbereid op bezoek" />
      <ContactSection topic="Afspraak maken" title="Liever op afspraak?" />
    </>
  );
}

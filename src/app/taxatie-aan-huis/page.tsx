import { Statement } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Pic } from "@/components/Pic";
import { ContactSection, PageHero, RelatedServices } from "@/components/Sections";
import { pageMeta, serviceLd } from "@/lib/seo";

const description = "Liever thuis uw goud, sieraden of een nalatenschap laten taxeren? De Goudman komt op afspraak bij u langs, discreet en vrijblijvend.";
export const metadata = pageMeta({ title: "Taxatie aan huis op afspraak | De Goudman Emmen", description, path: "/taxatie-aan-huis/" });

const when = [
  ["Bij een nalatenschap", "Er komt veel tegelijk op u af. Thuis kunnen we rustig kamer voor kamer kijken, samen met familie als u dat prettig vindt."],
  ["Bij een grote verzameling", "Albums met munten, kisten bestek of een vitrine vol horloges neemt u niet zomaar onder de arm mee."],
  ["Als reizen lastig is", "Bent u minder mobiel of heeft u geen vervoer? Overleg met ons wat mogelijk is."],
  ["Als u discretie wilt", "Sommige dingen bespreekt u liever niet in een winkel. Wij komen op een moment dat u uitkiest."],
];

export default function Page() {
  return (
    <>
      <JsonLd data={serviceLd("Taxatie aan huis", description, "/taxatie-aan-huis/")} />
      <PageHero title="Taxatie bij u aan huis" lead="Wij komen desgewenst bij u thuis. Discreet, veilig en op een moment dat u kiest." image="erfstukken" crumbs={[{ name: "Taxatie aan huis", path: "/taxatie-aan-huis/" }]}>
        <Button href="#afspraak">Vraag een huisbezoek aan</Button>
        <Button href="tel:+31591547900" variant="line" icon="phone">0591 547 900</Button>
      </PageHero>
      <section className="sec light" data-ambient>
        <div className="wrap grid gap-x-20 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:self-start"><h2 className="t-1" data-reveal>Wanneer een huisbezoek handig is</h2><div className="layer mt-10"><div className="frame sheen aspect-[4/3] rounded-stage" data-mask><div className="drift absolute inset-0"><Pic name="zilveren-bestek" sizes="(min-width: 64rem) 40vw, 100vw" /></div></div></div></div>
          <ul className="lg:col-span-7">
            {when.map(([n, d], i) => <li key={n} data-reveal><span className="rule" style={{ "--d": `${i * -2}s` } as React.CSSProperties} /><div className="py-8"><h3 className="t-2">{n}</h3><p className="muted lead mt-3 max-w-[56ch]">{d}</p></div></li>)}
          </ul>
        </div>
      </section>
      <Statement text="Uw eigen tafel, uw eigen tempo. Verkopen hoeft niet." image="zakhorloge" />
      <section className="sec coal" data-ambient>
        <div className="aura" aria-hidden />
        <div className="wrap relative">
          <h2 className="t-1" data-reveal>Hoe we het afspreken</h2>
          <ol className="mt-14 grid gap-10 lg:grid-cols-3">
            {[["Eerst een telefoontje", "U vertelt wat u ongeveer heeft en waar u woont. Wij kijken of een huisbezoek zinvol is en prikken een moment."], ["Aan tafel bij u thuis", "We bekijken, testen en wegen uw spullen waar u bij bent, net zoals in de winkel."], ["U beslist", "U krijgt uitleg en een vrijblijvend bod. Bij verkoop gelden dezelfde regels: legitimatie is verplicht en vanaf € 3.000 betalen we per bank."]].map(([n, d], i) => <li key={n} data-reveal><span className="gilded font-serif text-6xl leading-none" style={{ "--d": `${i * -1.5}s` } as React.CSSProperties} aria-hidden>{i + 1}</span><span className="rule my-6" style={{ "--d": `${i * 1.5}s` } as React.CSSProperties} /><h3 className="t-3">{n}</h3><p className="muted mt-3">{d}</p></li>)}
          </ol>
        </div>
      </section>
      <Faq items={[
        { q: "In welk gebied komen jullie langs?", a: "Wij werken vanuit Emmen en Coevorden. Bel ons met uw woonplaats, dan hoort u direct of een huisbezoek mogelijk is." },
        { q: "Kost een huisbezoek geld?", a: "Vraag het ons als u belt. We spreken vooraf duidelijk met u af wat u kunt verwachten." },
        { q: "Hoe weet ik zeker dat ik De Goudman voor me heb?", a: "Wij komen alleen op afspraak en nooit onaangekondigd. Twijfelt u, bel dan ons vaste nummer 0591 547 900 voordat u iemand binnenlaat." },
        { q: "Moet ik alles klaarleggen?", a: "Dat helpt, maar het hoeft niet. Zet bij elkaar wat u wilt laten zien, inclusief papieren en doosjes." },
        { q: "Kan ik direct verkopen tijdens het bezoek?", a: "Ja, als u dat wilt. U mag er ook eerst over nadenken en later contact opnemen." },
        { q: "Bekijken jullie een hele inboedel?", a: "Nee, wij richten ons op edelmetalen, sieraden, horloges, diamanten, munten en verzamelingen. Kijk bij [nalatenschap verkopen](/verzamelingen/nalatenschap-verkopen/) voor meer uitleg." },
      ]} title="Vragen over taxatie aan huis" />
      <RelatedServices paths={["verzamelingen/nalatenschap-verkopen", "verzamelingen", "zilver/zilveren-bestek-verkopen"]} title="Vaak bekeken bij mensen thuis" />
      <ContactSection id="afspraak" topic="Taxatie aan huis" title="Huisbezoek aanvragen" intro="Vertel ons kort wat u heeft en in welke plaats u woont. Wij bellen u om het verder af te spreken." />
    </>
  );
}

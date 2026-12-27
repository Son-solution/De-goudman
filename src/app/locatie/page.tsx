import Link from "next/link";
import { Button } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { MapEmbed } from "@/components/MapEmbed";
import { ContactSection, PageHero, Visit } from "@/components/Sections";
import { cities } from "@/content/cities";
import { branches } from "@/content/site";
import { branchLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Locaties in Emmen en Coevorden | De Goudman",
  description: "Bezoek De Goudman aan Dalipassage 29 in Emmen. Op maandag kunt u ook terecht bij ons inkooppunt in De Hoeksteen, Coevorden. Bekijk de openingstijden.",
  path: "/locatie/",
});

export default function Page() {
  const { emmen, coevorden } = branches;
  return (
    <>
      <JsonLd data={branchLd(emmen)} /><JsonLd data={branchLd(coevorden)} />
      <PageHero title="Twee adressen in Zuidoost-Drenthe" lead="Van dinsdag tot en met zaterdag staat de winkel in Emmen voor u open. Op maandag zijn wij in Coevorden." image="winkel-emmen" pos="50% 68%" crumbs={[{ name: "Locatie", path: "/locatie/" }]}>
        <Button href={emmen.path}>Winkel Emmen</Button><Button href={coevorden.path} variant="line">Inkooppunt Coevorden</Button>
      </PageHero>
      <div id="onze-locaties"><Visit title="Adressen en openingstijden" /></div>
      <section className="grid lg:grid-cols-2" aria-label="Kaarten">
        {[emmen, coevorden].map((b) => <MapEmbed key={b.id} src={b.mapsEmbed} title={`Kaart van De Goudman in ${b.city}`} address={`${b.street}, ${b.city}`} route={b.mapsRoute} />)}
      </section>
      <section className="sec light" data-ambient>
        <div className="wrap grid gap-x-20 gap-y-8 lg:grid-cols-12">
          <h2 className="t-2 lg:col-span-5" data-reveal>Uit de regio</h2>
          <div className="lg:col-span-7" data-reveal>
            <p className="lead">Klanten komen ook uit de dorpen en steden om ons heen. Per plaats leest u hoe u ons bereikt met bus, trein of auto.</p>
            <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-1">{cities.map((c) => <li key={c.slug}><Link href={c.path} className="link inline-block py-2">{c.name}</Link></li>)}</ul>
          </div>
        </div>
      </section>
      <Faq items={[
        { q: "Op welke dagen is De Goudman open?", a: "Emmen: dinsdag tot en met vrijdag van 10.00 tot 17.00 uur en zaterdag van 10.00 tot 16.00 uur. Coevorden: maandag van 10.00 tot 15.00 uur, en tot 18.00 uur op afspraak." },
        { q: "Gelden deze tijden ook op feestdagen?", a: "Rond feestdagen kunnen de tijden afwijken. Bel vooraf even als u zeker wilt weten dat we er zijn." },
        { q: "Kan ik in Coevorden alles verkopen wat in Emmen ook kan?", a: "U kunt er terecht met goud, zilver, sieraden, munten, horloges en diamanten. Heeft u een grote verzameling, overleg dan vooraf waar we die het best kunnen bekijken." },
        { q: "Kan ik buiten openingstijden terecht?", a: "Ja, op afspraak. Dat kan in de winkel in Emmen en desgewenst [bij u thuis](/taxatie-aan-huis/)." },
      ]} title="Vragen over ons bezoekadres" />
      <ContactSection />
    </>
  );
}

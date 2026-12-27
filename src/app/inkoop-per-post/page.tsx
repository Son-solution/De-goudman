import { Button } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { Pic } from "@/components/Pic";
import { ContactSection, PageHero, Visit } from "@/components/Sections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Edelmetaal per post verkopen | De Goudman",
  description: "Geen tijd om langs te komen? Overleg met De Goudman over inkoop van goud, zilver en sieraden per post. Neem altijd eerst contact op voordat u iets verstuurt.",
  path: "/inkoop-per-post/",
});

export default function Page() {
  return (
    <>
      <PageHero title="Edelmetaal verkopen per post" lead="Geen tijd of gelegenheid om langs te komen? Neem contact met ons op, dan bespreken we of versturen voor u een goede oplossing is." image="schakelarmband" pos="50% 60%" crumbs={[{ name: "Inkoop per post", path: "/inkoop-per-post/" }]}>
        <Button href="#overleg">Overleg eerst met ons</Button>
      </PageHero>
      <section className="sec light" data-ambient>
        <div className="wrap grid gap-x-20 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="t-1" data-reveal>Stuur niets op voordat we elkaar gesproken hebben</h2>
            <div className="prose lead mt-8 max-w-[58ch]" data-reveal>
              <p>Sieraden en munten horen niet zomaar in een envelop. Samen spreken we af wat u verstuurt, hoe u het verpakt en verzekert en naar welk adres het gaat. Zo weten we allebei precies wat er onderweg is.</p>
              <p>Zodra uw zending binnen is, bekijken wij de inhoud en ontvangt u een aanbod. U beslist daarna zelf of u akkoord gaat.</p>
            </div>
            <h3 className="t-2 mt-14" data-reveal>Zo bereidt u het voor</h3>
            <ul className="mt-6">
              {["Maak foto's van elk stuk, ook van stempels en beschadigingen.", "Schrijf op wat u heeft en tel de losse onderdelen.", "Leg certificaten en papieren erbij, maar stuur ze pas mee als wij daarom vragen.", "Houd uw legitimatiebewijs bij de hand. Ook bij inkoop per post moeten we weten wie de verkoper is.", "Bewaar het verzendbewijs tot alles is afgerond."].map((t, i) => <li key={t} data-reveal><span className="rule" style={{ "--d": `${i * -1.8}s` } as React.CSSProperties} /><p className="py-4">{t}</p></li>)}
            </ul>
          </div>
          <div className="lg:col-span-5"><div className="layer lg:sticky lg:top-28"><div className="frame sheen aspect-[4/5] rounded-stage" data-mask><div className="drift absolute inset-0"><Pic name="gouden-munten" sizes="(min-width: 64rem) 40vw, 100vw" pos="40% 50%" /></div></div></div></div>
        </div>
      </section>
      <ContactSection id="overleg" topic="Inkoop per post" title="Overleg over uw zending" intro="Vertel wat u wilt verkopen. Wij nemen contact op om de mogelijkheden en de voorwaarden door te spreken." />
      <Faq items={[
        { q: "Kan ik mijn goud direct opsturen?", a: "Nee, neem eerst contact op. Zonder afspraak weten wij niet wat er onderweg is en kunnen we uw zending niet goed begeleiden." },
        { q: "Is mijn pakket verzekerd?", a: "Dat hangt af van de verzendmethode die u kiest. Bespreek dit met ons en met de vervoerder voordat u iets afgeeft. Gewone post is voor waardevolle spullen niet geschikt." },
        { q: "Wat als ik het aanbod niet accepteer?", a: "U zit nergens aan vast. Hoe de retourzending verloopt, spreken we vooraf met u af." },
        { q: "Is langskomen beter?", a: "Als het kan wel. In de winkel ziet u zelf hoe we testen en wegen en krijgt u meteen antwoord. Kijk voor de openingstijden bij [locatie](/locatie/)." },
        { q: "Kunnen jullie ook naar mij toe komen?", a: "Dat kan op afspraak, bijvoorbeeld bij een nalatenschap. Lees meer over [taxatie aan huis](/taxatie-aan-huis/)." },
      ]} title="Vragen over versturen" />
      <Visit />
    </>
  );
}

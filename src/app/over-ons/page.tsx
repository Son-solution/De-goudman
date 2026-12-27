import Link from "next/link";
import { ScaleArt } from "@/components/Art";
import { Statement } from "@/components/Blocks";
import { Button } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { Pic } from "@/components/Pic";
import { ContactSection, PageHero, Visit } from "@/components/Sections";
import { reasons } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Over De Goudman | Goudinkoop in Emmen en Coevorden",
  description: "Maak kennis met De Goudman: meer dan 20 jaar ervaring met goud, zilver, sieraden en waardevolle voorwerpen. Persoonlijke aandacht in Emmen en Coevorden.",
  path: "/over-ons/",
});

export default function Page() {
  return (
    <>
      <PageHero title="Meer dan 20 jaar ervaring in eerlijk goud inkopen" lead="Bij De Goudman staan vertrouwen, transparantie en klantvriendelijkheid centraal." image="taxateur" pos="50% 40%" crumbs={[{ name: "Over ons", path: "/over-ons/" }]}>
        <Button href="/locatie/">Bezoek ons</Button>
      </PageHero>
      <section className="sec light" data-ambient>
        <div className="wrap grid items-start gap-x-20 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="t-1" data-reveal>Duitse wortels, Drentse winkel</h2>
            <div className="prose lead mt-8 max-w-[58ch]" data-reveal>
              <p>Al meer dan 20 jaar zijn wij actief als betrouwbare goudinkoper, met wortels in een gerenommeerde Duitse keten die tot op de dag van vandaag actief is in Duitsland. Dankzij die stevige basis combineren wij internationale expertise met de persoonlijke aandacht van een lokale specialist.</p>
              <p>Onze vestiging in Emmen is inmiddels een begrip in de regio. Of u nu sieraden, oud goud, munten of andere edelmetalen wilt verkopen: bij ons kunt u rekenen op een deskundige taxatie, eerlijke prijzen en een vriendelijke service.</p>
              <p>Sinds december 2026 zijn we op maandag ook in <Link href="/locatie/coevorden/" className="link">Coevorden</Link> te vinden, bij De Hoeksteen.</p>
            </div>
          </div>
          <div className="lg:col-span-5"><div className="layer"><div className="frame sheen aspect-[4/5] rounded-stage" data-mask><div className="drift absolute inset-0"><Pic name="winkel-emmen" sizes="(min-width: 64rem) 40vw, 100vw" pos="50% 60%" /></div></div></div></div>
        </div>
      </section>
      <Statement text="Geen druk, geen verrassingen. Alleen een betrouwbaar aanbod en de vrijheid om te kiezen wat bij u past." image="aan-tafel" />
      <section className="sec coal" data-ambient>
        <ScaleArt className="pointer-events-none absolute -right-16 top-10 hidden w-[38rem] opacity-50 lg:block" />
        <div className="wrap relative grid gap-x-20 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="t-1" data-reveal>Wij nemen de tijd voor elke klant</h2>
            <div className="prose lead mt-8 max-w-[58ch]" data-reveal>
              <p>In alle rust leggen we uit wat uw goud waard is, hoe de prijs tot stand komt en wat uw opties zijn. U mag alles vragen en u mag er een nacht over slapen.</p>
              <p>Wat ons bijzonder maakt, is onze flexibiliteit. Niet iedereen kan tijdens openingstijden langskomen. Daarom helpen wij u op afspraak ook daarbuiten, in onze winkel in Emmen of <Link href="/taxatie-aan-huis/" className="link">bij u thuis</Link>. Discreet, veilig en volledig op uw gemak.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec light" data-ambient>
        <div className="wrap">
          <h2 className="t-1 max-w-4xl" data-reveal>Waarom kiezen voor De Goudman?</h2>
          <ul className="mt-14 grid gap-x-14 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => <li key={r.h} className="pb-10" data-reveal><span className="rule mb-6" style={{ "--d": `${i * -1.6}s` } as React.CSSProperties} /><h3 className="t-3">{r.h}</h3><p className="muted mt-3">{r.p}</p></li>)}
          </ul>
          <p className="lead mt-6 max-w-[62ch]" data-reveal>Of u nu een erfstuk wilt verkopen, oud goud heeft liggen of gewoon benieuwd bent naar de waarde van uw sieraden: wij staan voor u klaar. In onze winkel, buiten de standaarduren of gewoon bij u aan huis. Bij De Goudman bent u altijd welkom.</p>
        </div>
      </section>
      <Visit />
      <Faq items={[
        { q: "Hoe lang bestaat De Goudman al?", a: "Wij zijn al meer dan 20 jaar actief in de branche van goud- en zilverinkoop." },
        { q: "Met welke keten zijn jullie verbonden?", a: "Wij zijn aangesloten bij een Duitse goudinkoopketen die nog altijd actief is in Duitsland. Vraag er gerust naar in de winkel." },
        { q: "Kan ik iemand meenemen naar de taxatie?", a: "Natuurlijk. Zeker bij een erfenis is het fijn om samen te kijken en te beslissen." },
        { q: "Wat gebeurt er als ik niet akkoord ga met het bod?", a: "Niets. U neemt uw spullen weer mee en betaalt geen kosten." },
        { q: "Worden mijn gegevens geregistreerd?", a: "Bij inkoop zijn wij verplicht u te vragen om een legitimatiebewijs en de aankoop te registreren in het Digitaal Opkoop Register. Met uw gegevens gaan wij vertrouwelijk om. Zie ons [privacybeleid](/privacyverklaring/)." },
        { q: "Kan ik buiten openingstijden langskomen?", a: "Ja, op afspraak. Bel 0591 547 900 of vul het [contactformulier](/contact/) in." },
      ]} />
      <ContactSection />
    </>
  );
}

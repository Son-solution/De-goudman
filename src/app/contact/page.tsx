import { Mail, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { Visit } from "@/components/Sections";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact met De Goudman | Bellen, mailen of een afspraak maken",
  description: "Neem contact op met De Goudman in Emmen of Coevorden. Bel 0591 547 900, stuur een bericht of laat u terugbellen voor een vrijblijvende taxatie.",
  path: "/contact/",
});
const ways = [
  { icon: Phone, t: "0591 547 900", d: "Winkel in Emmen", href: "tel:+31591547900" },
  { icon: Phone, t: "06 518 971 75", d: "Inkooppunt Coevorden", href: "tel:+31651897175" },
  { icon: MessageCircle, t: "WhatsApp", d: "Stuur een bericht of foto", href: site.whatsapp },
  { icon: Mail, t: site.email, d: "E-mail", href: `mailto:${site.email}` },
];

export default function Page() {
  return (
    <>
      <section className="dark relative overflow-clip pb-20 pt-32 lg:pb-28 lg:pt-44" data-ambient>
        <div className="aura" aria-hidden />
        <div className="wrap relative grid gap-x-20 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Breadcrumbs items={[{ name: "Contact", path: "/contact/" }]} className="settle mb-7" />
            <h1 className="t-1"><span className="line"><span>Stel uw vraag of maak een afspraak</span></span></h1>
            <p className="lead settle mt-6">Bellen is het snelst. Wij bellen u ook graag terug.</p>
            <ul className="settle mt-10">
              {ways.map((w, i) => (
                <li key={w.t}><span className="rule" style={{ "--d": `${i * -2}s` } as React.CSSProperties} /><a href={w.href} {...(w.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-center gap-5 py-5"><w.icon aria-hidden strokeWidth={1.3} className="size-6 shrink-0 text-gold transition-transform duration-500 group-hover:-rotate-12" /><span className="min-w-0"><span className="block break-words font-serif text-[1.5rem] leading-tight group-hover:text-champagne">{w.t}</span><span className="text-mist">{w.d}</span></span></a></li>
              ))}
            </ul>
          </div>
          <div className="settle panel lg:col-span-7"><h2 className="t-2 mb-8">Bel mij terug</h2><ContactForm /></div>
        </div>
      </section>
      <Visit title="Of kom gewoon langs" />
      <Faq items={[
        { q: "Kan ik via WhatsApp een foto sturen?", a: "Dat mag. Een foto geeft ons een eerste indruk, maar een bod doen we pas als we het stuk hebben bekeken, getest en gewogen." },
        { q: "Kan ik online een afspraak plannen?", a: "Kies in het formulier voor Afspraak maken en geef een paar momenten door. De afspraak staat vast zodra wij die hebben bevestigd." },
        { q: "Welk nummer bel ik voor Coevorden?", a: "Voor het inkooppunt in Coevorden belt u 06 518 971 75. Voor alle andere vragen belt u 0591 547 900." },
        { q: "Wat gebeurt er met mijn gegevens?", a: "We gebruiken ze alleen om contact met u op te nemen over uw vraag. Meer leest u in ons [privacybeleid](/privacyverklaring/)." },
      ]} title="Vragen over contact" />
    </>
  );
}

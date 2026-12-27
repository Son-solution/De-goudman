import type { ImageKey } from "./images";
import type { Branch } from "./site";
import type { Item, QA } from "./types";

type BranchPage = { h1: string; title: string; description: string; lead: string; image: ImageKey; pos?: string; about: { h: string; p: string[] }; bring: { h: string; p: string[]; img: ImageKey }; travel: Item[]; faqs: QA[] };

export const branchPages: Record<Branch["id"], BranchPage> = {
  emmen: {
    h1: "Goud verkopen in Emmen",
    title: "Goud verkopen in Emmen | De Goudman, Dalipassage 29",
    description: "Goud, zilver of sieraden verkopen in Emmen? De Goudman zit in winkelcentrum De Weiert, Dalipassage 29. Loop binnen zonder afspraak, dinsdag t/m zaterdag.",
    lead: "Onze winkel ligt in winkelcentrum De Weiert, aan de Dalipassage 29. U loopt er zonder afspraak binnen en zit even later aan de taxatietafel.",
    image: "winkel-emmen", pos: "50% 66%",
    about: { h: "Een vaste winkel, midden in het centrum", p: [
      "De Goudman is in Emmen geen tijdelijke actie of hotelzaal, maar een winkel met een vaste deur. Heeft u later nog een vraag, dan weet u ons te vinden.",
      "Binnen bekijken we uw sieraden met de loep, testen we het gehalte en wegen we alles op een geijkte weegschaal. U kijkt mee. Daarna krijgt u een vrijblijvend bod op basis van de koers van de dag.",
      "Op de ruit leest u in het kort wat we kopen: goud, zilver, platina, sieraden, bestek, horloges, diamanten, gouden munten, tandgoud en goudbaren.",
    ] },
    bring: { h: "Even binnenlopen met één ring mag ook", img: "taxateur", p: [
      "Veel mensen denken dat het pas de moeite waard is als ze een doos vol hebben. Dat is niet zo. Een enkele oorbel of een geknapte ketting bekijken we net zo zorgvuldig.",
      "Heeft u juist veel, bijvoorbeeld uit een nalatenschap? Maak dan een afspraak. Wij helpen u ook buiten openingstijden, of komen [bij u thuis](/taxatie-aan-huis/).",
    ] },
    travel: [
      { n: "Met de auto", d: "Volg de borden naar het centrum. Bij en onder De Weiert vindt u parkeergarages; de Dalipassage is van daaruit te voet te bereiken." },
      { n: "Met trein of bus", d: "Station Emmen ligt op loopafstand van het winkelcentrum. Stads- en streekbussen stoppen bij het station en in het centrum." },
      { n: "Op de fiets", d: "Zet uw fiets bij een van de ingangen van het winkelcentrum en loop door naar de Dalipassage." },
    ],
    faqs: [
      { q: "Waar zit De Goudman precies in Emmen?", a: "In winkelcentrum De Weiert, aan de Dalipassage 29, 7811 DA Emmen." },
      { q: "Heb ik in Emmen een afspraak nodig?", a: "Nee, u kunt tijdens openingstijden gewoon binnenlopen. Voor een grote partij of een gesprek buiten openingstijden is een afspraak wel handig." },
      { q: "Is de winkel op maandag open?", a: "Nee, op maandag en zondag is Emmen gesloten. Op maandag bent u welkom bij ons inkooppunt in [Coevorden](/locatie/coevorden/)." },
      { q: "Tot hoe laat kan ik op zaterdag komen?", a: "Zaterdag zijn we open van 10.00 tot 16.00 uur. Heeft u meerdere stukken, kom dan liever niet op het laatste moment." },
      { q: "Kan ik in Emmen ook zilver en horloges verkopen?", a: "Ja, u kunt er terecht met [zilver](/zilver/), [horloges](/horloges/), [diamanten](/diamanten/), munten en complete verzamelingen." },
      { q: "Wat moet ik meenemen?", a: "Wat u wilt laten bekijken, eventuele papieren en een geldig legitimatiebewijs als u wilt verkopen." },
      { q: "Kan ik in Emmen parkeren in de buurt van de winkel?", a: "Ja, rond De Weiert zijn parkeergarages. Tarieven vindt u op de borden ter plaatse of bij de parkeerbeheerder." },
      { q: "Wat betaalt De Goudman contant uit?", a: "Tot en met € 2.999,99 kan contant. Vanaf € 3.000 maken wij het bedrag over naar uw rekening." },
    ],
  },
  coevorden: {
    h1: "Goud verkopen in Coevorden",
    title: "Goud verkopen in Coevorden op maandag | De Goudman",
    description: "Iedere maandag koopt De Goudman goud, zilver en sieraden in De Hoeksteen, Rabenhauptstraat 1 in Coevorden. Zonder afspraak van 10.00 tot 15.00 uur.",
    lead: "Iedere maandag zijn we te vinden in De Hoeksteen aan de Rabenhauptstraat 1. Tot 15.00 uur loopt u zo binnen, daarna helpen we u op afspraak.",
    image: "weegschaal",
    about: { h: "Sinds 21 december 2026 dichtbij", p: [
      "Voor wie in Coevorden, Dalen of net over de Overijsselse grens woont, was Emmen niet altijd even handig. Daarom zijn we sinds maandag 21 december 2026 elke week een dag in Coevorden.",
      "De Hoeksteen is geen winkel maar een inkooppunt voor één dag per week. De beoordeling is dezelfde als in Emmen: kijken met de loep, testen, wegen en uitleggen. Vrijblijvend en waar u bij bent.",
      "Onze winkel in [Emmen](/locatie/emmen/) blijft gewoon open van dinsdag tot en met zaterdag.",
    ] },
    bring: { h: "'s Ochtends inlopen, 's middags op afspraak", img: "aan-tafel", p: [
      "Tussen 10.00 en 15.00 uur bent u zonder afspraak welkom. Van 15.00 tot 18.00 uur reserveren we tijd voor mensen die liever in alle rust komen, bijvoorbeeld na het werk of met een grotere verzameling.",
      "Een afspraak maakt u via 06 518 971 75.",
    ] },
    travel: [
      { n: "Met de trein", d: "Coevorden heeft een station aan de lijn tussen Zwolle en Emmen. Van daaruit bent u snel in het centrum." },
      { n: "Met de auto", d: "Vanaf de N34 volgt u de borden Coevorden centrum en rijdt u naar de Rabenhauptstraat." },
      { n: "Op de fiets", d: "Vanuit Dalen, Gramsbergen of de wijken van Coevorden is het goed te fietsen." },
    ],
    faqs: [
      { q: "Wanneer is De Goudman in Coevorden?", a: "Iedere maandag. Van 10.00 tot 15.00 uur zonder afspraak en van 15.00 tot 18.00 uur alleen op afspraak." },
      { q: "Waar moet ik zijn?", a: "In De Hoeksteen, Rabenhauptstraat 1 in Coevorden." },
      { q: "Hoe maak ik een afspraak voor de middag?", a: "Bel 06 518 971 75 en vertel kort wat u wilt laten zien." },
      { q: "Heeft De Goudman een winkel in Coevorden?", a: "Nee, het is een inkooppunt op maandag. Onze vaste winkel staat in [Emmen](/locatie/emmen/)." },
      { q: "Kan ik op maandag ook zilver laten bekijken?", a: "Ja, neem [zilver](/zilver/), sieraden, munten en horloges gerust mee. Bij een heel grote partij is het slim om eerst te bellen." },
      { q: "Is de taxatie in Coevorden ook gratis?", a: "Ja, net als in Emmen is de beoordeling gratis en vrijblijvend." },
      { q: "Kan ik een taxatie in Coevorden later in Emmen afronden?", a: "Dat kan, maar de goudkoers verandert elke dag. Het bedrag kan bij een later bezoek dus anders zijn." },
      { q: "Moet ik mij in Coevorden ook legitimeren?", a: "Ja, bij verkoop is een geldig legitimatiebewijs op elke locatie verplicht." },
    ],
  },
};

import { moreCities } from "./cities-more";
import type { City } from "./types";

const E = "Emmen en omgeving" as const;
const C = "Coevorden en omgeving" as const;

/**
 * Plaatspagina's. Elke tekst is apart geschreven. Bronnen voor lokale feiten en vervoer: docs/content-inventory.md.
 * Een nieuwe plaats toevoegen: voeg hier een object toe; route, footer, overzicht en sitemap volgen vanzelf.
 */
const first: City[] = [
  {
    slug: "klazienaveen", name: "Klazienaveen", municipality: "Emmen", region: E, nearest: "emmen", geo: [52.7242, 6.9903],
    h1: "Goud verkopen vanuit Klazienaveen",
    title: "Goud verkopen Klazienaveen | De Goudman in Emmen",
    description: "Goud of zilver verkopen en woont u in Klazienaveen? Met bus 12 of via de A37 bent u snel bij De Goudman in Emmen. Gratis, vrijblijvende beoordeling.",
    lead: "Klazienaveen kreeg zijn naam van Klaassien Sluis, de moeder van veenondernemer Jan Evert Scholten. Oude familienamen, en vaak ook oude familiesieraden: wij bekijken ze graag in onze winkel in Emmen.",
    sections: [
      { h: "Dichtbij voor een kort bezoek", p: ["Voor inwoners van Klazienaveen is Emmen de vaste plek voor de grotere boodschappen. Onze winkel ligt midden in winkelcentrum De Weiert, dus een ring of ketting laten bekijken past in een gewone winkelmiddag. Een afspraak is niet nodig.", "Heeft u maar één sieraad? Dan staat u vaak vlot weer buiten met een duidelijk antwoord. Verkopen hoeft niet; de beoordeling is vrijblijvend."] },
      { h: "Van veenarbeider tot tuinder", p: ["In een plaats die groeide door turf, Norit en later de glastuinbouw, werd goud vaak gekocht als er iets te vieren viel: een trouwring, een horloge bij een jubileum, een gouden slotje aan een bloedkoralen ketting. Zulke stukken dragen niet altijd een leesbaar keurmerk. Wij stellen het gehalte dan vast met een test waar u bij bent."] },
    ],
    travel: [
      { n: "Met de bus", d: "Lijn 12 rijdt van Klazienaveen-Zuid en het centrum via Bedrijvenpark A37 en Emmen Meerdijk naar Emmen Centrum en het station." },
      { n: "Met de auto", d: "Klazienaveen heeft een eigen afrit aan de A37. Volg richting Emmen en daarna de borden naar het centrum." },
      { n: "Lopend door De Weiert", d: "De Dalipassage is een winkelpassage in het overdekte centrum. Wij zitten op nummer 29." },
    ],
    faqs: [
      { q: "Heeft De Goudman een winkel in Klazienaveen?", a: "Nee. De dichtstbijzijnde vestiging is onze winkel aan de Dalipassage 29 in Emmen, hemelsbreed ongeveer negen kilometer verderop." },
      { q: "Ik kan overdag niet weg van mijn werk. Wat nu?", a: "Op zaterdag zijn we open van 10.00 tot 16.00 uur. Daarnaast is een afspraak buiten openingstijden mogelijk." },
      { q: "Kan ik vanuit Klazienaveen ook naar Coevorden?", a: "Ja, bus 26 rijdt via Weiteveen en Schoonebeek naar Coevorden. Ons inkooppunt daar is alleen op maandag open. Emmen is voor u dichterbij." },
    ],
    services: ["goud", "goud/oud-goud-verkopen", "horloges"], nearby: ["erica", "zwartemeer", "emmer-compascuum"],
  },
  {
    slug: "erica", name: "Erica", municipality: "Emmen", region: E, nearest: "emmen", geo: [52.7170, 6.9330],
    h1: "Goud en zilver verkopen vanuit Erica",
    title: "Goud verkopen Erica (Drenthe) | De Goudman in Emmen",
    description: "Woont u in Erica en wilt u goud, zilver of een horloge verkopen? De Goudman in Emmen is dichtbij en bereikbaar met bus 44. Vrijblijvend advies.",
    lead: "Erica, genoemd naar de dopheide op het veen, ligt net ten zuiden van Emmen. Een kort ritje en uw goud of zilver ligt bij ons onder de loep.",
    sections: [
      { h: "Kort op weg, goed geholpen", p: ["Vanuit Erica rijdt u in een paar kilometer naar het centrum van Emmen. Voor een enkel sieraad hoeft u dus geen halve dag vrij te maken. Loop binnen, leg neer wat u heeft en stel uw vragen. Wij leggen uit wat we zien, van keurmerk tot gewicht."] },
      { h: "Ook voor zilver en bestek", p: ["Wij krijgen niet alleen goud op tafel. Een lade met opa's bestek, een blikje guldens, een zilveren gesp: het loont om te weten wat massief is en wat verzilverd. Op onze pagina over [zilveren bestek](/zilver/zilveren-bestek-verkopen/) ziet u waar de stempels zitten, maar u mag het ook gewoon meebrengen en aan ons overlaten."] },
    ],
    travel: [
      { n: "Met de bus", d: "Lijn 44 rijdt tussen Schoonebeek, Amsterdamscheveld, Erica, Zuidbarge en Emmen." },
      { n: "Met de fiets", d: "Hemelsbreed is het nog geen acht kilometer. Bij droog weer goed te doen, al raden we met waardevolle spullen een dichte tas aan." },
      { n: "Met de auto", d: "Rijd via Zuidbarge Emmen in en volg de borden naar het centrum en de parkeergarages." },
    ],
    faqs: [
      { q: "Moet ik vanuit Erica een afspraak maken?", a: "Dat hoeft niet. Van dinsdag tot en met zaterdag kunt u in Emmen zonder afspraak binnenlopen." },
      { q: "Kunnen jullie ook in Erica langskomen?", a: "Desgewenst komen wij bij u thuis. Dat doen we op afspraak en is vooral handig bij een nalatenschap of een zware partij zilver." },
      { q: "Is maandag een goede dag om te komen?", a: "Onze winkel in Emmen is op maandag gesloten. Op die dag vindt u ons in Coevorden, bij De Hoeksteen." },
    ],
    services: ["zilver/zilveren-bestek-verkopen", "goud/gouden-sieraden-verkopen", "zilver"], nearby: ["klazienaveen", "nieuw-amsterdam", "schoonebeek"],
  },
  {
    slug: "nieuw-amsterdam", name: "Nieuw-Amsterdam", municipality: "Emmen", region: E, nearest: "emmen", geo: [52.7170, 6.8500],
    h1: "Goud verkopen vanuit Nieuw-Amsterdam en Veenoord",
    title: "Goud verkopen Nieuw-Amsterdam en Veenoord | De Goudman",
    description: "Vanuit Nieuw-Amsterdam of Veenoord goud verkopen? U heeft de keuze: De Goudman in Emmen of op maandag in Coevorden. Beide per trein bereikbaar.",
    lead: "Weinig plaatsen liggen zo handig tussen onze twee adressen in. Van dinsdag tot en met zaterdag kiest u Emmen, op maandag Coevorden.",
    sections: [
      { h: "Twee richtingen, één trein", p: ["Station Nieuw Amsterdam ligt aan de lijn Zwolle – Emmen. De trein brengt u zonder overstap naar Emmen of naar Coevorden. Dat is prettig als u liever niet met waardevolle spullen in een parkeergarage loopt.", "Voor wie overdag werkt, is de maandag in Coevorden interessant: tussen 15.00 en 18.00 uur ontvangen we daar op afspraak."] },
      { h: "Het dorp van Van Gogh", p: ["In het najaar van 1883 logeerde Vincent van Gogh in Nieuw-Amsterdam. Het verhaal gaat dat hij zijn huisbaas betaalde met werk dat later verbrand zou zijn. Of het waar is, weet niemand zeker. De les blijft bruikbaar: laat iets bekijken voordat u het wegdoet. Dat geldt ook voor een dof kettinkje of een oud horloge."] },
    ],
    travel: [
      { n: "Met de trein", d: "Station Nieuw Amsterdam, richting Emmen of richting Coevorden en Zwolle." },
      { n: "Met de auto", d: "Via de A37 en de N34 naar Emmen of Coevorden. Afrit Veenoord ligt om de hoek." },
      { n: "Kies uw dag", d: "Maandag: Coevorden. Dinsdag tot en met zaterdag: Emmen. Op zondag zijn we gesloten." },
    ],
    faqs: [
      { q: "Welke vestiging is het dichtst bij Nieuw-Amsterdam?", a: "Emmen en Coevorden liggen hemelsbreed ongeveer even ver. Uw agenda bepaalt dus welke het handigst is." },
      { q: "Is er verschil tussen de beoordeling in Emmen en Coevorden?", a: "Nee, de manier van werken is gelijk: samen bekijken, testen, wegen en uitleg geven. Coevorden is een wekelijks inkooppunt, Emmen is onze vaste winkel." },
      { q: "Kan ik met een klein sieraad ook in Coevorden terecht?", a: "Ja, op maandag van 10.00 tot 15.00 uur zonder afspraak." },
    ],
    services: ["goud", "horloges/oude-horloges-verkopen", "verzamelingen"], nearby: ["erica", "sleen", "schoonebeek"],
  },
  {
    slug: "zwartemeer", name: "Zwartemeer", municipality: "Emmen", region: E, nearest: "emmen", geo: [52.7211, 7.0389],
    h1: "Goud verkopen vanuit Zwartemeer",
    title: "Goud verkopen Zwartemeer | De Goudman in Emmen",
    description: "Goud, sieraden of munten verkopen en woont u in Zwartemeer? De Goudman in Emmen beoordeelt uw stukken gratis, ook buitenlandse stempels.",
    lead: "Zwartemeer ligt tegen de Duitse grens. Geen wonder dat er in families sieraden uit beide landen rondgaan, met stempels die niet iedereen herkent.",
    sections: [
      { h: "Nederlandse en Duitse stempels", p: ["In Duitsland mag ook goud van een lager gehalte als goud worden verkocht, bijvoorbeeld 333 of 375. In Nederland kent u vooral 585 en 750. Een ring van over de grens kan dus anders gestempeld zijn dan u verwacht. Wij lezen het stempel, testen als dat nodig is en leggen het verschil uit.", "Hetzelfde geldt voor zilver. Op Duits bestek staat vaak 800, een gehalte dat u op Nederlands zilver zelden ziet."] },
      { h: "Een nuchtere aanpak", p: ["De eerste bewoners kwamen vanaf 1871 naar dit stuk veen, onder meer uit Twente en Duitsland. Rijk was bijna niemand. Juist daarom werden de paar gouden stukken in een familie zorgvuldig bewaard. Wilt u weten wat u heeft, dan nemen wij daar net zo zorgvuldig de tijd voor."] },
    ],
    travel: [
      { n: "Met de auto", d: "Vanaf de afrit Zwartemeer rijdt u de A37 op richting Hoogeveen en volgt u daarna Emmen." },
      { n: "Met het openbaar vervoer", d: "Kijk op 9292 voor de actuele verbinding; vanuit Klazienaveen gaat lijn 12 rechtstreeks naar Emmen Centrum." },
      { n: "Bij u thuis", d: "Woont u afgelegen of rijdt u geen auto? Vraag naar een taxatie aan huis." },
    ],
    faqs: [
      { q: "Kopen jullie goud met het stempel 333?", a: "Neem het mee. 333 betekent 8 karaat: een derde deel goud. We leggen uit wat dat voor de waarde betekent." },
      { q: "Is de winkel in Emmen op zondag open?", a: "Nee. Emmen is open van dinsdag tot en met zaterdag." },
      { q: "Kan ik munten uit Duitsland laten bekijken?", a: "Ja, buitenlandse munten zijn welkom. Zilveren markstukken en gouden munten herkennen we aan jaartal, gewicht en maat." },
    ],
    services: ["goud/gouden-sieraden-verkopen", "zilver/zilveren-munten-verkopen", "verzamelingen/nalatenschap-verkopen"], nearby: ["klazienaveen", "emmer-compascuum", "erica"],
  },
  {
    slug: "emmer-compascuum", name: "Emmer-Compascuum", municipality: "Emmen", region: E, nearest: "emmen", geo: [52.8117, 7.0386],
    h1: "Goud verkopen vanuit Emmer-Compascuum",
    title: "Goud verkopen Emmer-Compascuum | De Goudman Emmen",
    description: "Vanuit Emmer-Compascuum rijdt bus 42 rechtstreeks naar Emmen. Laat uw goud, zilver of horloge vrijblijvend beoordelen bij De Goudman.",
    lead: "In ‘Compas’ weten ze wat oude spullen waard zijn. Wij vertellen u graag of dat voor uw sieradenkistje ook in goud en zilver geldt.",
    sections: [
      { h: "Van gemene weide tot familiebezit", p: ["Een compascuum was een gezamenlijke weide, waar schaapherders van beide kanten van de grens mochten laten grazen. Pas later kwamen er vaste bewoners, een kanaal en in 1879 het dorp. Wat van iedereen was, kreeg een eigenaar.", "Eigendom speelt ook bij ons een rol. Bij verkoop verklaart u dat de stukken van u zijn en legitimeert u zich. Dat is wettelijk zo geregeld en geeft u en ons zekerheid."] },
      { h: "Handig combineren", p: ["De bus stopt bij het station in Emmen. Vandaar loopt u naar het centrum, waar onze winkel in De Weiert zit. Neem een stevige tas mee en laat sieraden in hun doosje. Komt u met iemand samen, des te beter: twee horen meer dan één."] },
    ],
    travel: [
      { n: "Met de bus", d: "Lijn 42 rijdt van Ter Apel via Barnflair of Roswinkel en Emmer-Compascuum naar Emmen." },
      { n: "Met de auto", d: "Reken op een korte rit in westelijke richting. Volg in Emmen de borden naar het centrum." },
      { n: "Afstand", d: "Hemelsbreed ongeveer tien kilometer tot de Dalipassage." },
    ],
    faqs: [
      { q: "Is er een inkooppunt in Emmer-Compascuum?", a: "Nee, u kunt terecht in onze winkel in Emmen. Voor grotere partijen kunnen we op afspraak bij u thuis komen." },
      { q: "Wat moet ik meenemen?", a: "Uw sieraden of andere stukken, eventuele papieren en een geldig legitimatiebewijs. Wilt u meer weten, lees dan [wat u meeneemt als u goud verkoopt](/kennisbank/wat-meenemen-goud-verkopen/)." },
      { q: "Kan mijn dochter voor mij verkopen?", a: "Overleg dat vooraf met ons. Degene die verkoopt, moet daartoe bevoegd zijn en zich kunnen legitimeren." },
    ],
    services: ["goud/oud-goud-verkopen", "goud", "verzamelingen/nalatenschap-verkopen"], nearby: ["ter-apel", "zwartemeer", "klazienaveen"],
  },
  {
    slug: "ter-apel", name: "Ter Apel", municipality: "Westerwolde", region: E, nearest: "emmen", geo: [52.8767, 7.0597],
    h1: "Goud verkopen vanuit Ter Apel",
    title: "Goud verkopen Ter Apel | De Goudman in Emmen",
    description: "Goud of sieraden verkopen vanuit Ter Apel? Via de N391 of met bus 42 en 73 bent u zo bij De Goudman in Emmen. Eerlijk en vrijblijvend.",
    lead: "Vanuit Ter Apel is Emmen vaak dichterbij dan u denkt: een provinciegrens over en de N391 af. Daar kijken we graag naar uw goud, zilver en horloges.",
    sections: [
      { h: "Over de Semslinie naar Emmen", p: ["Ter Apel hoort bij Groningen, maar voor veel bewoners is Emmen de logische winkelstad. Onze winkel zit in het centrum en is vijf dagen per week open. Komt u speciaal voor ons, bel dan gerust even vooraf. Zeker bij een grotere hoeveelheid is het fijn als we tijd vrijhouden."] },
      { h: "Bewaren zoals in het klooster", p: ["Het klooster van Ter Apel laat zien hoe lang iets mee kan als er zorg aan wordt besteed. Voor edelmetaal geldt dat ook, met één verschil: poetsen helpt niet. Neem kerkelijk zilver, een oude rozenkrans of een familiestuk mee zoals het uit de kast komt. Patina en kleine sporen vertellen ons juist iets over ouderdom en gebruik."] },
    ],
    travel: [
      { n: "Met de auto", d: "Neem de N391 richting Emmen." },
      { n: "Met de bus", d: "Lijn 42 rijdt via Emmer-Compascuum naar Emmen, lijn 73 via Weerdinge." },
      { n: "Tip", d: "Bij een bod vanaf € 3.000 betalen we per bank uit. U hoeft dus niet met veel contant geld terug te reizen." },
    ],
    faqs: [
      { q: "Is de reis naar Emmen de moeite voor één ring?", a: "Dat hangt van de ring af. Bel ons, lees het stempel voor en beschrijf hem. Dan zeggen we eerlijk of het zinvol is om speciaal te komen." },
      { q: "Kopen jullie ook religieus zilver?", a: "Zilveren voorwerpen bekijken we op keurmerk, gehalte en uitvoering. U moet wel de rechtmatige eigenaar zijn; bij kerkelijk bezit is dat de kerk." },
      { q: "Komen jullie ook in Groningen aan huis?", a: "Een bezoek aan huis gaat altijd in overleg. Vertel waar u woont en wat u heeft, dan bekijken we de mogelijkheden." },
    ],
    services: ["zilver", "goud", "verzamelingen/antieke-sieraden-verkopen"], nearby: ["emmer-compascuum", "stadskanaal", "exloo"],
  },
  {
    slug: "borger", name: "Borger", municipality: "Borger-Odoorn", region: E, nearest: "emmen", geo: [52.9233, 6.7931],
    h1: "Goud verkopen vanuit Borger",
    title: "Goud verkopen Borger | De Goudman in Emmen",
    description: "Woont u in Borger en wilt u goud of zilver verkopen? Over de N34 of met bus 300 bent u snel in Emmen. Gratis beoordeling bij De Goudman.",
    lead: "In Borger ligt het grootste hunebed van Nederland. Zo oud zijn uw sieraden vast niet, maar ook op kleinere schaal is het de moeite om te weten wat u bewaart.",
    sections: [
      { h: "De N34 af naar Emmen", p: ["Borger ligt aan de N34, dezelfde weg die langs Emmen en Coevorden loopt. In Emmen kunt u vijf dagen per week terecht. Rijdt u op maandag toch al door naar het zuiden, dan kunt u ook ons inkooppunt in Coevorden aandoen."] },
      { h: "Gevonden in de grond?", p: ["In een streek met hunebedden en grafheuvels duikt weleens iets op bij het spitten. Een oude munt of een stuk metaal van archeologische waarde hoort u te melden; dat kan bij de Rijksdienst voor het Cultureel Erfgoed of de gemeente. Wij kopen geen vondsten waarvan het eigendom onduidelijk is.", "Gaat het om een ring uit oma's nachtkastje, dan ligt dat anders. Die bekijken we met plezier."] },
    ],
    travel: [
      { n: "Met de auto", d: "Volg de N34 richting Emmen en neem de afslag naar het centrum." },
      { n: "Met de bus", d: "Lijn 300 en lijn 59 rijden vanuit Borger naar Emmen. Lijn 59 stopt ook in Ees, Exloo en Odoorn." },
      { n: "Afstand", d: "Hemelsbreed zo'n zeventien kilometer." },
    ],
    faqs: [
      { q: "Is er een vestiging dichter bij Borger dan Emmen?", a: "Nee, Emmen is onze dichtstbijzijnde winkel. Onze andere locatie is het maandagse inkooppunt in Coevorden." },
      { q: "Hoeveel tijd moet ik uittrekken?", a: "Voor een paar sieraden is een half uur meestal ruim genoeg. Neem voor een verzameling meer tijd, of maak een afspraak." },
      { q: "Kopen jullie munten die ik met een metaaldetector vond?", a: "Alleen als duidelijk is dat u eigenaar bent en de vondst waar nodig is gemeld. Bel bij twijfel eerst." },
    ],
    services: ["goud", "verzamelingen/munten-verkopen", "goud/gouden-sieraden-verkopen"], nearby: ["exloo", "odoorn", "stadskanaal"],
  },
  {
    slug: "odoorn", name: "Odoorn", municipality: "Borger-Odoorn", region: E, nearest: "emmen", geo: [52.8492, 6.8514],
    h1: "Goud en sieraden verkopen vanuit Odoorn",
    title: "Goud verkopen Odoorn | De Goudman in Emmen",
    description: "Vanuit Odoorn bent u zo in Emmen. Laat goud, zilveren streeksieraden of een horloge gratis en vrijblijvend beoordelen bij De Goudman.",
    lead: "Odoorn staat bekend om zijn folkloristische dansfestival SIVO. Wie streekdracht kent, weet hoeveel goud en zilver daarbij hoort.",
    sections: [
      { h: "Streeksieraden verdienen aandacht", p: ["Gouden slotjes, zilveren gespen, mutsspelden, bloedkoraal: zulke onderdelen van klederdracht zijn vaak klein maar goed gemaakt. Ze dragen geregeld een oud keurmerk of helemaal geen stempel. Voordat we iets op de weegschaal leggen, kijken we of het als sieraad of verzamelstuk interessant is.", "Meer hierover leest u op onze pagina over [antieke sieraden](/verzamelingen/antieke-sieraden-verkopen/)."] },
      { h: "Even naar Emmen", p: ["Odoorn ligt op zo'n acht kilometer hemelsbreed van Emmen. Dat maakt het makkelijk om eerst te laten kijken en later te beslissen. Een tweede keer langskomen is geen enkel probleem."] },
    ],
    travel: [
      { n: "Met de bus", d: "Lijn 59 rijdt van Gieten en Borger via Exloo en Odoorn naar Emmen." },
      { n: "Met de auto", d: "Via Klijndijk of de N34 naar Emmen." },
      { n: "Met de fiets", d: "Over Klijndijk is het een overzichtelijke rit. Berg sieraden goed op." },
    ],
    faqs: [
      { q: "Zijn onderdelen van klederdracht los te verkopen?", a: "Ja. Een los slot, een gesp of één mutsspeld kunt u gewoon aanbieden. Heeft u het geheel nog, neem dat dan ook mee." },
      { q: "Kan ik iets laten bekijken en er thuis over nadenken?", a: "Zeker. U krijgt uitleg en neemt uw spullen weer mee. Een bod geldt voor de koers van die dag." },
      { q: "Wanneer is het rustig in de winkel?", a: "Dat verschilt. Wilt u zeker zijn van een ongestoord gesprek, maak dan een afspraak via 0591 547 900." },
    ],
    services: ["verzamelingen/antieke-sieraden-verkopen", "zilver/zilveren-sieraden-verkopen", "goud"], nearby: ["exloo", "borger", "schoonoord"],
  },
  {
    slug: "exloo", name: "Exloo", municipality: "Borger-Odoorn", region: E, nearest: "emmen", geo: [52.8825, 6.8639],
    h1: "Goud verkopen vanuit Exloo",
    title: "Goud verkopen Exloo | De Goudman in Emmen",
    description: "Goud, zilver of diamanten verkopen vanuit Exloo? De Goudman in Emmen kijkt nauwkeurig en legt alles uit. Gratis en zonder verplichting.",
    lead: "Bij Exloo luistert de radiotelescoop LOFAR naar signalen uit het heelal. Wij kijken wat dichterbij: met een loep, een weegschaal en veel geduld.",
    sections: [
      { h: "Klein signaal, groot verschil", p: ["Bij edelmetaal zit de informatie vaak in tekens van nog geen millimeter. Een 5 of een 7 vooraan in een stempel maakt het verschil tussen 14 en 18 karaat. Is het stempel niet te lezen, dan zegt een test wat het oog niet ziet. We doen dat waar u bij bent en vertellen wat er gebeurt.", "Wie thuis al wil oefenen, kan beginnen met ons artikel over [14, 18 en 24 karaat](/kennisbank/verschil-14-18-24-karaat/)."] },
      { h: "Goud dat hier uit de ruimte kwam", p: ["Al het goud op aarde ontstond ooit bij gebeurtenissen in het heelal. Daardoor is het niet te maken en blijft het de moeite van hergebruiken waard. Goud dat u verkoopt, wordt omgesmolten, gezuiverd en begint aan een nieuw leven als baar of sieraad."] },
    ],
    travel: [
      { n: "Met de bus", d: "Lijn 59 verbindt Exloo via Odoorn en Klijndijk met Emmen." },
      { n: "Met de auto", d: "Neem de N34 richting Emmen." },
      { n: "Afstand", d: "Hemelsbreed ongeveer elf kilometer." },
    ],
    faqs: [
      { q: "Kunnen jullie ook diamanten beoordelen?", a: "Ja. We kijken naar karaat, kleur, zuiverheid en slijpvorm, en baseren ons op erkende normen zoals GIA en IGI." },
      { q: "Beschadigt een goudtest mijn sieraad?", a: "Er is maar een heel klein spoor van het metaal nodig. Wilt u het sieraad misschien houden, zeg dat dan vooraf." },
      { q: "Kan ik telefonisch een prijs krijgen?", a: "Nee. Zonder gehalte en gewicht te controleren is een bedrag niet betrouwbaar. Uitleg vooraf geven we wel." },
    ],
    services: ["goud", "diamanten", "goud/gebroken-goud-verkopen"], nearby: ["odoorn", "borger", "ter-apel"],
  },
  {
    slug: "stadskanaal", name: "Stadskanaal", municipality: "Stadskanaal", region: E, nearest: "emmen", geo: [52.9895, 6.9504],
    h1: "Goud verkopen vanuit Stadskanaal",
    title: "Goud verkopen Stadskanaal | De Goudman in Emmen",
    description: "Vanuit Stadskanaal en Musselkanaal rijden bussen rechtstreeks naar Emmen. Bereid uw bezoek aan De Goudman goed voor met deze tips.",
    lead: "De ‘Knoal’ is lang en Emmen ligt niet om de hoek. Daarom helpen we u hier om in één bezoek alles geregeld te krijgen.",
    sections: [
      { h: "Eén rit, alles mee", p: ["Vanuit Stadskanaal is het hemelsbreed ruim twintig kilometer naar Emmen. Kijk daarom vooraf goed rond in huis. Neem behalve goud ook zilver, munten, horloges en tandgoud mee. Wij beoordelen alles in één keer.", "Vergeet uw legitimatiebewijs niet. Zonder kunnen we wel kijken, maar niet inkopen. Vanaf € 3.000 betalen we per bank, dus houd uw rekeningnummer bij de hand."] },
      { h: "Jubileumhorloges en dienstgeschenken", p: ["Bij grote werkgevers was een horloge of gouden speld bij een jubileum heel gewoon, en Stadskanaal had met Philips jarenlang zo'n werkgever. Zulke geschenken zijn soms massief goud en soms verguld. De inscriptie staat vaak precies naast het stempel. Neem ze gerust mee, dan zoeken wij het uit."] },
    ],
    travel: [
      { n: "Met de bus", d: "Lijn 73 rijdt via Musselkanaal en Ter Apel naar Emmen. Lijn 74 gaat via Valthermond en Valthe." },
      { n: "Met de auto", d: "Rijd via de N374 of N378 naar de N34 en volg die naar Emmen, of kies de route door de Kanaalstreek en Ter Apel." },
      { n: "Eerst bellen", d: "Bij een grote partij bespreken we vooraf wat u heeft. Dat scheelt u een onnodige rit." },
    ],
    faqs: [
      { q: "Is er een trein van Stadskanaal naar Emmen?", a: "Op dit moment niet. Er rijden wel rechtstreekse bussen. Plannen voor een nieuwe spoorverbinding zijn er, maar daar heeft u nu nog niets aan." },
      { q: "Kunnen jullie naar Stadskanaal komen?", a: "Een taxatie aan huis is mogelijk in overleg. Vertel ons om hoeveel en wat voor stukken het gaat." },
      { q: "Kan ik iets opsturen in plaats van langskomen?", a: "Neem daarvoor altijd eerst contact op. Op de pagina [inkoop per post](/inkoop-per-post/) leest u hoe dat gaat." },
    ],
    services: ["horloges/gouden-horloges-verkopen", "goud", "goud/tandgoud-verkopen"], nearby: ["ter-apel", "borger", "exloo"],
  },
  {
    slug: "dalen", name: "Dalen", municipality: "Coevorden", region: C, nearest: "coevorden", geo: [52.6992, 6.7556],
    h1: "Goud verkopen vanuit Dalen",
    title: "Goud verkopen Dalen | De Goudman in Coevorden",
    description: "Dalen ligt vlak bij ons inkooppunt in Coevorden. Iedere maandag beoordelen we daar goud, zilver, sieraden en horloges. Vrijblijvend.",
    lead: "Vanaf Dalen is het nog geen vijf kilometer naar De Hoeksteen in Coevorden. Op maandag zitten wij daar voor u klaar.",
    sections: [
      { h: "Maandag dichtbij huis", p: ["Ons inkooppunt in Coevorden is sinds maandag 21 december open. Voor inwoners van Dalen scheelt dat de rit naar Emmen. Van 10.00 tot 15.00 uur loopt u binnen, daarna ontvangen we tot 18.00 uur op afspraak.", "Komt maandag niet uit? De trein brengt u ook zonder overstap naar Emmen, waar onze winkel van dinsdag tot en met zaterdag open is."] },
      { h: "Van de esdorpen", p: ["In oude boerderijen en families op het zand rond Dalen bleven kisten en kabinetten lang op dezelfde plek. Achterin ligt vaak iets waar niemand meer aan dacht: een zilveren beugel, een doos met guldens, een afgedankte trouwring. Gooi zulke vondsten niet weg voordat u weet wat het is."] },
    ],
    travel: [
      { n: "Met de trein", d: "De stoptrein stopt in Dalen. Coevorden is de volgende halte." },
      { n: "Met de fiets", d: "Hemelsbreed iets meer dan vier kilometer: goed te fietsen." },
      { n: "Met de bus", d: "Lijn 25 rijdt op werkdagen beperkt tussen Zweeloo, Oosterhesselen, Dalen en Coevorden." },
    ],
    faqs: [
      { q: "Waar zit het inkooppunt in Coevorden precies?", a: "In De Hoeksteen, Rabenhauptstraat 1. Bekijk de [locatiepagina](/locatie/coevorden/) voor de route." },
      { q: "Kan ik in Dalen ook op dinsdag terecht?", a: "Op dinsdag is Coevorden gesloten, maar Emmen is dan open van 10.00 tot 17.00 uur." },
      { q: "Moet ik voor vier uur 's middags een afspraak maken?", a: "Ja. In Coevorden werken we op maandag vanaf 15.00 uur alleen op afspraak. Bel 06 518 971 75." },
    ],
    services: ["goud/oud-goud-verkopen", "zilver/zilveren-munten-verkopen", "zilver"], nearby: ["oosterhesselen", "schoonebeek", "gramsbergen"],
  },
  {
    slug: "sleen", name: "Sleen", municipality: "Coevorden", region: C, nearest: "emmen", geo: [52.7733, 6.8019],
    h1: "Goud verkopen vanuit Sleen",
    title: "Goud verkopen Sleen | De Goudman in Emmen of Coevorden",
    description: "Sleen hoort bij Coevorden, maar Emmen is dichterbij. De Goudman heeft in beide plaatsen een adres. Bekijk wat voor u handig is.",
    lead: "De toren van Sleen ziet u van ver, en vanaf Sleen is ook Emmen dichtbij. Onze winkel ligt hemelsbreed op zo'n zeven kilometer.",
    sections: [
      { h: "Gemeente Coevorden, winkel in Emmen", p: ["Op papier hoort Sleen bij Coevorden, maar voor een bezoek aan De Goudman is Emmen meestal praktischer: dichterbij en vijf dagen per week open. Alleen op maandag is het andersom, want dan is Emmen dicht en vindt u ons in Coevorden."] },
      { h: "Kerkzilver, bestek en erfstukken", p: ["Zilver uit een Drents dorp is vaak gebruiksgoed geweest: een geboortelepel, een beugeltas, bestek dat alleen met Kerst op tafel kwam. Kijk eens op de achterkant van de steel naar een leeuwtje en een letter. Daarmee kunnen we gehalte en bouwjaar achterhalen. Weten waar u op moet letten? Lees hoe u [echt zilver herkent](/kennisbank/echt-zilver-herkennen/)."] },
    ],
    travel: [
      { n: "Met de bus", d: "Lijn 21 komt van Assen en Schoonoord en rijdt via Sleen en Erm naar Emmen." },
      { n: "Met de auto", d: "Via Erm en de N34 rijdt u zowel richting Emmen als Coevorden." },
      { n: "Te voet verder", d: "In Emmen is het centrum autoluw. Vanaf een parkeergarage loopt u naar De Weiert." },
    ],
    faqs: [
      { q: "Is Emmen of Coevorden handiger vanuit Sleen?", a: "Emmen ligt dichterbij. Kies Coevorden als u op maandag tijd heeft." },
      { q: "Koopt De Goudman ook los zilveren bestek?", a: "Ja. Losse lepels en vorken worden op gehalte en gewicht beoordeeld. Een complete cassette bekijken we eerst als geheel." },
      { q: "Kan ik met mijn buurvrouw samen komen?", a: "Graag zelfs. We houden de stukken van iedereen apart, zodat er geen verwarring ontstaat." },
    ],
    services: ["zilver/zilveren-bestek-verkopen", "goud", "zilver/verzilverd-verkopen"], nearby: ["oosterhesselen", "schoonoord", "nieuw-amsterdam"],
  },
  {
    slug: "schoonebeek", name: "Schoonebeek", municipality: "Emmen", region: C, nearest: "coevorden", geo: [52.6625, 6.8847],
    h1: "Goud verkopen vanuit Schoonebeek",
    title: "Goud verkopen Schoonebeek | De Goudman Coevorden en Emmen",
    description: "Vanuit Schoonebeek naar De Goudman: bus 26 gaat naar Coevorden, bus 44 naar Emmen. Goud, zilver en sieraden vrijblijvend laten beoordelen.",
    lead: "In Schoonebeek weten ze dat er onder een gewoon oppervlak iets kostbaars kan zitten. Voor een la met oude sieraden geldt hetzelfde.",
    sections: [
      { h: "Zwart goud en geel goud", p: ["De jaknikkers maakten Schoonebeek bekend als oliedorp. Olie moet worden geraffineerd voordat u er iets aan heeft, en met goud gaat het net zo. Oude sieraden worden omgesmolten en gescheiden van koper, zilver en andere metalen, tot er zuiver goud overblijft.", "Voor u als verkoper is vooral het begin van dat proces van belang: weten hoeveel goud er in uw stukken zit. Dat bepalen we samen aan tafel."] },
      { h: "Twee kanten op", p: ["Coevorden is hemelsbreed iets dichterbij, Emmen is vaker open. Het hangt dus van uw dag af. Op maandag rijdt u naar het westen, de rest van de week naar het noorden."] },
    ],
    travel: [
      { n: "Met de bus naar Coevorden", d: "Lijn 26 rijdt van Emmen via Klazienaveen, Weiteveen en Schoonebeek naar Coevorden." },
      { n: "Met de bus naar Emmen", d: "Lijn 44 gaat via Amsterdamscheveld en Erica." },
      { n: "Met de auto", d: "Beide plaatsen liggen op korte rijafstand. Naar De Hoeksteen in Coevorden is het ongeveer tien kilometer hemelsbreed." },
    ],
    faqs: [
      { q: "Wat wordt er van mijn goud gemaakt?", a: "Na het smelten en zuiveren wordt het 24 karaat goud. Dat komt als baar of via een juwelier als nieuw sieraad terug in omloop." },
      { q: "Hoe laat kan ik op maandag in Coevorden terecht?", a: "Zonder afspraak van 10.00 tot 15.00 uur. Van 15.00 tot 18.00 uur alleen op afspraak." },
      { q: "Is er in de avond iets mogelijk?", a: "Afspraken buiten openingstijden zijn mogelijk. Bel om te overleggen wat haalbaar is." },
    ],
    services: ["goud/gebroken-goud-verkopen", "goud", "goud/goudbaren-verkopen"], nearby: ["erica", "nieuw-amsterdam", "dalen"],
  },
  {
    slug: "schoonoord", name: "Schoonoord", municipality: "Coevorden", region: C, nearest: "emmen", geo: [52.8458, 6.7556],
    h1: "Goud en zilver verkopen vanuit Schoonoord",
    title: "Goud verkopen Schoonoord | De Goudman in Emmen",
    description: "Woont u in Schoonoord en wilt u weten wat uw goud, zilver of munten zijn? Bus 21 brengt u naar De Goudman in Emmen. Vrijblijvend.",
    lead: "Schoonoord is het dorp van de reuzen Ellert en Brammert. Volgens de sage verstopten zij hun buit op het veld. Die van u ligt waarschijnlijk gewoon in een la.",
    sections: [
      { h: "Uw eigen schat in kaart", p: ["U hoeft geen kist met goud te hebben om bij ons langs te komen. Begin met wat er ligt: een ketting met een kapot slotje, een spaarpot met zilveren tientjes, een horloge dat stilstaat. Leg soort bij soort, of laat dat aan ons over.", "Na een bezoek weet u wat echt is en wat niet. Ook als u niets verkoopt, heeft u er iets aan."] },
      { h: "Praktisch voor het Ellertsveld", p: ["Schoonoord ligt tussen Emmen, Assen en Coevorden. Naar onze winkel in Emmen is het hemelsbreed zo'n twaalf kilometer. Komt u met iemand die slecht ter been is, vertel dat dan als u belt. Een bezoek bij u thuis behoort tot de mogelijkheden."] },
    ],
    travel: [
      { n: "Met de bus", d: "Lijn 21 (Assen – Emmen) stopt in Schoonoord en gaat via Sleen en Erm naar Emmen." },
      { n: "Met de auto", d: "Rijd via Sleen naar de N34, of binnendoor richting Emmen." },
      { n: "Openingstijden", d: "Dinsdag tot en met vrijdag van 10.00 tot 17.00 uur, zaterdag tot 16.00 uur." },
    ],
    faqs: [
      { q: "Kan ik een spaarpot vol oude munten meenemen?", a: "Ja, neem de hele pot mee. We scheiden zilver van nikkel en kijken of er bijzondere jaartallen tussen zitten." },
      { q: "Wat als blijkt dat mijn ketting niet van goud is?", a: "Dan zeggen we dat, en we laten zien waaraan we dat herkennen. U bent ons niets verschuldigd." },
      { q: "Zijn jullie in de zomer ook gewoon open?", a: "De tijden op onze [locatiepagina](/locatie/) zijn leidend. Komt u van ver, bel dan voor de zekerheid even." },
    ],
    services: ["verzamelingen/munten-verkopen", "goud", "verzamelingen/nalatenschap-verkopen"], nearby: ["sleen", "odoorn", "borger"],
  },
  {
    slug: "oosterhesselen", name: "Oosterhesselen", municipality: "Coevorden", region: C, nearest: "coevorden", geo: [52.7572, 6.7194],
    h1: "Goud en sieraden verkopen vanuit Oosterhesselen",
    title: "Goud verkopen Oosterhesselen | De Goudman",
    description: "Oosterhesselen ligt tussen Coevorden en Emmen. Laat uw sieraden, diamanten of zilver gratis beoordelen bij De Goudman. Ook op afspraak.",
    lead: "Rond de brink van Oosterhesselen en landgoed De Klencke hoort rust bij het leven. Aan onze taxatietafel ook: u bepaalt het tempo.",
    sections: [
      { h: "Even ver naar twee adressen", p: ["Hemelsbreed scheelt het maar een paar kilometer: Coevorden ligt iets dichterbij, Emmen is vaker open. Heeft u iets waar u ongestoord over wilt praten, zoals een verlovingsring of familiesieraden, kies dan een afspraak. In Coevorden kan dat op maandag tussen 15.00 en 18.00 uur."] },
      { h: "Sieraden met een geschiedenis", p: ["Bij oudere sieraden kijken we naar de hele geschiedenis: wie maakte het, is er ooit iets gerepareerd, zijn de stenen origineel? Een broche met roosdiamantjes is iets anders dan een paar gram goud. Daarom beoordelen we zulke stukken als sieraad, en rekenen we pas daarna met gewicht en gehalte."] },
    ],
    travel: [
      { n: "Met de auto", d: "Oosterhesselen heeft een eigen afrit aan de A37. Bij knooppunt Holsloot kiest u de N34 naar Coevorden of Emmen." },
      { n: "Met de bus naar Emmen", d: "Lijn 27 (Hoogeveen – Emmen) stopt in Oosterhesselen." },
      { n: "Met de bus naar Coevorden", d: "Lijn 25 rijdt op werkdagen beperkt via Dalen naar Coevorden." },
    ],
    faqs: [
      { q: "Kan ik een afspraak maken voor een verlovingsring?", a: "Ja. Bel 0591 547 900 voor Emmen of 06 518 971 75 voor Coevorden. We nemen er de tijd voor." },
      { q: "Zijn roosdiamanten nog iets waard?", a: "Dat hangt af van grootte, staat en het sieraad waarin ze zitten. Laat ze vooral in de zetting zitten." },
      { q: "Blijven mijn sieraden in zicht?", a: "Ja. Van de eerste blik tot de weegschaal gebeurt alles in uw aanwezigheid." },
    ],
    services: ["diamanten/sieraden-met-diamanten-verkopen", "verzamelingen/antieke-sieraden-verkopen", "goud"], nearby: ["dalen", "sleen", "hoogeveen"],
  },
  {
    slug: "hardenberg", name: "Hardenberg", municipality: "Hardenberg", region: C, nearest: "coevorden", geo: [52.5758, 6.6194],
    h1: "Goud verkopen vanuit Hardenberg",
    title: "Goud verkopen Hardenberg | De Goudman in Coevorden",
    description: "Goud of zilver verkopen vanuit Hardenberg? Per trein of over de N34 naar ons inkooppunt in Coevorden. Iedere maandag, gratis en vrijblijvend.",
    lead: "Van Hardenberg naar Coevorden is één stationnetje overslaan. Op maandag kunt u bij ons inkooppunt in De Hoeksteen terecht met goud, zilver, sieraden en horloges.",
    sections: [
      { h: "Coevorden op maandag, Emmen de rest van de week", p: ["De trein tussen Zwolle en Emmen stopt in Hardenberg, Coevorden en Emmen. U kunt dus op alle dagen dat wij open zijn rechtstreeks naar ons toe. Voor de meeste mensen uit Hardenberg is Coevorden het handigst, omdat het hemelsbreed maar twaalf kilometer is.", "Werkt u overdag? Tussen 15.00 en 18.00 uur ontvangen we in Coevorden op afspraak. Bel daarvoor 06 518 971 75."] },
      { h: "Goud verkopen zonder druk", p: ["In een stad met veel winkels en marktdagen is een aanbod snel gedaan. Wij werken liever andersom: eerst uitleg, dan een bod, dan bedenktijd. U ziet hoe we testen en wegen en hoort hoe het bedrag tot stand komt. Bevalt het niet, dan neemt u alles weer mee."] },
      { h: "Vergelijken mag", p: ["Wilt u meerdere aanbiedingen vergelijken, vraag dan overal naar dezelfde drie dingen: het vastgestelde gehalte, het gewogen gewicht en de koers waarmee is gerekend. Alleen dan vergelijkt u eerlijk. In [Hoe verkoop ik mijn oude sieraden?](/kennisbank/oude-sieraden-verkopen/) zetten we het op een rij."] },
    ],
    travel: [
      { n: "Met de trein", d: "Direct vanuit station Hardenberg naar Coevorden. De stoptrein stopt onderweg ook in Gramsbergen." },
      { n: "Met de auto", d: "Volg de N34 naar Coevorden. Doorrijden naar Emmen kan over dezelfde weg." },
      { n: "Afspraak na het werk", d: "Alleen op maandag en alleen als u vooraf belt." },
    ],
    faqs: [
      { q: "Zit De Goudman ook in Hardenberg?", a: "Nee. We hebben een winkel in Emmen en een wekelijks inkooppunt in Coevorden." },
      { q: "Kan ik in Coevorden alles verkopen wat ook in Emmen kan?", a: "U kunt er terecht met goud, zilver, sieraden, munten, horloges en andere edelmetalen. Heeft u iets bijzonders of een grote partij, bel dan eerst." },
      { q: "Hoe word ik in Coevorden uitbetaald?", a: "Volgens dezelfde regels als in Emmen: contant tot en met € 2.999,99, en vanaf € 3.000 het volledige bedrag via de bank." },
      { q: "Is het inkooppunt elke maandag open?", a: "Ja, iedere maandag. Valt de maandag op een feestdag, controleer dan vooraf of we er zijn." },
    ],
    services: ["goud", "zilver", "horloges", "diamanten"], nearby: ["gramsbergen", "dedemsvaart", "dalen"],
  },
  {
    slug: "hoogeveen", name: "Hoogeveen", municipality: "Hoogeveen", region: C, nearest: "coevorden", geo: [52.7225, 6.4764],
    h1: "Goud verkopen vanuit Hoogeveen",
    title: "Goud verkopen Hoogeveen | De Goudman Coevorden en Emmen",
    description: "Goud verkopen vanuit Hoogeveen? Over de A37 rijdt u naar De Goudman in Emmen of op maandag naar Coevorden. Lees hoe u zich voorbereidt.",
    lead: "Hoogeveen ligt aan het begin van de A37. Aan de andere kant van die weg vindt u ons: van dinsdag tot en met zaterdag in Emmen, op maandag in Coevorden.",
    sections: [
      { h: "Welke route kiest u?", p: ["Voor Coevorden verlaat u de A37 bij knooppunt Holsloot of rijdt u binnendoor via Nieuwlande en Dalerpeel. Voor Emmen blijft u op de A37 en volgt u daarna de N34. Hemelsbreed is Coevorden ongeveer negentien kilometer en Emmen bijna dertig."] },
      { h: "Goed voorbereid op pad", p: ["Omdat u iets verder rijdt, is het handig om vooraf te bellen. Vertel wat u heeft en welke stempels u ziet. We kunnen dan inschatten hoeveel tijd nodig is en of er papieren zijn die u beter kunt meenemen.", "Heeft u meer dan alleen goud? Neem het dan allemaal mee. Een horloge, een doos zilver of een map met munten beoordelen we in hetzelfde bezoek."] },
      { h: "Een stad die van graven weet", p: ["Hoogeveen begon in de zeventiende eeuw als veenkolonie. Turf bracht werk en later winkels en juweliers. In veel families gaan nog sieraden rond uit die bloeiperiode. Een meesterteken of jaarletter vertelt ons of zo'n stuk ouder is dan u dacht."] },
    ],
    travel: [
      { n: "Met de auto", d: "A37 richting Emmen. Bij Holsloot kruist u de N34 voor Coevorden." },
      { n: "Met de bus naar Emmen", d: "Lijn 27 rijdt via Geesbrug, Oosterhesselen en Zweeloo naar Emmen." },
      { n: "Met de bus naar Coevorden", d: "Lijn 33 rijdt overdag op werkdagen via Hollandscheveld, Elim en Nieuwlande. Controleer de tijden voor de maandag." },
    ],
    faqs: [
      { q: "Heeft De Goudman een filiaal in Hoogeveen?", a: "Nee. Emmen en Coevorden zijn onze enige twee locaties." },
      { q: "Is langskomen in Emmen of Coevorden beter?", a: "Op maandag Coevorden, op andere dagen Emmen. Voor een grote verzameling raden we een afspraak in Emmen aan." },
      { q: "Kunnen jullie bij mij in Hoogeveen thuis komen?", a: "Dat kan in overleg. Een bezoek aan huis is vooral zinvol bij een nalatenschap of zware partij." },
      { q: "Kan ik vooraf een indicatie krijgen?", a: "We geven graag uitleg, maar een bedrag noemen we pas nadat gehalte en gewicht zijn vastgesteld." },
    ],
    services: ["goud", "verzamelingen/nalatenschap-verkopen", "horloges", "zilver"], nearby: ["oosterhesselen", "dalen", "dedemsvaart"],
  },
  {
    slug: "gramsbergen", name: "Gramsbergen", municipality: "Hardenberg", region: C, nearest: "coevorden", geo: [52.6103, 6.6728],
    h1: "Goud verkopen vanuit Gramsbergen",
    title: "Goud verkopen Gramsbergen | De Goudman in Coevorden",
    description: "Gramsbergen ligt één treinhalte van Coevorden. Op maandag kunt u bij De Goudman binnenlopen met goud, zilver, munten en sieraden.",
    lead: "Van Gramsbergen naar Coevorden is het één halte met de stoptrein. Een ring of armband laten bekijken past daarmee in een maandagochtend.",
    sections: [
      { h: "Snel heen, rustig aan tafel", p: ["Hemelsbreed ligt Coevorden op ruim zeven kilometer. Bij ons inkooppunt in De Hoeksteen loopt u tussen 10.00 en 15.00 uur zonder afspraak binnen. We beginnen altijd met kijken: wat heeft u, waar komt het vandaan en welke stempels zien we?"] },
      { h: "Een stadje aan de Vecht", p: ["Gramsbergen kreeg in 1442 stadsrechten en is altijd klein gebleven. In zulke plaatsen gaat familiebezit vaak lang mee. Een trouwring van een overgrootmoeder kan nog het oude eikenblad dragen, het teken dat lang voor kleine stukken van 14 karaat is gebruikt. Slijt zo'n teken weg, dan is het goud er nog steeds.", "Meer over oude stempels leest u bij [oud goud verkopen](/goud/oud-goud-verkopen/)."] },
    ],
    travel: [
      { n: "Met de trein", d: "De stoptrein Zwolle – Emmen stopt in Gramsbergen; Coevorden is de volgende halte." },
      { n: "Met de auto", d: "Over de N34 rijdt u in één keer naar Coevorden." },
      { n: "Met de fiets", d: "Via De Haandrik en langs het water is het een mooie route van zo'n acht kilometer of iets meer." },
    ],
    faqs: [
      { q: "Mijn trouwring heeft een klein blaadje als stempel. Wat is dat?", a: "Waarschijnlijk een eikenblad, een oud Nederlands teken voor klein goudwerk van 14 karaat. We controleren het gehalte alsnog." },
      { q: "Kan ik op zaterdag in Coevorden terecht?", a: "Nee, Coevorden is alleen op maandag. Op zaterdag bent u van 10.00 tot 16.00 uur welkom in Emmen." },
      { q: "Moet ik gepast geld of iets anders meenemen?", a: "Nee, alleen uw spullen en een geldig legitimatiebewijs." },
    ],
    services: ["goud/oud-goud-verkopen", "goud/gouden-sieraden-verkopen", "zilver"], nearby: ["hardenberg", "dalen", "dedemsvaart"],
  },
  {
    slug: "dedemsvaart", name: "Dedemsvaart", municipality: "Hardenberg", region: C, nearest: "coevorden", geo: [52.6000, 6.4670],
    h1: "Goud verkopen vanuit Dedemsvaart",
    title: "Goud verkopen Dedemsvaart | De Goudman in Coevorden",
    description: "Goud, zilver of horloges verkopen vanuit Dedemsvaart? Rijd over de N377 naar ons inkooppunt in Coevorden. Iedere maandag, vrijblijvend.",
    lead: "Een baron groef hier een kanaal en er ontstond een plaats. Wij doen het kleinschaliger: één tafel, één weegschaal en aandacht voor wat u meebrengt.",
    sections: [
      { h: "Over de N377 naar Coevorden", p: ["Vanuit Dedemsvaart rijdt u via Lutten en Slagharen richting Coevorden. Hemelsbreed is het ongeveer twintig kilometer. Plan uw bezoek op maandag tussen 10.00 en 15.00 uur, of bel voor een afspraak later op de middag."] },
      { h: "Laat het groeien of laat het gaan", p: ["In de Tuinen Mien Ruys ziet u hoe weloverwogen keuzes een tuin beter maken. Bij het opruimen van een sieradenkist werkt het net zo. Leg drie stapeltjes: wat u draagt, wat u bewaart om de herinnering en wat u los kunt laten. Met de laatste stapel komt u naar ons.", "Twijfelgevallen mogen ook mee. Een beoordeling is kosteloos en helpt vaak om te kiezen."] },
    ],
    travel: [
      { n: "Met de auto", d: "Volg de N377 via Lutten en Slagharen naar Coevorden." },
      { n: "Met de bus", d: "Lijn 29 rijdt vanuit Zwolle via Dedemsvaart naar Slagharen; het laatste deel naar Coevorden wordt alleen in de spits gereden." },
      { n: "Eerst bellen", d: "Bel 06 518 971 75 als u zeker wilt zijn van een vrij moment." },
    ],
    faqs: [
      { q: "Is er een inkooppunt van De Goudman in Dedemsvaart?", a: "Nee, het dichtstbijzijnde adres is De Hoeksteen in Coevorden, op maandag." },
      { q: "Ik weet niet wat ik moet houden en wat weg mag. Helpen jullie daarbij?", a: "We vertellen wat iets is en wat we ervoor zouden bieden. De keuze blijft helemaal aan u en we dringen nergens op aan." },
      { q: "Kan ik ook na 15.00 uur komen?", a: "Ja, tot 18.00 uur, maar dan alleen als u een afspraak heeft." },
    ],
    services: ["goud/gouden-sieraden-verkopen", "zilver/zilveren-sieraden-verkopen", "horloges"], nearby: ["hardenberg", "gramsbergen", "hoogeveen"],
  },
];

/** Beide reeksen samen: de eerste negentien plaatsen en de uitbreiding uit cities-more.ts. */
const data: City[] = [...first, ...moreCities];

const POINT = { emmen: [52.785, 6.8976], coevorden: [52.661, 6.7405] } as const;

function distance(a: readonly number[], b: readonly number[]) {
  const r = Math.PI / 180;
  const x = Math.sin(((b[0] - a[0]) * r) / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(((b[1] - a[1]) * r) / 2) ** 2;
  return Math.round(12742 * Math.asin(Math.sqrt(x)));
}

export const cities = data.map((c) => ({
  ...c,
  path: `/goud-verkopen-${c.slug}/`,
  km: { emmen: distance(c.geo, POINT.emmen), coevorden: distance(c.geo, POINT.coevorden) },
}));
export type CityPage = (typeof cities)[number];

export const getCity = (slug: string) => {
  const c = cities.find((x) => x.slug === slug);
  if (!c) throw new Error(`Onbekende plaats: ${slug}`);
  return c;
};
export const cityRegions = [E, C].map((region) => ({ region, cities: cities.filter((c) => c.region === region) }));

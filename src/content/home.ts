import type { QA } from "./types";
import type { ImageKey } from "./images";

export const homeRows: { href: string; label: string; text: string; image: ImageKey }[] = [
  { href: "/goud/", label: "Goud", text: "Sieraden, munten, baren, tandgoud en gebroken goud.", image: "oud-goud" },
  { href: "/zilver/", label: "Zilver", text: "Bestek, sieraden, munten en baren, massief of verzilverd.", image: "zilveren-bestek" },
  { href: "/platina/", label: "Platina", text: "Ringen, sieraden en andere stukken van platina.", image: "platina-ringen" },
  { href: "/diamanten/", label: "Diamanten", text: "Losse stenen, ringen en sieraden met diamant.", image: "diamant-ring" },
  { href: "/horloges/", label: "Horloges", text: "Luxe merken, gouden horloges en oude zakhorloges.", image: "horloges" },
  { href: "/verzamelingen/", label: "Verzamelingen", text: "Munten, antieke sieraden of een hele nalatenschap.", image: "erfstukken" },
];

export const homeSteps = [
  { n: "U komt langs", d: "Neem mee wat u wilt laten bekijken en een geldig legitimatiebewijs. In Emmen heeft u geen afspraak nodig." },
  { n: "Wij bekijken en testen", d: "We zoeken met de loep naar keurmerken. Ontbreken die, dan stellen we het gehalte vast met een chemische analyse." },
  { n: "U kijkt mee op de weegschaal", d: "Wij wegen op een geijkte weegschaal. Gehalte, gewicht en de koers van de dag bepalen samen de waarde." },
  { n: "U krijgt een vrijblijvend bod", d: "Wij leggen uit hoe het bedrag is opgebouwd. Daarna beslist u zelf, zonder druk." },
  { n: "Direct uitbetaald", d: "Gaat u akkoord, dan betalen we meteen: contant tot en met € 2.999,99 en vanaf € 3.000 per bank." },
];

export const homeFaqs: QA[] = [
  { q: "Moet ik een afspraak maken om mijn goud te laten taxeren?", a: "Nee. In Emmen loopt u van dinsdag tot en met zaterdag gewoon binnen. In Coevorden kan dat op maandag van 10.00 tot 15.00 uur; van 15.00 tot 18.00 uur werken we daar op afspraak." },
  { q: "Kost een taxatie geld?", a: "Nee, de beoordeling is gratis en verplicht u tot niets. Besluit u om niet te verkopen, dan neemt u alles weer mee naar huis." },
  { q: "Hoe wordt de waarde van mijn goud bepaald?", a: "We kijken naar het gehalte, het gewicht en de goudkoers van de dag. U ziet de weegschaal en krijgt uitleg bij elke stap. Meer hierover staat op onze pagina over [de werkwijze](/werkwijze/)." },
  { q: "Word ik contant betaald?", a: "Tot en met € 2.999,99 kan dat contant. Bedragen vanaf € 3.000 maken we over naar uw bankrekening." },
  { q: "Waarom moet ik mij legitimeren?", a: "Bij inkoop is legitimatie verplicht. Wij registreren de verkoop in het Digitaal Opkoop Register (DOR), zoals beschreven in onze [algemene voorwaarden](/algemene-voorwaarden/)." },
  { q: "Kopen jullie ook kapotte sieraden of losse stukjes goud?", a: "Ja. Een geknapte ketting of een halve oorbel bevat evenveel goud als een gave. Lees meer over [gebroken goud verkopen](/goud/gebroken-goud-verkopen/)." },
  { q: "Kunnen jullie ook bij mij thuis komen?", a: "Desgewenst wel, discreet en op afspraak. Dat is vooral prettig bij een nalatenschap of een grote verzameling. Kijk bij [taxatie aan huis](/taxatie-aan-huis/) hoe dat gaat." },
  { q: "Ik weet niet of mijn sieraden echt goud zijn. Mag ik ze toch meenemen?", a: "Graag zelfs. We kijken het samen met u na. Ook als het verguld blijkt te zijn, heeft u in elk geval duidelijkheid." },
];

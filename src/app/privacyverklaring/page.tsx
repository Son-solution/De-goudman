import Link from "next/link";
import { CookieButton } from "@/components/CookieConsent";
import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Privacyverklaring en cookiebeleid | De Goudman", description: "Lees hoe De Goudman omgaat met uw persoonsgegevens en cookies, en welke rechten u heeft op inzage, correctie en verwijdering.", path: "/privacyverklaring/" });

/* De tekst is overgenomen van degoudman.nl (24 december 2026). Alleen de laatste alinea "Cookies op deze website" is toegevoegd. */
export default function Page() {
  return (
    <LegalPage title="Privacyverklaring" path="/privacyverklaring/">
      <h2>Privacy en cookiebeleid</h2>
      <p><strong>De Goudman</strong>, gevestigd aan <strong>Dalipassage 29, 7811 DA Emmen</strong>, respecteert de privacy van alle gebruikers van haar website en draagt er zorg voor dat de persoonlijke informatie die u ons verstrekt vertrouwelijk wordt behandeld. Wij gebruiken deze gegevens uitsluitend met uw toestemming en alleen voor de doeleinden waarvoor ze verstrekt zijn.</p>
      <p>De Goudman zal uw persoonlijke gegevens <strong>nooit verkopen of aan derden verstrekken</strong>, tenzij dit wettelijk verplicht is of noodzakelijk voor de uitvoering van onze dienstverlening.</p>
      <p>Door gebruik te maken van deze website geeft u aan akkoord te gaan met dit privacy- en cookiebeleid.</p>
      <h2>Cookies</h2>
      <p>Cookies zijn kleine tekstbestanden die op uw computer of mobiele apparaat worden opgeslagen wanneer u een website bezoekt.</p>
      <p>Cookies zijn veilig en worden niet gebruikt om privégegevens of wachtwoorden te verzamelen.</p>
      <p>De Goudman gebruikt cookies om de volgende redenen:</p>
      <ul>
        <li>Om u efficiënt door de website te laten navigeren.</li>
        <li>Om uw voorkeuren te onthouden, zodat u deze niet steeds opnieuw hoeft in te vullen.</li>
        <li>Om de prestaties en gebruikservaring van de website te verbeteren.</li>
        <li>Om informatie en advertenties beter af te stemmen op uw interesses.</li>
      </ul>
      <h2>Soorten cookies die wij gebruiken</h2>
      <p><strong>Noodzakelijke cookies</strong><br />Deze zijn nodig om de website goed te laten functioneren en om basisfuncties mogelijk te maken.</p>
      <p><strong>Prestatiecookies</strong><br />Deze verzamelen anonieme informatie over hoe bezoekers onze site gebruiken, zoals welke pagina’s vaak bezocht worden. Dit helpt ons de website te optimaliseren.</p>
      <p><strong>Advertentiecookies</strong><br />Deze zorgen ervoor dat advertenties beter aansluiten bij uw interesses. Hierbij worden geen persoonsgegevens gebruikt waarmee u direct geïdentificeerd kunt worden.</p>
      <h2>Cookies uitschakelen</h2>
      <p>Wanneer u geen toestemming wilt geven voor het gebruik van cookies, kunt u deze via de instellingen van uw browser uitschakelen. Houd er rekening mee dat dit invloed kan hebben op de werking van de website.</p>
      <p>Heeft u vragen over ons privacy- of cookiebeleid? Neem gerust contact met ons op:</p>
      <p>Dalipassage 29, 7811 DA Emmen<br /><a className="link" href="mailto:info@degoudman.nl">info@degoudman.nl</a><br /><a className="link" href="tel:+31591547900">0591 547900</a></p>
      <h2>Vragen en feedback</h2>
      <p>Indien u nog vragen heeft over het privacy- en cookiebeleid van <strong>De Goudman</strong>, kunt u altijd contact met ons opnemen. Wij helpen u graag verder wanneer u informatie nodig heeft over de verwerking van uw gegevens of wanneer u deze wilt laten corrigeren of verwijderen.</p>
      <p>U heeft nadrukkelijk het recht op <strong>inzage, correctie en verwijdering</strong> van uw gegevens.</p>
      <p><Link className="link" href="/contact/">Neem contact op</Link></p>
      <h2>Cookies op deze website</h2>
      <p>Deze website plaatst zelf geen statistiek- of advertentiecookies. In uw browser bewaren wij alleen uw keuze voor privacy, uw keuze om animaties te pauzeren en of u de introductie al heeft gezien. Kaarten van Google Maps laden pas nadat u daar toestemming voor geeft.</p>
      <p><CookieButton className="link py-2" /></p>
    </LegalPage>
  );
}

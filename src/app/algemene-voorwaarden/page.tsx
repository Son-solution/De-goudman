import { LegalPage } from "@/components/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Algemene voorwaarden | De Goudman", description: "De algemene voorwaarden van De Goudman voor de in- en verkoop van edelmetalen, sieraden, horloges en andere waardevolle goederen.", path: "/algemene-voorwaarden/" });

/* De tekst is ongewijzigd overgenomen van degoudman.nl (24 december 2026). */
export default function Page() {
  return (
    <LegalPage title="Algemene voorwaarden" path="/algemene-voorwaarden/">
      <h2>Artikel 1 – Definities</h2>
      <ul>
        <li><strong>Klant</strong>: de partij die goederen verkoopt aan of aankoopt van De Goudman.</li>
        <li><strong>De Goudman</strong>: De Goudman, gevestigd aan Dalipassage 29, 7811 DA Emmen, ingeschreven bij de KvK.</li>
        <li><strong>Overeenkomst</strong>: iedere overeenkomst tussen De Goudman en Klant betreffende de in- of verkoop van edelmetalen, sieraden, horloges of andere waardevolle goederen.</li>
        <li><strong>Schriftelijk</strong>: per brief of e-mail.</li>
      </ul>
      <h2>Artikel 2 – Toepasselijkheid</h2>
      <p>Deze algemene voorwaarden zijn van toepassing op alle aanbiedingen, transacties en overeenkomsten van De Goudman. Afwijkingen zijn slechts geldig indien deze schriftelijk door De Goudman zijn bevestigd.</p>
      <h2>Artikel 3 – Waardebepaling en prijzen</h2>
      <ul>
        <li>Waardebepaling geschiedt op basis van het gehalte (karaat), gewicht en de actuele marktprijs (dagkoers) van edelmetalen.</li>
        <li>De uiteindelijke prijs wordt pas vastgesteld na weging, eventuele toetsing en analyse.</li>
        <li>Contante betalingen zijn mogelijk tot maximaal <strong>€ 2.999,99</strong>. Betalingen vanaf € 3.000,- worden per bank overgemaakt.</li>
      </ul>
      <h2>Artikel 4 – Betaling</h2>
      <ul>
        <li>Betaling geschiedt direct na akkoord over de prijs, contant (binnen de wettelijke limiet) of per bankoverschrijving.</li>
        <li>Bij een bedrag van € 3.000,- of meer wordt de volledige betaling per bankoverschrijving voldaan.</li>
      </ul>
      <h2>Artikel 5 – Eigendom en garantie</h2>
      <ul>
        <li>Klant verklaart de rechtmatige eigenaar te zijn van de aangeboden goederen.</li>
        <li>Klant garandeert dat de goederen niet door misdrijf of onrechtmatig handelen zijn verkregen.</li>
        <li>Bij inkoop is legitimatie verplicht; gegevens worden geregistreerd conform het Digitaal Opkoop Register (DOR).</li>
      </ul>
      <h2>Artikel 6 – Aansprakelijkheid</h2>
      <p>De Goudman is niet aansprakelijk voor indirecte schade of gevolgschade. Alleen bij opzet of grove schuld van De Goudman kan aansprakelijkheid ontstaan en is deze beperkt tot de overeengekomen transactiewaarde.</p>
      <h2>Artikel 7 – Privacy</h2>
      <p>De Goudman verwerkt persoonsgegevens uitsluitend voor het uitvoeren van de overeenkomst en de wettelijke verplichting tot registratie in het DOR. Gegevens worden vertrouwelijk behandeld en niet aan derden verstrekt, tenzij wettelijk verplicht.</p>
      <h2>Artikel 8 – Toepasselijk recht en bevoegde rechter</h2>
      <p>Op alle overeenkomsten met De Goudman is uitsluitend Nederlands recht van toepassing. Geschillen worden voorgelegd aan de bevoegde rechter in Nederland.</p>
      <h2>Contactgegevens</h2>
      <p>De Goudman<br />Dalipassage 29<br />7811 DA Emmen<br /><a className="link" href="tel:+31591547900">0591 – 547900</a><br /><a className="link" href="mailto:info@degoudman.nl">info@degoudman.nl</a></p>
    </LegalPage>
  );
}

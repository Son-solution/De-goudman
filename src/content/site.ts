/** Centrale bedrijfsgegevens. Bron: degoudman.nl, audit van 24 december 2026. */
export const site = {
  name: "De Goudman",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://degoudman.nl").replace(/\/$/, ""),
  isProduction: process.env.SITE_ENV === "production",
  email: "info@degoudman.nl",
  facebook: "https://www.facebook.com/profile.php?id=61578293819395",
  instagram: "https://www.instagram.com/de_goudman/",
  whatsapp: "https://wa.me/31591547900",
  builder: "My Vision Agency",
} as const;

export type Hours = { days: string; time: string; note?: string; schema?: { days: string[]; opens: string; closes: string } };
export type Branch = {
  id: "emmen" | "coevorden";
  city: string;
  kind: string;
  place: string;
  street: string;
  postal?: string;
  phone: string;
  phoneHref: string;
  hours: Hours[];
  /** Openingstijden per weekdag (0 = zondag) voor de aanduiding van vandaag. */
  week: Record<number, { open: string; close: string; note?: string } | null>;
  mapsRoute: string;
  mapsEmbed: string;
  path: string;
};

export const branches: Record<Branch["id"], Branch> = {
  emmen: {
    id: "emmen",
    city: "Emmen",
    kind: "Winkel",
    place: "Winkelcentrum De Weiert",
    street: "Dalipassage 29",
    postal: "7811 DA",
    phone: "0591 547 900",
    phoneHref: "tel:+31591547900",
    hours: [
      { days: "Maandag", time: "Gesloten" },
      { days: "Dinsdag t/m vrijdag", time: "10.00 – 17.00 uur", schema: { days: ["Tuesday", "Wednesday", "Thursday", "Friday"], opens: "10:00", closes: "17:00" } },
      { days: "Zaterdag", time: "10.00 – 16.00 uur", schema: { days: ["Saturday"], opens: "10:00", closes: "16:00" } },
      { days: "Zondag", time: "Gesloten" },
    ],
    week: {
      0: null,
      1: null,
      2: { open: "10.00", close: "17.00" },
      3: { open: "10.00", close: "17.00" },
      4: { open: "10.00", close: "17.00" },
      5: { open: "10.00", close: "17.00" },
      6: { open: "10.00", close: "16.00" },
    },
    mapsRoute: "https://www.google.com/maps/dir/?api=1&destination=Dalipassage%2029%2C%207811%20DA%20Emmen%2C%20Nederland",
    mapsEmbed: "https://www.google.com/maps?q=Dalipassage%2029%2C%207811%20DA%20Emmen%2C%20Nederland&z=15&output=embed",
    path: "/locatie/emmen/",
  },
  coevorden: {
    id: "coevorden",
    city: "Coevorden",
    kind: "Inkooppunt op maandag",
    place: "De Hoeksteen",
    street: "Rabenhauptstraat 1",
    phone: "06 518 971 75",
    phoneHref: "tel:+31651897175",
    hours: [
      { days: "Maandag", time: "10.00 – 15.00 uur", note: "zonder afspraak", schema: { days: ["Monday"], opens: "10:00", closes: "15:00" } },
      { days: "Maandag", time: "15.00 – 18.00 uur", note: "alleen op afspraak" },
      { days: "Dinsdag t/m zondag", time: "Gesloten" },
    ],
    week: { 0: null, 1: { open: "10.00", close: "15.00", note: "tot 18.00 uur op afspraak" }, 2: null, 3: null, 4: null, 5: null, 6: null },
    mapsRoute: "https://www.google.com/maps/dir/?api=1&destination=De%20Hoeksteen%2C%20Rabenhauptstraat%201%2C%20Coevorden%2C%20Nederland",
    mapsEmbed: "https://www.google.com/maps?q=De%20Hoeksteen%2C%20Rabenhauptstraat%201%2C%20Coevorden%2C%20Nederland&z=15&output=embed",
    path: "/locatie/coevorden/",
  },
};

export const reasons = [
  { h: "Meer dan 20 jaar ervaring", p: "Al meer dan 20 jaar actief in de branche van goud- en zilverinkoop." },
  { h: "Verbonden aan een Duitse keten", p: "Aangesloten bij een betrouwbare Duitse goudinkoopketen, die nog altijd actief is in Duitsland." },
  { h: "Vrijblijvend en deskundig", p: "Een taxatie verplicht u tot niets. U krijgt uitleg en beslist daarna zelf." },
  { h: "Ook buiten openingstijden", p: "Lukt het overdag niet? Maak een afspraak op een moment dat u beter uitkomt." },
  { h: "Desgewenst bij u thuis", p: "Wij komen op verzoek bij u langs, discreet en veilig." },
  { h: "Eerlijke prijzen en transparantie", p: "Wij leggen uit hoe het bod tot stand komt. Testen, wegen en uitbetalen gebeurt waar u bij bent." },
];

/** De opsomming zoals die op de winkeldeur in Emmen staat, aangevuld met de categorieën op de ruit. */
export const buysList = ["Goud", "Zilver", "Platina", "Sieraden", "Bestek", "Horloges", "Diamanten", "Gouden munten", "Tandgoud", "Goudbaren"];

export const watchBrands = ["Rolex", "Omega", "Breitling", "Cartier", "Patek Philippe", "Audemars Piguet", "Jaeger-LeCoultre", "IWC", "Tudor", "TAG Heuer", "Zenith", "Panerai", "Hublot", "Longines", "Oris", "Rado", "Tissot", "Hamilton", "Ebel", "Maurice Lacroix", "Frederique Constant"];

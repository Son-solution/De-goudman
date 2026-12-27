import { childrenOf, mainServices } from "./services";

export const serviceNav = mainServices.map((s) => ({
  href: `/${s.path}/`,
  label: s.nav.replace(" verkopen", ""),
  children: childrenOf(s.path).map((c) => ({ href: `/${c.path}/`, label: c.nav })),
}));

export const locationNav = [
  { href: "/locatie/emmen/", label: "Emmen", note: "Winkel, dinsdag t/m zaterdag" },
  { href: "/locatie/coevorden/", label: "Coevorden", note: "Inkooppunt, iedere maandag" },
  { href: "/goud-verkopen-in-uw-regio/", label: "Uw regio", note: "19 plaatsen rond Emmen en Coevorden" },
];

export const mainNav = [
  { href: "/over-ons/", label: "Over ons" },
  { href: "/werkwijze/", label: "Werkwijze" },
  { href: "/kennisbank/", label: "Kennisbank" },
  { href: "/contact/", label: "Contact" },
];

export const infoNav = [
  { href: "/over-ons/", label: "Over ons" },
  { href: "/werkwijze/", label: "Werkwijze" },
  { href: "/taxatie-aan-huis/", label: "Taxatie aan huis" },
  { href: "/inkoop-per-post/", label: "Inkoop per post" },
  { href: "/kennisbank/", label: "Kennisbank" },
  { href: "/locatie/", label: "Locatie en openingstijden" },
  { href: "/contact/", label: "Contact" },
];
export const legalNav = [
  { href: "/privacyverklaring/", label: "Privacybeleid" },
  { href: "/algemene-voorwaarden/", label: "Algemene voorwaarden" },
];

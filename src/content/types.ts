import type { ImageKey } from "./images";

export type Tone = "goud" | "zilver" | "platina" | "diamanten" | "horloges" | "verzamelingen";
export type QA = { q: string; a: string };
export type Item = { n: string; d: string };

/** Tekst ondersteunt [links](/pad/) en **nadruk**. */
export type Block =
  | { t: "text"; h: string; p: string[]; img?: ImageKey }
  | { t: "accept"; h: string; intro?: string; items: Item[] }
  | { t: "factors"; h: string; intro?: string; items: Item[] }
  | { t: "steps"; h: string; items: Item[] }
  | { t: "tips"; h: string; intro?: string; items: string[] }
  | { t: "marks"; h: string; intro?: string; items: { mark: string; n: string; d: string }[] }
  | { t: "statement"; text: string }
  | { t: "brands"; h: string; p: string };

export type Service = {
  /** Volledig pad zonder slashes aan begin of eind. */
  path: string;
  parent?: string;
  tone: Tone;
  nav: string;
  h1: string;
  title: string;
  description: string;
  lead: string;
  images: ImageKey[];
  blocks: Block[];
  faqs: QA[];
  related: string[];
  updated: string;
};

export type City = {
  slug: string;
  name: string;
  municipality: string;
  region: "Emmen en omgeving" | "Coevorden en omgeving";
  nearest: "emmen" | "coevorden";
  /** [breedtegraad, lengtegraad]; hieruit berekenen we de afstand hemelsbreed. */
  geo: [number, number];
  h1: string;
  title: string;
  description: string;
  lead: string;
  sections: { h: string; p: string[] }[];
  travel: Item[];
  faqs: QA[];
  services: string[];
  nearby: string[];
};

export type Article = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  intro: string;
  image: ImageKey;
  topic: "Goud" | "Zilver" | "Diamanten" | "Horloges" | "Verkopen";
  sections: { h: string; p?: string[]; list?: string[]; table?: { head: string[]; rows: string[][] } }[];
  services: string[];
  related: string[];
};

import type { Service } from "../types";
import { goud } from "./goud";
import { zilverPlatina } from "./zilver-platina";
import { overige } from "./diamant-horloge-verzameling";

export const services: Service[] = [...goud, ...zilverPlatina, ...overige];
const byPath = new Map(services.map((s) => [s.path, s]));

export function getService(path: string): Service {
  const s = byPath.get(path);
  if (!s) throw new Error(`Onbekende dienst: ${path}`);
  return s;
}
export const hasService = (path: string) => byPath.has(path);
export const mainServices = ["goud", "zilver", "platina", "diamanten", "horloges", "verzamelingen"].map(getService);
export const childrenOf = (path: string) => services.filter((s) => s.parent === path);

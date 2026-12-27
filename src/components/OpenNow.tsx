"use client";

import { useSyncExternalStore } from "react";
import { branches, type Branch } from "@/content/site";

const DAYS = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];

/** Nederlandse feestdagen waarop de gewone openingstijden niet zeker zijn. */
function holiday(d: Date) {
  const y = d.getFullYear();
  if (["1-1", "27-4", "5-5", "25-12", "26-12"].includes(`${d.getDate()}-${d.getMonth() + 1}`)) return true;
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  const easter = new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1);
  return [0, 1, 39, 49, 50].some((o) => new Date(y, easter.getMonth(), easter.getDate() + o).toDateString() === d.toDateString());
}

function status(id: Branch["id"]): string {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Europe/Amsterdam" }));
  const week = branches[id].week;
  const t = now.getHours() * 60 + now.getMinutes();
  const mins = (s: string) => { const [h, m] = s.split("."); return Number(h) * 60 + Number(m); };
  if (week[now.getDay()] && holiday(now)) return "Feestdag vandaag. Bel eerst even of we open zijn";
  const today = week[now.getDay()];
  if (today && t < mins(today.open)) return `Vandaag open vanaf ${today.open} uur`;
  if (today && t < mins(today.close)) return `Nu open tot ${today.close} uur${today.note ? `, daarna ${today.note.replace("op", "alleen op")}` : ""}`;
  if (today?.note && t < 18 * 60) return "Nu alleen op afspraak, tot 18.00 uur";
  for (let i = 1; i <= 7; i++) {
    const d = (now.getDay() + i) % 7;
    if (week[d] && !holiday(new Date(now.getFullYear(), now.getMonth(), now.getDate() + i))) return `Nu gesloten. ${i === 1 ? "Morgen" : `${DAYS[d][0].toUpperCase()}${DAYS[d].slice(1)}`} open vanaf ${week[d]!.open} uur`;
  }
  return "Bel voor de eerstvolgende openingsdag";
}
const tick = (cb: () => void) => { const t = setInterval(cb, 60000); return () => clearInterval(t); };

/** Volgens de normale openingstijden; bij een feestdag verwijst de tekst naar de telefoon. */
export function OpenNow({ id }: { id: Branch["id"] }) {
  const text = useSyncExternalStore(tick, () => status(id), () => "");
  return <p className="min-h-[1.7em] text-champagne in-[.light]:text-bronze" data-testid={`open-${id}`}>{text}</p>;
}

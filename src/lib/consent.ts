/** Toestemming voor externe inhoud. Er worden geen statistiek- of marketingscripts geladen. */
export type Consent = { v: 1; media: boolean };
const KEY = "dg-consent";
const EVT = "dg-consent-change";
let cache: { raw: string | null; val: Consent | null } = { raw: null, val: null };
let memory: Consent | null = null;

export function getConsent(): Consent | null {
  let raw: string | null = null;
  try { raw = localStorage.getItem(KEY); } catch { return memory; }
  if (raw === cache.raw) return cache.val ?? memory;
  let val: Consent | null = null;
  try { const p = JSON.parse(raw ?? "null"); if (p?.v === 1) val = { v: 1, media: p.media === true }; } catch { /* ongeldige waarde negeren */ }
  cache = { raw, val };
  return val;
}
export function setConsent(media: boolean) {
  memory = { v: 1, media };
  try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch { /* alleen voor deze pagina */ }
  dispatchEvent(new Event(EVT));
}
export function subscribeConsent(cb: () => void) {
  addEventListener(EVT, cb);
  addEventListener("storage", cb);
  return () => { removeEventListener(EVT, cb); removeEventListener("storage", cb); };
}
export const openConsent = () => dispatchEvent(new Event("dg-consent-open"));

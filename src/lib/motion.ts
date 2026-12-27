const KEY = "dg-motion";
const EVT = "dg-motion-change";

export const getPaused = () => document.documentElement.dataset.motion === "paused";

export function setPaused(v: boolean) {
  if (v) document.documentElement.dataset.motion = "paused";
  else delete document.documentElement.dataset.motion;
  try { localStorage.setItem(KEY, v ? "paused" : "on"); } catch { /* opslag geblokkeerd: keuze geldt voor deze pagina */ }
  dispatchEvent(new Event(EVT));
}
export function subscribePaused(cb: () => void) {
  addEventListener(EVT, cb);
  return () => removeEventListener(EVT, cb);
}

/** Alleen tijdens ontwikkeling: /?intro speelt de introductie opnieuw af, ook als die deze sessie al te zien was. */
const DEV = process.env.NODE_ENV !== "production";

/**
 * Draait vóór het eerste beeld: herstelt de pauzekeuze en bepaalt of de introductie speelt.
 * Speelt alleen op de homepage, eenmaal per browsersessie, in een zichtbaar tabblad en zonder verzoek om minder beweging.
 * Na zeven seconden is de introductie hoe dan ook voorbij.
 */
export const bootScript = `(function(){var d=document.documentElement;try{if(localStorage.getItem("dg-consent"))d.dataset.consent="set"}catch(e){}try{if(localStorage.getItem("${KEY}")==="paused")d.dataset.motion="paused"}catch(e){}
try{var force=${DEV}&&/[?&]intro\\b/.test(location.search);if(force)delete d.dataset.motion;
if(location.pathname==="/"&&(force||(!sessionStorage.getItem("dg-intro")&&d.dataset.motion!=="paused"&&document.visibilityState!=="hidden"&&!matchMedia("(prefers-reduced-motion: reduce)").matches))){d.dataset.intro="play";setTimeout(function(){d.dataset.intro="done"},7000)}else d.dataset.intro="done"}catch(e){d.dataset.intro="done"}})()`;

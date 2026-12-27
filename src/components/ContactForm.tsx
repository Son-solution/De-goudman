"use client";

import { ArrowRight, Check, Loader2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { topics, type Topic } from "@/lib/contact-topics";

/** De controleregels worden pas geladen als iemand het formulier gebruikt. */
const loadSchema = () => import("@/lib/contact-schema");

type State = "idle" | "busy" | "ok" | "error";

export function ContactForm({ topic = "Terugbelverzoek", compact = false }: { topic?: Topic; compact?: boolean }) {
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [configured, setConfigured] = useState(true);
  const started = useRef(0);
  const checked = useRef(false);
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => { if (state === "ok" || state === "error") result.current?.focus(); }, [state]);

  const onFocus = () => {
    if (!started.current) started.current = Date.now();
    if (checked.current) return;
    checked.current = true;
    loadSchema().catch(() => {});
    fetch("/api/contact/").then((r) => r.json()).then((d) => setConfigured(d.configured !== false)).catch(() => {});
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const schema = await loadSchema().catch(() => null);
    if (!schema) { setMessage("Er is geen verbinding. Controleer uw internet of bel ons."); setState("error"); return; }
    const parsed = schema.contactSchema.safeParse(data);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => { errs[String(i.path[0])] ??= i.message; });
      setErrors(errs);
      setState("idle");
      form.current?.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    setErrors({});
    setState("busy");
    try {
      const r = await fetch("/api/contact/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, elapsed: Date.now() - started.current }) });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.ok) { setState("ok"); return; }
      if (d.errors) setErrors(d.errors);
      setMessage(d.message ?? "Versturen is niet gelukt. Probeer het later opnieuw of bel ons.");
      setState("error");
    } catch {
      setMessage("Er is geen verbinding. Controleer uw internet of bel ons.");
      setState("error");
    }
  }

  if (state === "ok")
    return (
      <div ref={result} tabIndex={-1} role="status" className="rounded-card border border-gold/60 bg-gold/5 p-8 outline-none">
        <Check aria-hidden className="text-gold" size={34} strokeWidth={1.4} />
        <p className="t-3 mt-4">Uw bericht is verstuurd</p>
        <p className="mt-3 text-mist">Wij nemen contact met u op via de gegevens die u heeft ingevuld. Heeft u haast? Bel dan 0591 547 900.</p>
      </div>
    );

  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label htmlFor={`f-${name}`} className="mb-2 block font-medium">{label}{props.required && <span aria-hidden> *</span>}</label>
      <input id={`f-${name}`} name={name} className="field" aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `e-${name}` : undefined} {...props} />
      {errors[name] && <p id={`e-${name}`} className="mt-2 text-[0.97rem] text-[#ffb3a0]">{errors[name]}</p>}
    </div>
  );

  return (
    <form ref={form} onSubmit={submit} onFocus={onFocus} noValidate aria-label="Contactformulier" className="grid gap-5 sm:grid-cols-2">
      {!configured && <p role="status" data-testid="form-status" className="rounded-field border border-gold/60 p-4 text-champagne sm:col-span-2">Let op: het versturen van e-mail is op deze omgeving nog niet ingesteld. Bel of mail ons rechtstreeks, dan komt uw vraag zeker aan.</p>}
      {field("naam", "Naam", { autoComplete: "name", required: true, maxLength: 100 })}
      {field("telefoon", "Telefoonnummer", { type: "tel", autoComplete: "tel", required: true, maxLength: 30 })}
      {field("email", "E-mailadres", { type: "email", autoComplete: "email", required: true, maxLength: 160 })}
      <div>
        <label htmlFor="f-onderwerp" className="mb-2 block font-medium">Waar gaat het om?</label>
        <select id="f-onderwerp" name="onderwerp" defaultValue={topic} className="field">{topics.map((t) => <option key={t}>{t}</option>)}</select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-bericht" className="mb-2 block font-medium">Bericht <span className="font-normal text-mist">(mag leeg blijven)</span></label>
        <textarea id="f-bericht" name="bericht" rows={compact ? 3 : 5} maxLength={3000} className="field" aria-invalid={!!errors.bericht} />
      </div>
      <div className="absolute -left-[9999px]" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div ref={result} tabIndex={-1} role="alert" className="outline-none empty:hidden sm:col-span-2">
        {state === "error" && <p className="rounded-field border border-[#ffb3a0]/60 p-4 text-[#ffb3a0]">{message} <a className="underline" href="tel:+31591547900">0591 547 900</a></p>}
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
        <button type="submit" className="btn btn-gold" disabled={state === "busy"}>{state === "busy" ? <><Loader2 aria-hidden className="animate-spin" />Bezig met versturen</> : <><span>Verstuur</span><span className="btn-ico" aria-hidden><ArrowRight strokeWidth={1.6} /><ArrowRight strokeWidth={1.6} /></span></>}</button>
        <p className="flex-1 basis-60 text-[0.95rem] text-mist">Wij gebruiken uw gegevens alleen om te reageren. Zie ons <Link href="/privacyverklaring/" className="link">privacybeleid</Link>.</p>
      </div>
    </form>
  );
}

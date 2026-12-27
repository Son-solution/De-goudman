import { NextResponse, type NextRequest } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { mailConfigured, sendContactMail } from "@/lib/mail";

export const dynamic = "force-dynamic";

const WINDOW = 10 * 60_000;
const LIMIT = 5;
/** Per serverinstantie. Voor meerdere instanties: zie docs/contactformulier.md. */
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > WINDOW) hits.delete(k);
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}
/** Ongeldige of "null"-herkomst telt als vreemd. */
const hostOf = (origin: string) => { try { return new URL(origin).host; } catch { return ""; } };
const fail = (status: number, message: string, extra = {}) => NextResponse.json({ ok: false, message, ...extra }, { status });

export function GET() {
  return NextResponse.json({ configured: mailConfigured }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (origin && hostOf(origin) !== (req.headers.get("x-forwarded-host") ?? req.headers.get("host"))) return fail(403, "Dit verzoek is niet toegestaan.");
  if (Number(req.headers.get("content-length") ?? 0) > 20_000) return fail(413, "Uw bericht is te groot.");

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "onbekend";
  if (limited(ip)) return fail(429, "U heeft het formulier net al een paar keer verstuurd. Probeer het over tien minuten opnieuw of bel ons.");

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail(400, "Het formulier kon niet worden gelezen.");
  // Lokveld ingevuld of binnen twee seconden verstuurd: vrijwel zeker een robot.
  if (body.website || (typeof body.elapsed === "number" && body.elapsed < 2000)) return fail(400, "Uw bericht is niet verstuurd. Probeer het opnieuw of bel ons.");

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    parsed.error.issues.forEach((i) => { errors[String(i.path[0])] ??= i.message; });
    return fail(422, "Controleer de gemarkeerde velden.", { errors });
  }
  if (!mailConfigured) return fail(503, "Het formulier kan op deze omgeving nog geen e-mail versturen. Uw bericht is dus niet verzonden. Bel ons of mail naar info@degoudman.nl.");

  try {
    await sendContactMail(parsed.data);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Contactformulier: verzenden mislukt", e instanceof Error ? e.message : "onbekende fout");
    return fail(502, "Versturen is door een storing niet gelukt. Uw bericht is niet verzonden. Bel ons of probeer het later opnieuw.");
  }
}

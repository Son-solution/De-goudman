import { z } from "zod";
import { topics } from "./contact-topics";

// Geen gegenereerde code: het beveiligingsbeleid van de site staat eval niet toe.
z.config({ jitless: true });

export const contactSchema = z.object({
  naam: z.string().trim().min(2, "Vul uw naam in.").max(100, "Deze naam is te lang."),
  telefoon: z.string().trim().max(30, "Dit nummer is te lang.").refine((v) => /^[+()\d\s-]+$/.test(v) && v.replace(/\D/g, "").length >= 10, "Vul een geldig telefoonnummer in, bijvoorbeeld 0591 123 456."),
  email: z.string().trim().max(160, "Dit adres is te lang.").pipe(z.email("Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.nl.")),
  onderwerp: z.enum(topics),
  bericht: z.string().trim().max(3000, "Uw bericht is te lang.").optional().default(""),
});
export type ContactInput = z.infer<typeof contactSchema>;

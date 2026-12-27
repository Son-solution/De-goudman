import "server-only";
import nodemailer from "nodemailer";
import type { ContactInput } from "./contact-schema";

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, CONTACT_FROM, CONTACT_TO } = process.env;

export const mailConfigured = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASSWORD && CONTACT_FROM && CONTACT_TO);

export async function sendContactMail(d: ContactInput) {
  const port = Number(SMTP_PORT ?? 587);
  const transport = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465, auth: { user: SMTP_USER, pass: SMTP_PASSWORD }, connectionTimeout: 10_000, socketTimeout: 15_000 });
  const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");
  await transport.sendMail({
    from: CONTACT_FROM,
    to: CONTACT_TO,
    replyTo: { name: oneLine(d.naam), address: d.email },
    subject: `${d.onderwerp} via de website: ${oneLine(d.naam)}`,
    text: [`Onderwerp: ${d.onderwerp}`, `Naam: ${d.naam}`, `Telefoon: ${d.telefoon}`, `E-mail: ${d.email}`, "", d.bericht || "(geen bericht)"].join("\n"),
  });
}

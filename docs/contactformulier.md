# Contact form

The form on `/contact/` and in the contact sections posts to `/api/contact/`, which sends one plain text e-mail over SMTP.

## Setup

Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `CONTACT_FROM` and `CONTACT_TO`. Port 465 uses TLS directly; any other port requires STARTTLS. Your mail provider has these details. `CONTACT_FROM` must be an address the mailbox is allowed to send from. Replies go to the visitor.

Restart the site, open `/api/contact/` and check for `{"configured":true}`. This only says the variables are present. Send a real message to confirm delivery.

## What visitors see

| Situation | Response |
|---|---|
| Sent | Confirmation, only after the mail server accepted the message |
| Mail not set up (current state) | Clear notice that nothing was sent, with phone number and e-mail address |
| Mail server fails | Notice that nothing was sent |
| Field missing or wrong | Message at the field |

## Protection

- Validation in the browser and again on the server, with the same rules (`src/lib/contact-schema.ts`).
- Hidden trap field and a two-second minimum.
- Only requests from the site itself, at most 20 kB.
- Five attempts per ten minutes per address.

The attempt counter lives in the memory of one server process. It resets on restart and is not shared between several instances. It reads the address from `x-forwarded-for`, so the host's proxy must set that header itself. For a host with many instances, replace `limited()` in `src/app/api/contact/route.ts` with a shared store such as Redis.

Messages are not stored on the website.

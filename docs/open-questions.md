# Open questions for the client

Status: **all open**. Recorded 24 December 2026. Nothing here has been confirmed by De Goudman. No answers were assumed and no missing details were filled in. The site text stays as it is until the client answers.

Fill in the last column when an answer comes in, then change the text in the file named.

## 1. Legal questions

| # | Question | What the site does now | Where | Answer |
|---|---|---|---|---|
| L1 | May De Goudman use the figure in its logo? It closely resembles the Oscar statuette, a protected mark. | Original logo, unchanged, in the private development version. No rights are claimed anywhere. | `src/components/logo-path.ts`, `public/logo-de-goudman.svg`, share image, icons | |
| L2 | Is the privacy statement still right? It mentions performance and advertising cookies that this site does not set. | Original text kept, with one factual section about this site | `src/app/privacyverklaring/page.tsx` | |
| L3 | Are the terms still current? They cover the cash limit of € 2,999.99, bank transfer from € 3,000, identification and registration in the DOR. | Original text kept; the same rules are repeated across the site | `src/app/algemene-voorwaarden/page.tsx`, `src/content/` | |
| L4 | The terms carry a KvK reference without a number. Which number belongs there? | No number shown | `src/app/algemene-voorwaarden/page.tsx` | |

## 2. Claims from the original website, not verified

These sentences were already on degoudman.nl. They were carried over, not checked.

| # | Claim | To confirm | Where | Answer |
|---|---|---|---|---|
| C1 | "Gecertificeerde taxatie" (diamonds) | Who is certified, by which body, and is there proof? | `src/content/services/diamant-horloge-verzameling.ts`, page `/diamanten/` | |
| C2 | "Meer dan 20 jaar ervaring" | Since when, and does it refer to De Goudman or to the German chain? | `src/content/site.ts`, `src/app/over-ons/page.tsx`, `src/components/Footer.tsx` | |
| C3 | Member of a German gold buying chain that is still active | Name of the chain, and may it be mentioned? | `src/content/site.ts`, `src/app/over-ons/page.tsx` | |
| C4 | Diamonds are assessed by recognised standards such as GIA or IGI | Is this how the staff work? | `/diamanten/`, `cities.ts`, `articles.ts` | |
| C5 | Weighing on a calibrated scale ("geijkte weegschaal") | Is the scale verified, and until when? | `home.ts`, `branches.ts`, `articles.ts`, `services/` | |
| C6 | "Specialisten" and "experts" | Who are they and what is their background? | Several pages | |

## 3. Selling by post

The original page only said that items can be sent by post and that an offer follows after inspection.

| # | Missing | What the site says now | Answer |
|---|---|---|---|
| P1 | Is the service active? The old button led nowhere. | Visitors are asked to call before sending anything | |
| P2 | Address, packaging and carrier | "Agreed beforehand" | |
| P3 | Insurance and who bears the risk in transit | Depends on the shipping method; discuss first | |
| P4 | Shipping and return costs | Not mentioned as a rule | |
| P5 | Return procedure when an offer is declined | "Agreed beforehand" | |
| P6 | Time until the offer, and until payment | No period given | |
| P7 | How identity is checked at a distance | Says identification is needed, not how | |

The general advice on the page (take photos, keep proof of shipping, have identification ready) was written for this project. Please check it. File: `src/app/inkoop-per-post/page.tsx`.

## 4. Home visits

The original site only said that De Goudman visits on request, discreetly and safely.

| # | Missing | What the site says now | Answer |
|---|---|---|---|
| H1 | Area covered | Call with your town | |
| H2 | Costs, if any | Ask when you call | |
| H3 | Minimum value or quantity | None stated | |
| H4 | Days and times | By appointment | |

The description of how a visit goes was written for this project, based on the steps in the shop. Files: `src/app/taxatie-aan-huis/page.tsx`, mentions in `src/content/`.

## 5. Practical points

| # | Question | Answer |
|---|---|---|
| F1 | Are the addresses, telephone numbers and opening hours of both locations right, including Coevorden on Mondays from 21 December 2026? | |
| F2 | Is there a photo of the Coevorden location, and are there photos of the shop and staff? | |
| F3 | Are the texts for Erica, Dalen and Schoonoord right? Their Wikipedia pages could not be opened during research. | |
| F4 | Does De Goudman buy everything the new pages describe, such as platinum, dental gold, silver-plated items and loose diamonds? | |
| F5 | Which mailbox receives messages from the contact form? | |

## Before launch

Close at least L1 to L4, C1 to C5, P1 to P7 and H1 to H2. Remove a claim that cannot be supported.

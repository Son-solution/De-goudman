export const topics = ["Terugbelverzoek", "Afspraak maken", "Taxatie aan huis", "Inkoop per post", "Andere vraag"] as const;
export type Topic = (typeof topics)[number];

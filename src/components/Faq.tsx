import type { QA } from "@/content/types";
import { faqLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";
import { Rich } from "./Rich";

export function Faq({ items, title = "Veelgestelde vragen", intro, id = "faq", schema = true }: { items: QA[]; title?: string; intro?: string; id?: string; schema?: boolean }) {
  return (
    <section className="sec light" aria-labelledby={`${id}-kop`} data-ambient>
      {schema && <JsonLd data={faqLd(items)} />}
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow mb-5">Vragen</p>
          <h2 id={`${id}-kop`} className="t-2" data-reveal>{title}</h2>
          <p className="muted mt-5 max-w-sm">{intro ?? "Staat uw vraag er niet bij? Bel ons, dan krijgt u direct antwoord."}</p>
          <p className="mt-4"><a className="link font-medium" href="tel:+31591547900">0591 547 900</a></p>
        </div>
        <div>
          {items.map((f, i) => (
            <details key={f.q} name={id} className="faq-item group" open={i === 0}>
              <summary className="flex min-h-16 items-center justify-between gap-6 py-5"><h3 className="t-3 !text-[clamp(1.25rem,1.7vw,1.7rem)] !leading-snug transition-colors group-hover:text-bronze">{f.q}</h3><span className="chip" aria-hidden><span className="plus" /></span></summary>
              <p className="max-w-[62ch] pb-7 pr-10"><Rich text={f.a} /></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

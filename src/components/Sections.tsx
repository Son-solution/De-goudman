import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import type { ImageKey } from "@/content/images";
import { getArticle } from "@/content/articles";
import { getService } from "@/content/services";
import { branches, site, type Branch } from "@/content/site";
import type { Crumb } from "@/lib/seo";
import { Flare, KeyLight, Lines } from "./Ambient";
import { Breadcrumbs } from "./Breadcrumbs";
import { Button } from "./Button";
import { ContactForm } from "./ContactForm";
import { OpenNow } from "./OpenNow";
import { Pic } from "./Pic";
import type { Topic } from "@/lib/contact-topics";

/** Kop voor informatiepagina's: tekst onder in beeld, foto met traag licht erachter. */
export function PageHero({ title, lead, image, crumbs, pos, children, short = false }: { title: string; lead: ReactNode; image: ImageKey; crumbs: Crumb[]; pos?: string; children?: ReactNode; short?: boolean }) {
  return (
    <section className={`dark relative flex items-end overflow-clip pb-14 pt-36 lg:pb-20 ${short ? "min-h-[30rem]" : "min-h-[min(82svh,54rem)]"}`} data-ambient>
      <div className="sheen absolute inset-0 overflow-hidden"><div className="drift absolute inset-0"><Pic name={image} priority pos={pos} /></div><KeyLight /></div>
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(11_11_13/.96)_4%,rgb(11_11_13/.62)_55%,rgb(11_11_13/.45))]" aria-hidden />
      <Lines />
      <Flare y="40%" delay={2.5} />
      <div className="wrap relative">
        <Breadcrumbs items={crumbs} className="settle mb-6" />
        <h1 className="t-1 max-w-5xl"><span className="line"><span>{title}</span></span></h1>
        <p className="lead settle mt-6 max-w-[42rem]">{lead}</p>
        {children && <div className="ctas settle mt-8 flex flex-wrap gap-3" style={{ "--d": ".5s" } as React.CSSProperties}>{children}</div>}
      </div>
    </section>
  );
}

export function Hours({ b }: { b: Branch }) {
  return (
    <dl>
      {b.hours.map((h) => (
        <div key={h.days + h.time} className="flex justify-between gap-6 border-t border-current/15 py-3"><dt>{h.days}</dt><dd className="text-right">{h.time}{h.note && <span className="muted block text-[0.97rem]">{h.note}</span>}</dd></div>
      ))}
    </dl>
  );
}

/** Beide adressen naast elkaar; Emmen krijgt als vaste winkel de foto en meer ruimte. */
export function Visit({ title = "Kom langs in Emmen of Coevorden", intro }: { title?: string; intro?: ReactNode }) {
  const { emmen, coevorden } = branches;
  return (
    <section className="sec coal" data-ambient aria-labelledby="bezoek-kop">
      <div className="aura" aria-hidden />
      <div className="wrap relative">
        <div className="grid items-end gap-x-20 gap-y-6 lg:grid-cols-12" data-reveal>
          <div className="lg:col-span-7"><p className="eyebrow mb-6">Bezoek</p><h2 id="bezoek-kop" className="t-1">{title}</h2></div>
          <p className="muted lg:col-span-5">{intro ?? "In Emmen loopt u van dinsdag tot en met zaterdag zonder afspraak binnen. Op maandag zijn we in Coevorden. Neem een geldig legitimatiebewijs mee als u wilt verkopen."}</p>
        </div>
        <div className="mt-14 grid gap-x-16 gap-y-16 lg:grid-cols-12">
          <div className="layer max-lg:max-h-[34rem] lg:col-span-4"><Link href={emmen.path} className="frame sheen group block aspect-[4/5] max-lg:max-h-[34rem] max-lg:w-full rounded-card" data-mask aria-label="Naar de winkel in Emmen"><div className="drift absolute inset-0"><Pic name="winkel-emmen" sizes="(min-width: 64rem) 33vw, 100vw" pos="50% 62%" /></div></Link></div>
          {[emmen, coevorden].map((b) => (
            <div key={b.id} className="flex flex-col lg:col-span-4" data-reveal>
              <h3 className="t-2"><Link href={b.path} className="transition-colors hover:text-champagne">{b.city}</Link></h3>
              <p className="mt-3">{b.place}<br />{b.street}{b.postal && `, ${b.postal} ${b.city}`}</p>
              <div className="my-4"><OpenNow id={b.id} /></div>
              <Hours b={b} />
              <p className="mt-auto flex flex-wrap items-center gap-x-6 pt-4">
                <a className="link inline-flex min-h-11 items-center" href={b.phoneHref}>{b.phone}</a>
                <a className="link inline-flex min-h-11 items-center gap-2" href={b.mapsRoute} target="_blank" rel="noopener noreferrer"><MapPin aria-hidden size={16} />Plan uw route</a>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RelatedServices({ paths, title = "Ook bij ons aan tafel" }: { paths: string[]; title?: string }) {
  // Verwante diensten delen soms dezelfde hoofdfoto; kies dan de eerstvolgende die nog niet in beeld is.
  const used = new Set<ImageKey>();
  const photo = (list: ImageKey[]) => { const k = list.find((x) => !used.has(x)) ?? list[0]; used.add(k); return k; };
  return (
    <section className="sec dark" data-ambient aria-labelledby="ook-kop">
      <div className="wrap">
        <div data-reveal><p className="eyebrow mb-5">Meer</p><h2 id="ook-kop" className="t-2">{title}</h2></div>
        <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {paths.slice(0, 3).map((p, i) => {
            const s = getService(p);
            return (
              <li key={p} className={i === 2 ? "sm:max-lg:col-span-2" : ""} data-tone={s.tone}>
                <Link href={`/${s.path}/`} className="card group h-full">
                  <div className={`frame sheen aspect-[4/3] ${i === 2 ? "sm:max-lg:aspect-[8/3]" : ""}`} style={{ "--d": `${i * 3}s` } as React.CSSProperties} data-mask><div className={i % 2 ? "drift-2 absolute inset-0" : "drift absolute inset-0"}><Pic name={photo(s.images)} sizes="(min-width: 64rem) 32vw, (min-width: 40rem) 50vw, 100vw" className="transition-transform duration-1000 ease-(--ease) group-hover:scale-105" /></div></div>
                  <div className="flex items-center justify-between gap-4 px-2 pt-5"><h3 className="t-3 transition-colors group-hover:text-champagne">{s.nav}</h3><span className="grid size-11 shrink-0 place-items-center rounded-full border border-ivory/15 text-(--accent) transition-[background-color,color,border-color,rotate] duration-500 group-hover:rotate-45 group-hover:border-(--accent) group-hover:bg-(--accent) group-hover:text-obsidian" aria-hidden><ArrowUpRight size={18} strokeWidth={1.5} /></span></div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function ArticleLinks({ slugs, title }: { slugs: string[]; title: string }) {
  return (
    <section className="sec light" data-ambient aria-labelledby="lees-kop">
      <div className="wrap">
        <div data-reveal><p className="eyebrow mb-5">Kennisbank</p><h2 id="lees-kop" className="t-2">{title}</h2></div>
        <ul className="mt-10">
          {slugs.map((slug, i) => {
            const x = getArticle(slug);
            return (
              <li key={slug}>
                <span className="rule" style={{ "--d": `${i * -2}s` } as React.CSSProperties} />
                <Link href={`/kennisbank/${slug}/`} className="group grid items-center gap-x-10 gap-y-3 py-6 sm:grid-cols-[11rem_1fr] lg:grid-cols-[13rem_minmax(0,6fr)_minmax(0,5fr)]">
                  <div className="frame aspect-[3/2] !rounded-[0.9rem] max-sm:hidden"><Pic name={x.image} sizes="13rem" className="transition-transform duration-1000 ease-(--ease) group-hover:scale-110" /></div>
                  <h3 className="t-3 transition-colors group-hover:text-bronze">{x.title}</h3>
                  <p className="muted max-lg:hidden">{x.description}</p>
                </Link>
              </li>
            );
          })}
        </ul>
        <span className="rule" />
      </div>
    </section>
  );
}

export function ContactSection({ title = "Zullen wij u terugbellen?", intro, topic, id = "contact" }: { title?: string; intro?: ReactNode; topic?: Topic; id?: string }) {
  return (
    <section id={id} className="sec dark" data-ambient aria-labelledby={`${id}-kop`}>
      <div className="aura" aria-hidden />
      <div className="wrap relative grid gap-x-20 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div data-reveal><p className="eyebrow mb-6">Contact</p><h2 id={`${id}-kop`} className="t-1">{title}</h2></div>
          <div className="muted mt-6 max-w-md">{intro ?? "Laat uw gegevens achter en vertel kort waar het om gaat. Liever direct iemand spreken? Bel of stuur een bericht via WhatsApp."}</div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="tel:+31591547900" variant="line" icon="phone">0591 547 900</Button>
            <Button href={site.whatsapp} variant="line" icon="none">WhatsApp</Button>
          </div>
          <p className="mt-6"><a className="link inline-block py-2" href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
        <div className="panel lg:col-span-7"><ContactForm topic={topic} /></div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { Lines } from "@/components/Ambient";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/Button";
import { JsonLd } from "@/components/JsonLd";
import { Pic } from "@/components/Pic";
import { Rich } from "@/components/Rich";
import { ArticleLinks, ContactSection, RelatedServices, Visit } from "@/components/Sections";
import { articles, getArticle } from "@/content/articles";
import { images } from "@/content/images";
import { articleLd, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const x = getArticle((await params).slug);
  return pageMeta({ title: x.metaTitle, description: x.description, path: `/kennisbank/${x.slug}/`, type: "article", image: images[x.image].src });
}
const anchor = (h: string) => h.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const tones = { Goud: "goud", Zilver: "zilver", Diamanten: "diamanten", Horloges: "horloges", Verkopen: "goud" } as const;

export default async function Page({ params }: Props) {
  const x = getArticle((await params).slug);
  const path = `/kennisbank/${x.slug}/`;
  return (
    <div data-tone={tones[x.topic]}>
      <JsonLd data={articleLd(x.title, x.description, path, images[x.image].src)} />
      <article>
        <header className="dark relative overflow-clip pt-32 lg:pt-44" data-ambient>
          <div className="aura" aria-hidden />
          <Lines variant="rise" />
          <div className="wrap relative">
            <Breadcrumbs items={[{ name: "Kennisbank", path: "/kennisbank/" }, { name: x.title, path }]} className="settle mb-7" />
            <h1 className="t-1 max-w-5xl"><span className="line"><span>{x.title}</span></span></h1>
            <p className="lead settle mt-7 max-w-[44rem] pb-12 lg:pb-16">{x.intro}</p>
          </div>
          <div className="wrap relative pb-[clamp(2.5rem,5vw,5rem)]"><div className="frame sheen aspect-[3/2] rounded-stage sm:aspect-[21/9]"><div className="drift absolute inset-0"><Pic name={x.image} priority sizes="(min-width: 100rem) 92rem, 100vw" /></div></div></div>
        </header>
        <div className="light" data-ambient>
          <div className="wrap grid gap-x-20 gap-y-10 py-16 lg:grid-cols-12 lg:py-28">
            <nav aria-label="In dit artikel" className="min-w-0 lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
              <h2 className="t-3">In dit artikel</h2>
              <ol className="mt-4">{x.sections.map((s) => <li key={s.h}><a href={`#${anchor(s.h)}`} className="muted -mx-3 block rounded-[0.6rem] border-t border-black/10 px-3 py-3 transition-[color,background-color] hover:bg-white hover:text-bronze">{s.h}</a></li>)}</ol>
            </nav>
            <div className="min-w-0 lg:col-span-8">
              {x.sections.map((s, i) => (
                <section key={s.h} id={anchor(s.h)} className="pb-14 last:pb-0">
                  <span className="rule mb-7" style={{ "--d": `${i * -1.7}s` } as React.CSSProperties} />
                  <h2 className="t-2">{s.h}</h2>
                  {s.p && <div className="prose mt-5 max-w-[66ch] text-[1.125rem]">{s.p.map((p) => <p key={p.slice(0, 40)}><Rich text={p} /></p>)}</div>}
                  {s.list && <ul className="mt-6 max-w-[66ch] space-y-3">{s.list.map((l) => <li key={l.slice(0, 40)} className="grid grid-cols-[1.2rem_1fr] gap-3"><span aria-hidden className="mt-[.75em] h-px bg-bronze" /><span><Rich text={l} /></span></li>)}</ul>}
                  {s.table && (
                    <div className="mt-7 overflow-x-auto rounded-card border border-black/8 bg-white px-5 py-2 shadow-[0_24px_50px_-36px_rgb(52_38_8/.45)]" tabIndex={0} role="region" aria-label={s.h}>
                      <table className="w-full min-w-[28rem] text-left">
                        <thead><tr className="border-b border-black/40">{s.table.head.map((h) => <th key={h} scope="col" className="py-3 pr-5 font-semibold">{h}</th>)}</tr></thead>
                        <tbody>{s.table.rows.map((r) => <tr key={r.join()} className="border-b border-black/12">{r.map((c, j) => j ? <td key={j} className="py-3 pr-5"><Rich text={c} /></td> : <th key={j} scope="row" className="py-3 pr-5 font-serif text-2xl font-normal"><Rich text={c} /></th>)}</tr>)}</tbody>
                      </table>
                    </div>
                  )}
                </section>
              ))}
              <aside className="coal relative mt-14 overflow-hidden rounded-stage p-8 lg:p-12" aria-label="Laat het ons bekijken">
                <div className="aura" aria-hidden />
                <p className="t-2 relative font-serif">Laat het ons bekijken</p>
                <p className="muted relative mt-4 max-w-xl">In Emmen of op maandag in Coevorden vertellen we u gratis en vrijblijvend wat u in handen heeft.</p>
                <div className="relative mt-7 flex flex-wrap gap-3"><Button href="/locatie/">Adressen en tijden</Button><Button href="/contact/" variant="line">Stel een vraag</Button></div>
              </aside>
            </div>
          </div>
        </div>
      </article>
      <RelatedServices paths={[...x.services, "goud", "zilver", "verzamelingen"].filter((p, i, a) => a.indexOf(p) === i)} title="Hoort bij dit onderwerp" />
      <ArticleLinks slugs={x.related} title="Lees ook" />
      <Visit />
      <ContactSection title="Een vraag over dit onderwerp?" topic="Andere vraag" />
    </div>
  );
}

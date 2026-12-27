import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/Button";
import { Flare, KeyLight, Lines } from "@/components/Ambient";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { MapEmbed } from "@/components/MapEmbed";
import { OpenNow } from "@/components/OpenNow";
import { Pic } from "@/components/Pic";
import { Rich } from "@/components/Rich";
import { ContactSection, Hours, RelatedServices } from "@/components/Sections";
import { branchPages } from "@/content/branches";
import { cities } from "@/content/cities";
import { branches, type Branch } from "@/content/site";
import { branchLd, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ branch: Branch["id"] }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(branches).map((branch) => ({ branch }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { branch } = await params;
  const p = branchPages[branch];
  return pageMeta({ title: p.title, description: p.description, path: branches[branch].path });
}

export default async function Page({ params }: Props) {
  const { branch } = await params;
  const b = branches[branch], p = branchPages[branch];
  const near = cities.filter((c) => c.nearest === branch).sort((x, y) => x.km[branch] - y.km[branch]);
  return (
    <>
      <JsonLd data={branchLd(b)} />
      <section className="dark relative overflow-clip" data-ambient>
        <div className="aura" aria-hidden />
        <Lines variant="rise" />
        <div className="relative grid lg:min-h-[min(100svh,62rem)] lg:grid-cols-12">
          <div className="flex flex-col justify-center px-(--gutter) pb-14 pt-32 lg:col-span-7 lg:pb-20 lg:pr-16 min-[100rem]:pl-[calc((100vw-100rem)/2+var(--gutter))]">
            <Breadcrumbs items={[{ name: "Locatie", path: "/locatie/" }, { name: b.city, path: b.path }]} className="settle mb-7" />
            <h1 className="t-hero"><span className="line"><span>{p.h1}</span></span></h1>
            <p className="lead settle mt-7 max-w-[36rem]">{p.lead}</p>
            <div className="settle mt-6 text-lg"><OpenNow id={b.id} /></div>
            <div className="ctas settle mt-7 flex flex-wrap gap-3"><Button href={b.mapsRoute} icon="none">Plan uw route</Button><Button href={b.phoneHref} variant="line" icon="phone">{b.phone}</Button></div>
          </div>
          <div className="sheen relative h-[26rem] overflow-hidden lg:col-span-5 lg:h-auto lg:rounded-bl-stage" data-hero-stage><div className="drift absolute inset-0"><Pic name={p.image} priority pos={p.pos} sizes="(min-width: 64rem) 42vw, 100vw" /></div><KeyLight /><Flare y="45%" delay={3} /></div>
        </div>
      </section>
      <section className="sec light" data-ambient>
        <div className="wrap grid gap-x-20 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-7"><h2 className="t-1" data-reveal>{p.about.h}</h2><div className="prose lead mt-8 max-w-[58ch]" data-reveal>{p.about.p.map((t) => <p key={t.slice(0, 30)}><Rich text={t} /></p>)}</div></div>
          <div className="panel self-start lg:col-span-5" data-reveal>
            <h2 className="t-3">Adres en openingstijden</h2>
            <address className="mb-6 mt-4 not-italic">{b.place}<br />{b.street}<br />{b.postal && `${b.postal} `}{b.city}</address>
            <Hours b={b} />
          </div>
        </div>
      </section>
      <section className="grid lg:grid-cols-2" data-ambient aria-label="Route">
        <MapEmbed src={b.mapsEmbed} title={`Kaart van De Goudman in ${b.city}`} address={`${b.street}, ${b.city}`} route={b.mapsRoute} />
        <div className="coal px-(--gutter) py-16 lg:px-20 lg:py-24">
          <h2 className="t-2" data-reveal>Zo komt u er</h2>
          <ul className="mt-8">{p.travel.map((t, i) => <li key={t.n}><span className="rule" style={{ "--d": `${i * -2}s` } as React.CSSProperties} /><h3 className="t-3 pt-6">{t.n}</h3><p className="muted pb-6 pt-2">{t.d}</p></li>)}</ul>
        </div>
      </section>
      <section className="sec light" data-ambient>
        <div className="wrap grid items-center gap-x-20 gap-y-12 lg:grid-cols-12">
          <div className="layer flip lg:col-span-6"><div className="frame sheen aspect-[3/2] rounded-stage" data-mask><div className="drift-2 absolute inset-0"><Pic name={p.bring.img} sizes="(min-width: 64rem) 50vw, 100vw" /></div></div></div>
          <div className="lg:col-span-6"><h2 className="t-2" data-reveal>{p.bring.h}</h2><div className="prose mt-6 max-w-[58ch]" data-reveal>{p.bring.p.map((t) => <p key={t.slice(0, 30)}><Rich text={t} /></p>)}</div></div>
        </div>
      </section>
      <RelatedServices paths={["goud", "zilver", "horloges"]} title={`Meest gevraagd in ${b.city}`} />
      <Faq items={p.faqs} title={`Vragen over ${b.city}`} />
      <nav className="sec coal !py-20" aria-label="Plaatsen in de omgeving" data-ambient>
        <div className="wrap"><h2 className="t-2">Uit de omgeving van {b.city}</h2><ul className="mt-7 flex flex-wrap gap-x-9 gap-y-2">{near.map((c) => <li key={c.slug}><Link href={c.path} className="link inline-block py-2">{c.name}</Link></li>)}</ul></div>
      </nav>
      <ContactSection topic="Afspraak maken" title={`Afspraak in ${b.city}`} />
    </>
  );
}

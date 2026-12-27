import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/Blocks";
import { CityView } from "@/components/CityView";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { ArticleLinks, ContactSection, RelatedServices, Visit } from "@/components/Sections";
import { ServiceHero } from "@/components/ServiceHero";
import { articles } from "@/content/articles";
import { cities } from "@/content/cities";
import { images } from "@/content/images";
import { getService, hasService, mainServices, services } from "@/content/services";
import { pageMeta, serviceLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;

const cityFor = (path: string) => cities.find((c) => c.path === `/${path}/`);

export function generateStaticParams() {
  return [...services.map((s) => s.path), ...cities.map((c) => c.path.slice(1, -1))].map((p) => ({ slug: p.split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = (await params).slug.join("/");
  const city = cityFor(path);
  if (city) return pageMeta({ title: city.title, description: city.description, path: city.path });
  if (!hasService(path)) return {};
  const s = getService(path);
  return pageMeta({ title: s.title, description: s.description, path: `/${s.path}/`, image: images[s.images[0]].src });
}

export default async function Page({ params }: Props) {
  const path = (await params).slug.join("/");
  const city = cityFor(path);
  if (city) return <CityView c={city} />;
  if (!hasService(path)) notFound();

  const s = getService(path);
  const pool = [...new Set([...s.images, ...mainServices.find((m) => m.tone === s.tone)!.images])];
  const reading = articles.filter((x) => x.services.includes(s.path) || (s.parent && x.services.includes(s.parent))).slice(0, 3);
  return (
    <div data-tone={s.tone}>
      <JsonLd data={serviceLd(s.nav, s.description, `/${s.path}/`)} />
      <ServiceHero s={s} />
      <Blocks blocks={s.blocks} tone={s.tone} images={pool} />
      <RelatedServices paths={s.related} />
      <Faq items={s.faqs} title={`Vragen over ${s.nav.toLowerCase()}`} />
      <Visit />
      <ContactSection intro={`Vertel kort wat u wilt laten bekijken. Wij bellen u terug en vertellen hoe het verder gaat. Liever direct iemand spreken? Bel of stuur een bericht via WhatsApp.`} />
      {reading.length > 0 && <ArticleLinks slugs={reading.map((x) => x.slug)} title="Lees verder in de Kennisbank" />}
    </div>
  );
}

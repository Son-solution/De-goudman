import Link from "next/link";
import { ArticleIndex } from "@/components/ArticleIndex";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Pic } from "@/components/Pic";
import { ContactSection } from "@/components/Sections";
import { articles } from "@/content/articles";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Kennisbank over goud, zilver, diamanten en horloges | De Goudman",
  description: "Leer keurmerken lezen, echt goud en zilver herkennen en ontdek waar u op let als u verkoopt. Heldere uitleg van De Goudman, zonder vakjargon.",
  path: "/kennisbank/",
});

export default function Page() {
  const [first, ...rest] = articles;
  return (
    <>
      <section className="dark relative overflow-clip pb-16 pt-32 lg:pb-24 lg:pt-40" data-ambient>
        <div className="aura" aria-hidden />
        <div className="wrap relative">
          <Breadcrumbs items={[{ name: "Kennisbank", path: "/kennisbank/" }]} className="settle mb-7" />
          <div className="grid items-end gap-x-20 gap-y-6 lg:grid-cols-12">
            <h1 className="t-hero lg:col-span-7"><span className="line"><span>Weten wat u heeft</span></span></h1>
            <p className="lead settle lg:col-span-5">Wie goed geïnformeerd is, verkoopt met een gerust gevoel. Hier leggen we uit hoe u stempels leest, wat metaal waard maakt en waar u op kunt letten.</p>
          </div>
          <Link href={`/kennisbank/${first.slug}/`} className="settle group mt-14 grid items-center gap-x-14 gap-y-8 lg:grid-cols-12">
            <div className="frame sheen aspect-[16/9] rounded-stage lg:col-span-8"><div className="drift absolute inset-0"><Pic name={first.image} priority sizes="(min-width: 64rem) 62vw, 100vw" /></div></div>
            <div className="lg:col-span-4"><h2 className="t-2 transition-colors group-hover:text-champagne">{first.title}</h2><p className="muted mt-4">{first.description}</p><span className="link mt-5 inline-block py-2">Lees het artikel</span></div>
          </Link>
        </div>
      </section>
      <section className="sec light" data-ambient aria-label="Alle artikelen"><div className="wrap"><ArticleIndex rows={rest.map(({ slug, title, description, image, topic }) => ({ slug, title, description, image, topic }))} /></div></section>
      <ContactSection title="Staat uw vraag er niet tussen?" topic="Andere vraag" />
    </>
  );
}

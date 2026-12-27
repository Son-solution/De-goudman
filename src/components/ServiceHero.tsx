import type { ReactNode } from "react";
import { getService, mainServices } from "@/content/services";
import type { Service } from "@/content/types";
import { Beams, Flare, KeyLight, Lines, ToneLight } from "./Ambient";
import { Breadcrumbs } from "./Breadcrumbs";
import { Button } from "./Button";
import { HeroStage } from "./HeroStage";
import { Pic } from "./Pic";
import { Collage, DiamondFrame, SilverColumns, WatchFrame } from "./Visuals";

function Intro({ s, wide = false }: { s: Service; wide?: boolean }) {
  const parent = s.parent ? getService(s.parent) : null;
  const crumbs = [...(parent ? [{ name: parent.nav, path: `/${parent.path}/` }] : []), { name: s.nav, path: `/${s.path}/` }];
  return (
    <div className={`relative z-10 ${wide ? "max-w-4xl" : ""}`}>
      <Breadcrumbs items={crumbs} className="settle mb-7" />
      {parent && <p className="eyebrow settle mb-5" style={{ "--d": ".2s" } as React.CSSProperties}>{parent.nav}</p>}
      <h1 className={parent ? "t-1" : "t-hero"}><span className="line"><span>{s.h1}</span></span></h1>
      <p className="lead settle mt-7 max-w-[36rem]">{s.lead}</p>
      <div className="ctas settle mt-9 flex flex-wrap gap-3" style={{ "--d": ".5s" } as React.CSSProperties}>
        <Button href="/contact/">Maak een afspraak</Button>
        <Button href="tel:+31591547900" variant="line" icon="phone">0591 547 900</Button>
      </div>
    </div>
  );
}

function Split({ s, visual, className = "" }: { s: Service; visual: ReactNode; className?: string }) {
  return (
    <section className={`dark relative overflow-clip pb-16 pt-32 lg:flex lg:min-h-[min(100svh,64rem)] lg:items-center lg:pb-20 lg:pt-36 ${className}`} data-ambient>
      <div className="aura" aria-hidden />
      <ToneLight tone={s.tone} />
      <div className="wrap relative grid items-center gap-x-14 gap-y-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)]">
        <Intro s={s} />
        <div className="relative" data-hero-stage>{visual}</div>
      </div>
    </section>
  );
}

/** Elke categorie heeft een eigen kop met eigen beweging. */
export function ServiceHero({ s }: { s: Service }) {
  const fallback = mainServices.find((m) => m.tone === s.tone)!.images;
  const imgs = [...new Set([...s.images, ...fallback])];
  switch (s.tone) {
    case "zilver":
      return (
        <section className="dark relative overflow-clip pt-32 lg:pt-0" data-ambient>
          <div className="aura" aria-hidden />
          <Lines variant="rise" />
          <div className="wrap grid gap-x-14 gap-y-12 lg:min-h-[min(100svh,64rem)] lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)]">
            <div className="self-center lg:pb-16 lg:pt-36"><Intro s={s} /></div>
            <SilverColumns images={imgs.slice(0, 4)} priority className="h-[26rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[44%] lg:pr-5" />
          </div>
        </section>
      );
    case "diamanten":
      return <Split s={s} visual={<DiamondFrame image={imgs[0]} priority className="lg:-mr-10 lg:scale-110" />} />;
    case "horloges":
      return <Split s={s} visual={<WatchFrame image={imgs[0]} priority className="mx-auto max-w-[40rem]" />} />;
    case "verzamelingen":
      return <Split s={s} visual={<Collage images={imgs} priority />} />;
    case "platina":
      return (
        <section className="dark relative flex min-h-[min(100svh,64rem)] items-end overflow-clip pb-16 pt-36 lg:pb-24" data-ambient>
          <div className="sheen absolute inset-0 overflow-hidden" data-hero-stage><div className="drift absolute inset-0 grayscale"><Pic name={imgs[0]} priority pos="60% 50%" /></div><KeyLight /></div>
          <div className="absolute inset-0 bg-[linear-gradient(80deg,rgb(11_11_13/.94)_20%,rgb(11_11_13/.35)_75%)]" aria-hidden />
          <Beams />
          <Lines variant="rise" />
          <Flare y="30%" delay={3} />
          <div className="wrap relative"><Intro s={s} wide /></div>
        </section>
      );
    default:
      return (
        <section className={`dark relative flex items-center overflow-clip pb-28 pt-36 ${s.parent ? "min-h-[min(86svh,52rem)]" : "min-h-[min(100svh,64rem)]"}`} data-ambient>
          <HeroStage slides={imgs.slice(0, 3).map((image) => ({ image, label: "" }))} controls={false} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_11_13/.55),rgb(11_11_13/.82))] lg:bg-[linear-gradient(90deg,rgb(11_11_13/.9)_10%,rgb(11_11_13/.5)_45%,transparent_75%)]" aria-hidden />
          <Lines />
          <Flare y="36%" delay={3.5} />
          <div className="wrap relative"><div className="hero-copy"><Intro s={s} wide /></div></div>
        </section>
      );
  }
}

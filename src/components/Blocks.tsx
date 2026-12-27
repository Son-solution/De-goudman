import type { ImageKey } from "@/content/images";
import { watchBrands } from "@/content/site";
import type { Block, Tone } from "@/content/types";
import { Flare, KeyLight } from "./Ambient";
import { DiamondArt, GearsArt, Hallmark, ScaleArt } from "./Art";
import { Pic } from "./Pic";
import { Rich } from "./Rich";

type Surface = "dark" | "light";
const id = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function Art({ tone, className }: { tone: Tone; className: string }) {
  if (tone === "horloges") return <GearsArt className={className} />;
  if (tone === "diamanten") return <DiamondArt className={className} />;
  return <ScaleArt className={className} />;
}

function Body({ b, tone, images, flip }: { b: Block; tone: Tone; images: ImageKey[]; flip: boolean }) {
  switch (b.t) {
    case "text":
      return b.img ? (
        <div className="wrap grid items-center gap-x-20 gap-y-12 lg:grid-cols-12">
          <div className={`lg:col-span-6 ${flip ? "lg:order-2 lg:col-start-7" : ""}`}>
            <h2 className="t-2" data-reveal>{b.h}</h2>
            <div className="prose mt-7 max-w-[60ch]" data-reveal>{b.p.map((p) => <p key={p.slice(0, 30)}><Rich text={p} /></p>)}</div>
          </div>
          <div className={`layer lg:col-span-5 ${flip ? "flip lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
            <div className="frame sheen aspect-[4/5] rounded-stage max-lg:aspect-[4/3]" data-mask>
              <div className="drift absolute inset-0"><Pic name={b.img} sizes="(min-width: 64rem) 42vw, 100vw" /></div>
            </div>
          </div>
        </div>
      ) : (
        <div className="wrap grid gap-x-20 gap-y-8 lg:grid-cols-12">
          <h2 className="t-2 lg:col-span-5" data-reveal>{b.h}</h2>
          <div className="prose lead lg:col-span-7" data-reveal>{b.p.map((p) => <p key={p.slice(0, 30)}><Rich text={p} /></p>)}</div>
        </div>
      );
    case "accept":
      return (
        <div className="wrap grid gap-x-20 gap-y-10 lg:grid-cols-12">
          <div className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
            <h2 className="t-2" data-reveal>{b.h}</h2>
            {b.intro && <p className="muted mt-6"><Rich text={b.intro} /></p>}
          </div>
          <ul className="lg:col-span-8" data-reveal="stagger">
            {b.items.map((x, i) => (
              <li key={x.n} className="group">
                <span className="rule" style={{ "--d": `${i * -1.7}s` } as React.CSSProperties} />
                <div className="grid gap-x-10 gap-y-1 py-6 transition-transform duration-500 ease-(--ease) group-hover:translate-x-2 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                  <h3 className="t-3"><Rich text={x.n} /></h3>
                  <p className="muted sm:pt-1"><Rich text={x.d} /></p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      );
    case "factors":
      return (
        <div className="wrap">
          <Art tone={tone} className="pointer-events-none absolute right-(--gutter) -top-10 hidden w-[21rem] opacity-60 lg:block" />
          <div className="relative max-w-3xl" data-reveal>
            <h2 className="t-1">{b.h}</h2>
            {b.intro && <p className="lead muted mt-6"><Rich text={b.intro} /></p>}
          </div>
          <ul className={`relative mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 ${b.intro ? "lg:mt-28" : "lg:mt-44"} ${b.items.length === 5 ? "lg:grid-cols-5" : b.items.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`} data-reveal="stagger">
            {b.items.map((x, i) => (
              <li key={x.n}>
                <span className="rule mb-6" style={{ "--d": `${i * -2.2}s` } as React.CSSProperties} />
                <h3 className="t-3">{x.n}</h3>
                <p className="muted mt-3"><Rich text={x.d} /></p>
              </li>
            ))}
          </ul>
        </div>
      );
    case "steps":
      return (
        <div className="wrap">
          <h2 className="t-1 max-w-4xl" data-reveal>{b.h}</h2>
          <ol className="relative mt-12 grid gap-y-9 lg:mt-20 lg:auto-cols-fr lg:grid-flow-col lg:gap-x-10">
            {b.items.map((x, i) => (
              <li key={x.n} className="grid grid-cols-[3rem_1fr] gap-x-4 lg:block" data-reveal>
                <span className="gilded font-serif text-5xl leading-none" style={{ "--d": `${i * -1.5}s` } as React.CSSProperties} aria-hidden>{i + 1}</span>
                <span className="rule !hidden lg:!block lg:my-6" style={{ "--d": `${i * 1.4}s` } as React.CSSProperties} />
                <div><h3 className="t-3">{x.n}</h3><p className="muted mt-3"><Rich text={x.d} /></p></div>
              </li>
            ))}
          </ol>
        </div>
      );
    case "tips":
      return (
        <div className="wrap grid items-center gap-x-20 gap-y-12 lg:grid-cols-12">
          <div className="layer flip lg:col-span-5"><div className="frame sheen aspect-[4/3] rounded-stage lg:aspect-[4/5]" data-mask><div className="drift-2 absolute inset-0"><Pic name={images[1] ?? images[0]} sizes="(min-width: 64rem) 42vw, 100vw" /></div></div></div>
          <div className="lg:col-span-7">
            <h2 className="t-2" data-reveal>{b.h}</h2>
            {b.intro && <p className="lead muted mt-5"><Rich text={b.intro} /></p>}
            <ul className="mt-9 space-y-5" data-reveal="stagger">
              {b.items.map((x) => (
                <li key={x.slice(0, 40)} className="grid grid-cols-[1.4rem_1fr] gap-x-4">
                  <svg viewBox="0 0 20 20" className="mt-[.45rem] size-4" aria-hidden><path d="M10 0 12 8 20 10 12 12 10 20 8 12 0 10 8 8Z" fill="var(--accent)" /></svg>
                  <span className="max-w-[60ch]"><Rich text={x} /></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      );
    case "marks":
      return (
        <div className="wrap">
          <div className="grid gap-x-20 gap-y-6 lg:grid-cols-12" data-reveal>
            <h2 className="t-2 lg:col-span-6">{b.h}</h2>
            {b.intro && <p className="lead muted lg:col-span-6"><Rich text={b.intro} /></p>}
          </div>
          <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4" data-reveal="stagger">
            {b.items.map((x, i) => (
              <li key={x.mark + x.n}>
                <div className="float" style={{ "--d": `${i * -2}s` } as React.CSSProperties}><Hallmark mark={x.mark} className="w-40" /></div>
                <h3 className="t-3 mt-7">{x.n}</h3>
                <p className="muted mt-2"><Rich text={x.d} /></p>
              </li>
            ))}
          </ul>
        </div>
      );
    case "brands":
      return (
        <>
          <div className="wrap grid gap-x-20 gap-y-6 lg:grid-cols-12" data-reveal>
            <h2 className="t-2 lg:col-span-6">{b.h}</h2>
            <p className="muted lg:col-span-6"><Rich text={b.p} /></p>
          </div>
          <ul className="sr-only">{watchBrands.map((w) => <li key={w}>{w}</li>)}</ul>
          <div className="mt-14 space-y-4" aria-hidden>
            {[watchBrands.slice(0, 11), watchBrands.slice(11)].map((row, r) => (
              <div key={r} className={`marquee ${r ? "rev" : ""}`} style={{ "--speed": `${70 + r * 14}s` } as React.CSSProperties}>
                {[0, 1].map((c) => <div key={c} className="flex shrink-0 items-center">{[...row, ...row].map((w, i) => <span key={i} className="flex items-center font-serif text-[clamp(1.8rem,3.6vw,3.4rem)] leading-tight"><span className={`px-8 ${i % 3 === 0 ? "gilded" : ""}`}>{w}</span><span className="size-1.5 rotate-45 bg-(--accent) opacity-60" /></span>)}</div>)}
              </div>
            ))}
          </div>
        </>
      );
    case "statement":
      return null;
  }
}

export function Statement({ text, image }: { text: string; image: ImageKey }) {
  return (
    <section className="dark relative flex min-h-[70svh] items-center overflow-clip py-28" data-ambient>
      <div className="sheen absolute inset-0 overflow-hidden"><div className="drift absolute inset-0 opacity-80 brightness-[.45]"><Pic name={image} alt="" /></div><KeyLight /></div>
      <Flare y="55%" delay={2} period={12} />
      <div className="wrap relative"><p className="t-1 max-w-[19ch] font-serif text-balance [font-style:italic]" data-reveal>{text}</p></div>
    </section>
  );
}

export function Blocks({ blocks, tone, images }: { blocks: Block[]; tone: Tone; images: ImageKey[] }) {
  let on: Surface = "dark";
  let texts = 0;
  return blocks.map((b, i) => {
    if (b.t === "statement") { on = "dark"; return <Statement key={i} text={b.text} image={images[images.length - 1]} />; }
    on = on === "dark" ? "light" : "dark";
    const flip = b.t === "text" && texts++ % 2 === 1;
    const heading = id(b.h);
    return (
      <section key={i} id={heading} className={`sec ${on === "light" ? (i % 4 === 0 ? "paper light !bg-white" : "light") : "coal"}`} data-ambient>
        {on === "dark" && <div className="aura" aria-hidden />}
        <div className="relative"><Body b={b} tone={tone} images={images} flip={flip} /></div>
      </section>
    );
  });
}

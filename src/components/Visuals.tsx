import type { ImageKey } from "@/content/images";
import { Beams, Dispersion, Glints, Lines } from "./Ambient";
import { BezelArt, DiamondArt } from "./Art";
import { Pic } from "./Pic";

/** Zilver: twee kolommen foto's die rustig langs elkaar schuiven. */
export function SilverColumns({ images, priority = false, className = "" }: { images: ImageKey[]; priority?: boolean; className?: string }) {
  const half = Math.ceil(images.length / 2);
  const cols = [images.slice(0, half), images.slice(half).length ? images.slice(half) : images];
  return (
    <div className={`relative grid grid-cols-2 gap-3 overflow-hidden lg:gap-5 ${className}`}>
      <Beams className="z-10" />
      {cols.map((col, c) => (
        <div key={c} className={`column ${c ? "rev" : ""}`}>
          {[0, 1].map((copy) =>
            Array.from({ length: Math.ceil(3 / col.length) }, () => col).flat().map((name, i) => (
              <div key={`${copy}-${i}`} className="frame sheen aspect-[3/4]" aria-hidden={copy > 0 || i >= col.length} style={{ "--d": `${c * 3 + i * 2}s` } as React.CSSProperties}>
                <Pic name={name} sizes="(min-width: 64rem) 26vw, 50vw" priority={priority && copy === 0 && i === 0 && c === 0} alt={copy > 0 || i >= col.length ? "" : undefined} />
              </div>
            )),
          )}
        </div>
      ))}
    </div>
  );
}

/** Diamant: foto in de vorm van een geslepen steen, met licht dat de facetten volgt. */
export function DiamondFrame({ image, priority = false, className = "" }: { image: ImageKey; priority?: boolean; className?: string }) {
  return (
    <div className={`relative aspect-[520/420] ${className}`}>
      <div className="frame bleed !absolute inset-0" style={{ clipPath: "polygon(25% 14.3%, 75% 14.3%, 94.2% 38.1%, 50% 94.3%, 5.8% 38.1%)" }}>
        <div className="drift absolute inset-0"><div className={`absolute inset-0 ${image === "losse-diamanten" ? "origin-top-right scale-[1.85]" : ""}`}><Pic name={image} priority={priority} sizes="(min-width: 64rem) 90vw, 170vw" /></div></div>
        <Dispersion />
        <Glints />
        <div className="sheen absolute inset-0" aria-hidden />
      </div>
      <DiamondArt className="absolute inset-0 h-full w-full" />
    </div>
  );
}

/** Horloge: ronde uitsnede in een kast met lopende secondewijzer. */
export function WatchFrame({ image, priority = false, className = "" }: { image: ImageKey; priority?: boolean; className?: string }) {
  return (
    <div className={`relative aspect-square ${className}`}>
      <div className="frame !absolute inset-[9%] rounded-full"><div className="drift absolute inset-0"><Pic name={image} priority={priority} sizes="(min-width: 64rem) 44vw, 90vw" /></div><div className="crystal" aria-hidden /></div>
      <BezelArt className="absolute inset-0 h-full w-full" />
    </div>
  );
}

/** Verzamelingen: uitgelegde stukken, zoals op de taxatietafel. */
export function Collage({ images, priority = false, className = "" }: { images: ImageKey[]; priority?: boolean; className?: string }) {
  const at = ["left-0 top-[6%] w-[62%] aspect-[4/3]", "right-0 top-0 w-[33%] aspect-[3/4]", "right-[4%] bottom-0 w-[52%] aspect-[3/2]", "left-[8%] bottom-[3%] w-[30%] aspect-square"];
  return (
    <div className={`relative aspect-[10/9] ${className}`}>
      <Lines variant="frame" className="!-inset-[3%] !h-[106%] !w-[106%] !aspect-auto" />
      {images.slice(0, 4).map((name, i) => (
        <div key={name} className={`float absolute ${at[i]}`} style={{ "--d": `${i * -2.3}s` } as React.CSSProperties}>
          <div className={`frame sheen size-full ${i === 0 ? "rounded-card" : ""}`} style={{ "--d": `${2 + i * 2.5}s` } as React.CSSProperties}><Pic name={name} priority={priority && i === 0} sizes="(min-width: 64rem) 32vw, 62vw" /></div>
        </div>
      ))}
    </div>
  );
}

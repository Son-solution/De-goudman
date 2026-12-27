import Image from "next/image";
import { images, type ImageKey } from "@/content/images";

/** Beeldvullend: op een staand scherm bepaalt de hoogte hoe breed de foto moet zijn. */
export const FULL = "(max-aspect-ratio: 4/5) 75vh, 100vw";

type Props = { name: ImageKey; sizes?: string; className?: string; priority?: boolean; alt?: string; pos?: string };

/** Vullende foto binnen een .frame. */
export function Pic({ name, sizes = FULL, className = "", priority, alt, pos }: Props) {
  const img = images[name];
  return (
    <Image src={img.src} alt={alt ?? img.alt} fill sizes={sizes} preload={priority} fetchPriority={priority ? "high" : undefined} loading={priority ? "eager" : "lazy"} quality={priority ? 60 : 75} className={`object-cover ${className}`} style={pos ? { objectPosition: pos } : undefined} />
  );
}

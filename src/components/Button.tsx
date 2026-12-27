import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

type Props = { href: string; children: ReactNode; variant?: "gold" | "line"; icon?: "arrow" | "phone" | "none"; className?: string; delay?: number; glow?: boolean };

/** Goud of lijn. Primaire knoppen krijgen met `glow` een ademende gloed, ook zonder hover. */
export function Button({ href, children, variant = "gold", icon = "arrow", className = "", delay, glow = false }: Props) {
  const cls = `btn btn-${variant} ${glow ? "btn-glow" : ""} ${className}`;
  const style = delay !== undefined ? ({ "--d": `${delay}s` } as React.CSSProperties) : undefined;
  const body = (
    <>
      {icon === "phone" && <Phone aria-hidden strokeWidth={1.6} className="ico-phone" />}
      <span>{children}</span>
      {icon === "arrow" && <span className="btn-ico" aria-hidden><ArrowRight strokeWidth={1.6} /><ArrowRight strokeWidth={1.6} /></span>}
    </>
  );
  if (href.startsWith("/")) return <Link href={href} className={cls} style={style} data-magnetic>{body}</Link>;
  const ext = href.startsWith("http");
  return <a href={href} className={cls} style={style} data-magnetic {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{body}</a>;
}

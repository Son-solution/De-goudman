import Link from "next/link";
import { Fragment } from "react";

/** Zet **nadruk** en [links](/pad/) uit de contentbestanden om naar elementen. */
export function Rich({ text, plain = false }: { text: string; plain?: boolean }) {
  return text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return plain ? <Fragment key={i}>{link[1]}</Fragment> : <Link key={i} href={link[2]} className="link">{link[1]}</Link>;
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i} className="font-semibold">{bold[1]}</strong>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}
export const stripRich = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");

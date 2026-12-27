"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ImageKey } from "@/content/images";
import { getPaused } from "@/lib/motion";
import { Pic } from "./Pic";

type Row = { href: string; label: string; text: string; image: ImageKey };

/** Overzicht als register: de naam die actief is bepaalt het beeld. Zonder interactie loopt het vanzelf door. */
export function ServiceIndex({ rows }: { rows: Row[] }) {
  const [on, setOn] = useState(0);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => { if (!document.hidden && !getPaused()) setOn((i) => (i + 1) % rows.length); }, 4600);
    return () => clearInterval(t);
  }, [held, rows.length]);

  return (
    <div className="grid gap-x-16 lg:grid-cols-12" onPointerLeave={() => setHeld(false)} onBlur={() => setHeld(false)}>
      <ul className="lg:col-span-7" data-testid="service-index" data-active={on}>
        {rows.map((r, i) => (
          <li key={r.href} className="border-t border-black/15 last:border-b">
            <Link href={r.href} onPointerEnter={(e) => { if (e.pointerType === "mouse") { setHeld(true); setOn(i); } }} onFocus={() => { setHeld(true); setOn(i); }} className="group grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-x-5 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:py-6">
              <div className="frame aspect-[4/3] !rounded-[0.9rem] lg:hidden"><div className={i % 2 ? "drift-2 absolute inset-0" : "drift absolute inset-0"}><Pic name={r.image} alt="" sizes="9rem" /></div></div>
              <h3 className={`t-2 max-[359px]:!text-[1.6rem] !leading-none transition-[color,transform] duration-700 ease-(--ease) max-lg:mb-1 max-lg:self-end ${on === i ? "lg:text-bronze lg:translate-x-4" : ""}`}>{r.label}</h3>
              <p className="muted max-lg:col-start-2 max-lg:self-start max-lg:text-[0.98rem] max-lg:leading-snug">{r.text}</p>
            </Link>
          </li>
        ))}
      </ul>
      <div className="relative hidden lg:col-span-5 lg:block" aria-hidden>
        <div className="layer sticky top-32"><div className="frame sheen aspect-[4/5] rounded-stage">
          {rows.map((r, i) => <div key={r.href} className="fade-slide" data-on={i === on}><div className={i % 2 ? "drift-2 absolute inset-0" : "drift absolute inset-0"}><Pic name={r.image} alt="" sizes="38vw" /></div></div>)}
        </div></div>
      </div>
    </div>
  );
}

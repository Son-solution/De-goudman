"use client";

import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import type { ImageKey } from "@/content/images";
import { Pic } from "./Pic";

type Row = { slug: string; title: string; description: string; image: ImageKey; topic: string };

export function ArticleIndex({ rows }: { rows: Row[] }) {
  const topics = ["Alles", ...new Set(rows.map((r) => r.topic))];
  const [topic, setTopic] = useState("Alles");
  const shown = rows.filter((r) => topic === "Alles" || r.topic === topic);
  return (
    <>
      <div role="group" aria-label="Kies een onderwerp" className="flex flex-wrap gap-2">
        {topics.map((t) => <button key={t} type="button" aria-pressed={t === topic} onClick={() => setTopic(t)} className={`min-h-11 rounded-btn border px-4 text-lg transition-colors ${t === topic ? "border-bronze bg-bronze text-white" : "border-black/12 bg-white/60 hover:border-bronze/50"}`}>{t}</button>)}
      </div>
      <p className="sr-only" role="status">{shown.length} artikelen</p>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {shown.map((r, i) => (
                <m.li key={r.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                  <Link href={`/kennisbank/${r.slug}/`} className="card group h-full">
                    <div className="frame sheen aspect-[3/2]" style={{ "--d": `${(i % 5) * 2}s` } as React.CSSProperties}><div className={`${i % 2 ? "drift-2" : "drift"} absolute inset-0`}><Pic name={r.image} sizes="(min-width: 64rem) 32vw, (min-width: 40rem) 50vw, 100vw" /></div></div>
                    <h2 className="t-3 mt-5 px-2 transition-colors group-hover:text-bronze">{r.title}</h2>
                    <p className="muted mt-2 px-2">{r.description}</p>
                  </Link>
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
        </MotionConfig>
      </LazyMotion>
    </>
  );
}

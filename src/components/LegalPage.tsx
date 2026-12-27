import type { ReactNode } from "react";
import { Breadcrumbs } from "./Breadcrumbs";

export function LegalPage({ title, path, children }: { title: string; path: string; children: ReactNode }) {
  return (
    <>
      <section className="dark relative overflow-clip pb-14 pt-32 lg:pb-20 lg:pt-44" data-ambient>
        <div className="aura" aria-hidden />
        <div className="wrap relative"><Breadcrumbs items={[{ name: title, path }]} className="settle mb-7" /><h1 className="t-1"><span className="line"><span>{title}</span></span></h1></div>
      </section>
      <section className="sec light !pt-16"><div className="wrap"><div className="legal max-w-[70ch]">{children}</div></div></section>
    </>
  );
}

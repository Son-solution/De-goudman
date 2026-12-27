import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { WatchFrame } from "@/components/Visuals";

export const metadata: Metadata = { title: "Pagina niet gevonden | De Goudman", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="dark relative flex min-h-[90svh] items-center overflow-clip pb-16 pt-36" data-ambient data-tone="horloges">
      <div className="aura" aria-hidden />
      <div className="wrap relative grid items-center gap-x-20 gap-y-12 lg:grid-cols-2">
        <div><h1 className="t-1">Deze pagina is er niet meer, of heeft nooit bestaan</h1><p className="lead muted mt-6 max-w-lg">Misschien is het adres veranderd of zit er een typefout in. Vanaf hier vindt u de weg weer terug.</p><div className="mt-8 flex flex-wrap gap-3"><Button href="/">Naar de homepage</Button><Button href="/edelmetalen-verkopen/" variant="line">Wat wij kopen</Button></div></div>
        <WatchFrame image="zakhorloge-goud" className="mx-auto w-full max-w-[30rem]" />
      </div>
    </section>
  );
}

/*
 * Fotografische sfeerlagen die doorlopend bewegen: studiolicht, lichtstrepen, gouden lijnen,
 * lichtbreking in diamant en schittering. Geen losse objecten, alleen licht over echte foto's.
 * Puur CSS, decoratief en verborgen voor schermlezers.
 */

const css = (o: Record<string, string | number>) => o as React.CSSProperties;

/** Anamorfe lichtstreep, zoals een lens die een felle reflectie opvangt. */
export function Flare({ y = "38%", delay = 3, period = 13 }: { y?: string; delay?: number; period?: number }) {
  return <span className="flare" aria-hidden style={css({ "--y": y, "--d": `${delay}s`, "--t": `${period}s` })} />;
}

/** Studiolicht dat traag over een foto beweegt: een warme hoofdlamp en een zachte lichtbak. */
export function KeyLight({ delay = 0, className = "" }: { delay?: number; className?: string }) {
  return <span className={`keylight ${className}`} aria-hidden style={css({ "--d": `${delay}s` })} />;
}

/* Lijnen blijven in de lege hoek rechtsonder, nooit door tekst heen. Uniform geschaald, zodat ze overal even fijn blijven. */
const paths = {
  sweep: { vb: "0 0 1600 900", fit: "xMaxYMax slice", d: ["M620 905 C 940 860, 1230 770, 1610 700", "M860 912 C 1110 875, 1340 825, 1610 795"] },
  rise: { vb: "0 0 1600 900", fit: "xMaxYMax slice", d: ["M1150 905 C 1215 690, 1370 470, 1610 350", "M1350 905 C 1395 760, 1490 640, 1610 600"] },
  frame: { vb: "0 0 100 100", fit: "none", d: ["M2 20 V 2 H 20", "M98 80 V 98 H 80"] },
};

/**
 * Fijne gouden lijnen met een lichtpunt dat erlangs glijdt. Vervangt zwevende objecten:
 * rust en precisie in plaats van losse decoratie.
 */
export function Lines({ variant = "sweep", className = "" }: { variant?: keyof typeof paths; className?: string }) {
  const v = paths[variant];
  const frame = variant === "frame";
  return (
    <svg className={`lines ${className}`} viewBox={v.vb} preserveAspectRatio={v.fit} aria-hidden focusable="false">
      {v.d.map((d, i) => (
        <g key={d}>
          <path d={d} className="lines-base" vectorEffect={frame ? "non-scaling-stroke" : undefined} />
          {!frame && <path d={d} className="lines-glide" pathLength={1} style={css({ "--d": `${-i * 4.5}s`, "--t": `${13 + i * 3}s` })} />}
        </g>
      ))}
    </svg>
  );
}

const glints = [[22, 34, 0, 30], [64, 22, 1.4, 22], [78, 58, 2.6, 34], [41, 68, 3.5, 20], [55, 44, 4.6, 26], [30, 52, 5.7, 18], [70, 38, 6.4, 24]];
/** Schittering zoals een camera die opvangt: kort, scherp, met fijne stralen en een zweem van kleur. */
export function Glints({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      {glints.map(([x, y, d, s]) => <i key={`${x}-${y}`} className="glint" style={css({ left: `${x}%`, top: `${y}%`, "--d": `${d}s`, "--s": `${s}px` })} />)}
    </div>
  );
}

/** Lichtbreking: een smalle band van spectrale kleuren die over de stenen trekt. */
export function Dispersion({ className = "" }: { className?: string }) {
  return <span className={`disperse ${className}`} aria-hidden />;
}

/** Platina: brede, zachte lichtbanen zoals studiolampen die over metaal schuiven. */
export function Beams({ className = "" }: { className?: string }) {
  return (
    <div className={`beams ${className}`} aria-hidden>
      {[[10, 14, 0], [38, 9, -5], [62, 12, -9], [84, 7, -3]].map(([x, w, d]) => <i key={x} style={css({ "--x": `${x}%`, "--w": `${w}%`, "--d": `${d}s`, "--t": `${15 + (x % 7)}s` })} />)}
    </div>
  );
}

/** Eén lichtconcept per categorie, voor koppen en grote beeldvlakken. */
export function ToneLight({ tone }: { tone: string }) {
  switch (tone) {
    case "zilver":
    case "platina":
      return <><Beams /><Lines variant="rise" /></>;
    case "diamanten":
      return <Lines variant="rise" />;
    case "horloges":
      return <Lines variant="rise" />;
    default:
      return <><Lines /><Flare y="36%" delay={3.5} /></>;
  }
}

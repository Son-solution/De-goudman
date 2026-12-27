/* Getekende, doorlopend bewegende details. Puur decoratief, dus verborgen voor schermlezers. */

export function ScaleArt({ className = "" }: { className?: string }) {
  const pan = "M-62 0 A62 26 0 0 0 62 0 Z";
  return (
    <svg viewBox="0 0 480 440" className={className} aria-hidden fill="none" stroke="var(--accent)" strokeWidth="1.4">
      <path d="M240 70V392M176 392h128M198 380h84" />
      <path d="M240 392c-8-60-8-240 0-322 8 82 8 262 0 322Z" fill="rgb(var(--light) / .12)" />
      <circle cx="240" cy="62" r="9" />
      <g className="beam" style={{ transformBox: "view-box", transformOrigin: "240px 82px" }}>
        <path d="M72 96C130 74 190 78 240 82s110-8 168 14" strokeWidth="2.4" />
        {[72, 408].map((x) => (
          <g key={x} className="beam-pan" style={{ transformBox: "view-box", transformOrigin: `${x}px 96px` }}>
            <path d={`M${x} 96 L${x - 62} 246 M${x} 96 L${x + 62} 246`} strokeWidth="1" />
            <g transform={`translate(${x} 246)`}><path d={pan} fill="rgb(var(--light) / .1)" /><path d="M-70 0H70" />{x === 72 ? <path d="M-30-2l7-18h46l7 18Z M-9-22l5-14h26l5 14Z" fill="rgb(var(--light) / .22)" /> : <path d="M-13-2v-26h26v26Z M-5-28v-7H5v7 M20-2v-14h15v14Z" fill="rgb(var(--light) / .12)" />}</g>
          </g>
        ))}
      </g>
      <path className="trace" pathLength={1} d="M176 392h128M240 392V70" stroke="var(--accent-soft)" strokeWidth="2" />
    </svg>
  );
}

export function Gear({ r, n, x, y, speed, rev }: { r: number; n: number; x: number; y: number; speed: number; rev?: boolean }) {
  const t = Math.min(9, r * 0.13);
  const d = Array.from({ length: n }, (_, i) => {
    const s = (Math.PI * 2) / n;
    const p = (a: number, q: number) => `${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`;
    const a = i * s;
    return `${i ? "L" : "M"}${p(a, r - t)}L${p(a + s * 0.2, r)}L${p(a + s * 0.48, r)}L${p(a + s * 0.66, r - t)}`;
  }).join("");
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`spin ${rev ? "rev" : ""}`} style={{ "--speed": `${speed}s` } as React.CSSProperties}>
        <path d={`${d}Z`} />
        <circle r={r * 0.72} />
        {Array.from({ length: 5 }, (_, i) => { const a = (i * Math.PI * 2) / 5; return <path key={i} d={`M${(Math.cos(a) * r * 0.16).toFixed(1)} ${(Math.sin(a) * r * 0.16).toFixed(1)}L${(Math.cos(a) * r * 0.72).toFixed(1)} ${(Math.sin(a) * r * 0.72).toFixed(1)}`} />; })}
        <circle r={r * 0.16} fill="rgb(var(--light) / .3)" />
      </g>
    </g>
  );
}
export function GearsArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 440" className={className} aria-hidden fill="none" stroke="var(--accent)" strokeWidth="1.2">
      <Gear r={130} n={60} x={186} y={204} speed={60} />
      <Gear r={65} n={30} x={362} y={122} speed={30} rev />
      <Gear r={78} n={36} x={340} y={318} speed={36} rev />
      <Gear r={39} n={18} x={450} y={356} speed={18} />
    </svg>
  );
}

/** Horlogering met lopende secondewijzer, om een foto heen. */
export function BezelArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-250 -250 500 500" className={className} aria-hidden fill="none" stroke="var(--accent)">
      <g className="spin" style={{ "--speed": "240s", transformBox: "view-box", transformOrigin: "0 0" } as React.CSSProperties}>
        {Array.from({ length: 120 }, (_, i) => <path key={i} d={`M0 -${i % 10 === 0 ? 216 : i % 2 ? 231 : 226}V-238`} transform={`rotate(${i * 3})`} strokeWidth={i % 10 === 0 ? 2.6 : 1} opacity={i % 10 === 0 ? 1 : 0.6} />)}
      </g>
      <circle r="243" strokeWidth="1" opacity=".5" /><circle r="207" strokeWidth="1" opacity=".5" />
      {/* Rotor: een smalle boog die heen en weer zwaait, zoals in een automatisch uurwerk */}
      <g className="rotor"><path d="M-74 -199 A212 212 0 0 1 74 -199" stroke="var(--accent-soft)" strokeWidth="3" strokeLinecap="round" opacity=".55" /></g>
      {/* Secondewijzer met contragewicht, vloeiend als een automatisch uurwerk */}
      <g className="spin" style={{ "--speed": "60s", transformBox: "view-box", transformOrigin: "0 0" } as React.CSSProperties}><path d="M0 46V-228" stroke="var(--accent-soft)" strokeWidth="1.4" /><path d="M0 46V20" stroke="var(--accent-soft)" strokeWidth="4" strokeLinecap="round" /><circle r="5" fill="var(--accent-soft)" /><circle r="2" fill="#0b0b0d" /></g>
    </svg>
  );
}

export function DiamondArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 420" className={className} aria-hidden fill="none" stroke="var(--accent)" strokeWidth="1.1" strokeLinejoin="round">
      <path d="M130 60H390L490 160 260 396 30 160Z" fill="rgb(var(--light) / .05)" />
      <path d="M30 160H490M130 60 172 160 260 60 348 160 390 60M172 160 260 396 348 160M80 110l92 50M440 110l-92 50" opacity=".75" />
      <path className="trace" pathLength={1} d="M130 60H390L490 160 260 396 30 160Z" stroke="#fff" strokeWidth="2" />
      <path className="trace" pathLength={1} d="M172 160 260 60 348 160 260 396Z" stroke="#fff" strokeWidth="1.4" style={{ "--d": "-4s" } as React.CSSProperties} />
    </svg>
  );
}

/** Keurmerk: het gehalte in een kader zoals op Nederlandse sieraden. */
export function Hallmark({ mark, className = "" }: { mark: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 72" className={className} role="img" aria-label={`Stempel ${mark}`}>
      <path d="M18 2h84l16 18v32l-16 18H18L2 52V20Z" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
      <path d="M18 2h84l16 18v32l-16 18H18L2 52V20Z" fill="none" stroke="var(--accent-soft)" strokeWidth="2.6" className="trace" pathLength={1} />
      <text x="60" y="48" textAnchor="middle" fontFamily="var(--font-serif)" fontSize="34" fill="currentColor">{mark}</text>
    </svg>
  );
}

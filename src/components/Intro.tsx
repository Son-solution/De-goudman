import { LOGO_H, LOGO_PATH, LOGO_W } from "./logo-path";

const strokes = LOGO_PATH.split(/(?=M)/);
const dust = Array.from({ length: 30 }, (_, i) => ({
  x: (i * 37 + 7) % 100,
  y: 28 + ((i * 53 + 11) % 64),
  s: 1.2 + (i % 3) * 0.9,
  t: 2.4 + (i % 5) * 0.5,
  d: (i % 10) * 0.13,
  dx: ((i * 29) % 44) - 22,
}));
const stars = [{ x: 64, y: 4, d: 2.3 }, { x: 101, y: 62, d: 2.6 }, { x: 31, y: 2, d: 2.85 }];

/**
 * Het verloop van de introductie na het openen van het doek. Draait direct tijdens het laden van de HTML,
 * zonder te wachten op React of GSAP. De onthulling van het logo zelf is pure CSS en heeft geen script nodig.
 */
const script = `(function(){var d=document.documentElement,el=document.getElementById("intro");if(!el||d.dataset.intro!=="play")return;
var wrap=el.querySelector(".i-wrap"),logo=el.querySelector(".i-fill"),top=el.querySelector(".i-half.top"),bot=el.querySelector(".i-half.bottom"),btn=el.querySelector(".i-skip");
var t0=performance.now(),EXIT=3050,LATE=4400,E="cubic-bezier(.76,0,.18,1)",timer=0,state=0;
function now(){return performance.now()-t0}
function done(){if(state===3)return;state=3;clearTimeout(timer);d.dataset.intro="done";try{sessionStorage.setItem("dg-intro","1")}catch(e){}document.removeEventListener("keydown",key);dispatchEvent(new Event("dg-intro-done"))}
function fade(){state=2;d.dataset.intro="exit";el.animate([{opacity:1},{opacity:0}],{duration:380,easing:"ease",fill:"forwards"}).onfinish=done;timer=setTimeout(done,800)}
function exit(){if(state)return;if(!el.animate){done();return}var t=now();
if(t>LATE){state=2;timer=setTimeout(done,Math.max(0,5500-t));return}
state=2;d.dataset.intro="exit";
var h=document.querySelector(".brand-link svg"),a=logo.getBoundingClientRect(),b=h&&h.getBoundingClientRect();
if(b&&b.width&&a.width){var s=b.width/a.width,x=b.left+b.width/2-(a.left+a.width/2),y=b.top+b.height/2-(a.top+a.height/2);wrap.animate([{transform:"none"},{transform:"translate("+x+"px,"+y+"px) scale("+s+")"}],{duration:1050,easing:E,fill:"forwards"})}
else wrap.animate([{opacity:1},{opacity:0}],{duration:500,fill:"forwards"});
el.querySelectorAll(".i-fade").forEach(function(n){var r=n.classList.contains("i-room");n.animate([{opacity:getComputedStyle(n).opacity},{opacity:0}],{duration:r?700:380,delay:r?120:0,easing:"ease",fill:"forwards"})});
top.animate([{transform:"none"},{transform:"translate3d(0,-101%,0)"}],{duration:1050,delay:140,easing:E,fill:"forwards"});
bot.animate([{transform:"none"},{transform:"translate3d(0,101%,0)"}],{duration:1050,delay:140,easing:E,fill:"forwards"}).onfinish=done;
timer=setTimeout(done,1700)}
function skip(){if(state===0){clearTimeout(timer);el.animate?fade():done()}else done()}
function key(e){if(e.key==="Escape")skip()}
btn.addEventListener("click",skip);document.addEventListener("keydown",key);
timer=setTimeout(exit,EXIT)})()`;

/**
 * Openingsscène van ruim drie seconden met het originele logo. Speelt één keer per browsersessie op de homepage.
 * Tijdens ontwikkeling speelt /?intro de scène opnieuw af.
 */
export function Intro() {
  return (
    <div id="intro" className="intro" data-testid="intro">
      <div className="i-half top" aria-hidden />
      <div className="i-half bottom" aria-hidden />
      <div className="i-room i-fade" aria-hidden>
        <div className="i-glow" />
        <div className="i-rays" />
        <div className="i-orb a" />
        <div className="i-orb b" />
        <div className="i-vignette" />
      </div>
      <div className="i-dust i-fade" aria-hidden>
        {dust.map((p, i) => <i key={i} style={{ "--x": `${p.x}%`, "--y": `${p.y}%`, "--s": `${p.s}px`, "--t": `${p.t}s`, "--d": `${p.d}s`, "--dx": `${p.dx}px` } as React.CSSProperties} />)}
      </div>
      <div className="i-center" aria-hidden>
        <div className="i-stack">
          <div className="i-wrap">
            <div className="i-halo i-fade" />
            <svg className="i-fill" viewBox={`0 0 ${LOGO_W} ${LOGO_H}`}>
              <defs>
                <clipPath id="i-clip"><path d={LOGO_PATH} clipRule="evenodd" /></clipPath>
                <radialGradient id="i-star-glow"><stop offset="0" stopColor="#fff4d0" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
                <linearGradient id="i-ray" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="#fff7dc" stopOpacity="0" />
                  <stop offset=".5" stopColor="#fff7dc" stopOpacity=".95" />
                  <stop offset="1" stopColor="#fff7dc" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={LOGO_PATH} fill="#C5A550" fillRule="evenodd" />
              <g clipPath="url(#i-clip)">
                <rect className="i-sweep" x="0" y="-120" width="440" height={LOGO_H + 240} fill="url(#i-ray)" />
                <rect className="i-sweep thin" x="0" y="-120" width="150" height={LOGO_H + 240} fill="url(#i-ray)" />
              </g>
            </svg>
            <svg className="i-lines" viewBox={`0 0 ${LOGO_W} ${LOGO_H}`}>
              <g fill="none" stroke="#f3dc9c" strokeWidth="4" strokeLinejoin="round">
                {strokes.map((d, i) => <path key={i} className="i-stroke" d={d} pathLength={1} style={{ "--i": i } as React.CSSProperties} />)}
              </g>
            </svg>
            {stars.map((s) => (
              <svg key={s.x} className="i-star i-fade" viewBox="-24 -24 48 48" style={{ left: `${s.x}%`, top: `${s.y}%`, animationDelay: `${s.d}s` }}>
                <circle r="7" fill="url(#i-star-glow)" />
                <path d="M0-24 1.8-1.8 24 0 1.8 1.8 0 24-1.8 1.8-24 0-1.8-1.8Z" fill="#fffaf0" />
              </svg>
            ))}
          </div>
          <span className="i-rule i-fade" />
          <span className="i-tag i-fade">Goud · Zilver · Diamanten · Horloges</span>
        </div>
      </div>
      <button type="button" className="i-skip i-fade">Introductie overslaan</button>
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </div>
  );
}

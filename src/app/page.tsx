import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Flare, KeyLight, Lines } from "@/components/Ambient";
import { ScaleArt } from "@/components/Art";
import { Button } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { GoldBar } from "@/components/GoldBar";
import { HeroStage, type Slide } from "@/components/HeroStage";
import { Intro } from "@/components/Intro";
import { Pic } from "@/components/Pic";
import { ArticleLinks, ContactSection, Visit } from "@/components/Sections";
import { ServiceIndex } from "@/components/ServiceIndex";
import { Collage, DiamondFrame, SilverColumns, WatchFrame } from "@/components/Visuals";
import { homeFaqs, homeRows, homeSteps } from "@/content/home";
import { childrenOf } from "@/content/services";
import { buysList, reasons } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Goud en zilver verkopen | De Goudman Emmen & Coevorden",
  description: "Verkoop goud, zilver, sieraden, munten, horloges en diamanten bij De Goudman. Gratis vrijblijvende waardebepaling in Emmen en op maandag in Coevorden.",
  path: "/",
});

const slides: Slide[] = [
  { image: "gouden-ketting", label: "Gouden sieraden" },
  { image: "goudbaren-munten", label: "Baren en munten" },
  { image: "horloges", label: "Horloges" },
  { image: "diamant-ring", label: "Diamanten" },
  { image: "aan-tafel", label: "Aan de taxatietafel" },
];
const hero = ["Een veilige en", "respectvolle manier", "om uw waardevolle", "bezit te verkopen."];
const ds = (n: number) => ({ "--d": `${n}s` }) as React.CSSProperties;
const Spark = () => <svg viewBox="0 0 20 20" className="size-3 shrink-0" aria-hidden><path d="M10 0 12 8 20 10 12 12 10 20 8 12 0 10 8 8Z" fill="var(--color-gold)" /></svg>;

function Kinds({ path }: { path: string }) {
  return (
    <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-1">
      {childrenOf(path).map((c) => <li key={c.path}><Link href={`/${c.path}/`} className="link inline-block py-2">{c.nav}</Link></li>)}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <Intro />

      <section className="dark relative flex min-h-[max(38rem,100svh)] items-end overflow-clip pb-28 pt-28 lg:items-center lg:pb-32" data-ambient data-testid="hero">
        <HeroStage slides={slides} />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgb(11_11_13/.97)_12%,rgb(11_11_13/.42)_62%,rgb(11_11_13/.2))] lg:bg-[linear-gradient(90deg,rgb(11_11_13/.82)_22%,rgb(11_11_13/.35)_55%,transparent_78%)]" aria-hidden />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-obsidian/85 to-transparent" aria-hidden />
        <Lines />
        <Flare y="34%" delay={4} />
        <Flare y="68%" delay={10.5} period={17} />
        <div className="wrap relative">
          <div className="hero-copy">
            <p className="eyebrow settle mb-7" style={ds(0.05)}>Emmen &amp; Coevorden</p>
            <h1 className="text-[clamp(1.95rem,5.7vw,6.1rem)] !leading-[1.01] max-sm:text-[clamp(1.95rem,9.8vw,3.4rem)]">
              {hero.map((l, i) => <span key={l} className="line" data-hero-line><span style={ds(0.1 + i * 0.09)}>{l} </span></span>)}
            </h1>
            <p className="lead settle mt-7 max-w-[34rem]" data-hero-rest style={ds(0.5)}>Neem gratis en vrijblijvend plaats aan onze taxatietafel, of bel een van onze inkoopspecialisten.</p>
            <div className="settle mt-8 flex flex-wrap gap-3" data-hero-rest style={ds(0.65)}>
              <Button href="tel:+31591547900" icon="phone" glow>Bel direct met een specialist</Button>
              <Button href="/locatie/" variant="line">Locaties en openingstijden</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="dark relative overflow-clip py-8" data-ambient aria-label="Wat wij kopen">
        <span className="rule !absolute inset-x-0 top-0" />
        <p className="sr-only">Wij kopen: {buysList.join(", ")}.</p>
        <div className="marquee" aria-hidden style={{ "--speed": "56s" } as React.CSSProperties}>
          {[0, 1].map((c) => <div key={c} className="flex shrink-0 items-center">{[...buysList, ...buysList].map((b, i) => <span key={i} className="flex items-center font-serif text-[clamp(1.5rem,2.4vw,2.3rem)]"><span className="gilded px-7" style={ds(i * -0.6)}>{b}</span><Spark /></span>)}</div>)}
        </div>
        <span className="rule !absolute inset-x-0 bottom-0" style={ds(-4.5)} />
      </section>

      <section className="sec light" data-ambient aria-labelledby="waarde-kop">
        <Lines variant="rise" className="hidden lg:block" />
        <div className="wrap relative grid gap-x-20 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <p className="eyebrow mb-6">Gratis waardebepaling</p>
            <h2 id="waarde-kop" className="t-1">U wilt iets van waarde verkopen. Wij laten zien wat het waard is en waarom.</h2>
          </div>
          <div className="lg:col-span-5 lg:pt-3" data-reveal>
            <div className="prose lead">
              <p>Een ring die niet meer past, een ketting van uw moeder, een la vol zilveren bestek. U hoeft niet te weten wat het is of of er een keurmerk op staat. Dat zoeken we samen met u uit.</p>
              <p>Wij testen, wegen en rekenen terwijl u erbij zit. Daarna krijgt u een eerlijk bod en beslist u zelf.</p>
            </div>
            <p className="t-3 mt-9 text-bronze">Gratis taxatie en contante uitbetaling</p>
            <p className="muted mt-2">Contant kan tot en met € 2.999,99. Daarboven betalen we per bank.</p>
            <Link href="/locatie/coevorden/" className="card group mt-9 flex items-center justify-between gap-6 !p-6 lg:!p-7">
              <span><strong className="t-3 block font-serif !font-normal">Sinds 21 december ook in Coevorden</strong><span className="muted">Iedere maandag bij De Hoeksteen. Onze winkel in Emmen blijft gewoon open.</span></span>
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-bronze/30 text-bronze transition-colors duration-500 group-hover:bg-bronze group-hover:text-white"><ArrowRight aria-hidden strokeWidth={1.4} className="size-5 transition-transform duration-500 group-hover:translate-x-0.5" /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="sec light !pt-0" data-ambient aria-labelledby="diensten-kop">
        <div className="wrap">
          <div className="mb-10 lg:mb-14" data-reveal><p className="eyebrow mb-5">Inkoop</p><h2 id="diensten-kop" className="t-2">Wat wij van u kopen</h2></div>
          <ServiceIndex rows={homeRows} />
        </div>
      </section>

      <section className="dark relative flex min-h-[max(40rem,96svh)] items-end overflow-clip pb-16 pt-40 lg:pb-24" data-ambient data-tone="goud" aria-labelledby="goud-kop">
        <div className="sheen absolute inset-0 overflow-hidden"><div className="drift absolute inset-0"><Pic name="goud-breed" pos="60% 50%" /></div><KeyLight /></div>
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(11_11_13/.95),rgb(11_11_13/.35)_70%,transparent)]" aria-hidden />
        <Lines />
        <Flare y="30%" delay={6} period={15} />
        <div className="wrap relative grid items-end gap-x-20 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal><p className="eyebrow mb-6">Goud</p><h2 id="goud-kop" className="t-hero">Goud taxeren en verkopen</h2></div>
          <div className="lg:col-span-5" data-reveal>
            <p className="lead">Wij bekijken uw goud met de loep en letten op keurmerken. Meestal gaat het om 14 karaat (585) of 18 karaat (750). Op basis daarvan doen we ter plekke een transparant bod.</p>
            <Kinds path="goud" />
            <Button href="/goud/" className="mt-7" glow>Goud verkopen</Button>
          </div>
        </div>
      </section>

      <section className="sec coal !py-0" data-ambient data-tone="zilver" aria-labelledby="zilver-kop">
        <div className="aura" aria-hidden />
        <div className="grid lg:grid-cols-2">
          <SilverColumns images={["zilveren-armbanden", "zilverbaren-reeks", "zilveren-oorringen", "zilveren-bestek"]} className="h-[24rem] px-3 sm:h-[32rem] lg:h-[56rem] lg:max-h-[100svh] lg:px-5" />
          <div className="relative flex flex-col justify-center px-(--gutter) py-16 lg:px-20" data-reveal>
            <p className="eyebrow relative mb-6">Zilver &amp; platina</p>
            <h2 id="zilver-kop" className="t-1 relative">Zilver uit de kast, het servies en de sieradendoos</h2>
            <p className="lead muted relative mt-7 max-w-xl">Bestek, schalen, guldens, armbanden en baren. Wij controleren of iets massief zilver is of verzilverd, en vertellen u het verschil.</p>
            <div className="relative"><Kinds path="zilver" /></div>
            <div className="relative mt-8 flex flex-wrap gap-3"><Button href="/zilver/">Zilver verkopen</Button><Button href="/platina/" variant="line">Platina verkopen</Button></div>
          </div>
        </div>
      </section>

      <section className="sec dark" data-ambient data-tone="diamanten" aria-labelledby="diamant-kop">
        <div className="aura" aria-hidden />
        <div className="wrap relative grid items-center gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow mb-6">Diamanten</p>
            <h2 id="diamant-kop" className="t-1">Een diamant beoordelen begint met goed licht</h2>
            <p className="lead muted mt-7">Gewicht, kleur, helderheid en slijpvorm bepalen samen wat een steen waard is. Heeft u een certificaat, neem dat dan mee.</p>
            <Kinds path="diamanten" />
            <Button href="/diamanten/" className="mt-7">Diamanten verkopen</Button>
          </div>
          <DiamondFrame image="losse-diamanten" className="lg:col-span-7 lg:-mr-16" />
        </div>
      </section>

      <section className="sec coal" data-ambient data-tone="horloges" aria-labelledby="horloge-kop">
        <div className="aura" aria-hidden />
        <div className="wrap relative grid items-center gap-x-20 gap-y-12 lg:grid-cols-12">
          <WatchFrame image="horloge-uurwerk" className="mx-auto w-full max-w-[34rem] lg:order-none lg:col-span-6" />
          <div className="lg:col-span-6" data-reveal>
            <p className="eyebrow mb-6">Horloges</p>
            <h2 id="horloge-kop" className="t-1">Horloges, lopend of stilgevallen</h2>
            <p className="lead muted mt-7">Merk, model, staat en originele onderdelen tellen mee. Met doos en papieren kunnen we een luxe horloge vollediger beoordelen, maar zonder mag u ook langskomen.</p>
            <Kinds path="horloges" />
            <Button href="/horloges/" className="mt-7">Horloges verkopen</Button>
          </div>
        </div>
      </section>

      <section className="sec light" data-ambient data-tone="verzamelingen" aria-labelledby="verzameling-kop">
        <div className="wrap relative grid items-center gap-x-20 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow mb-6">Verzamelingen</p>
            <h2 id="verzameling-kop" className="t-1">Hele verzamelingen en nalatenschappen</h2>
            <p className="lead muted mt-7">Een complete collectie munten, antieke sieraden of de inhoud van een erfenis: wij nemen er de tijd voor en bespreken met u wat wat is.</p>
            <Kinds path="verzamelingen" />
            <Button href="/verzamelingen/" className="mt-7">Verzamelingen verkopen</Button>
          </div>
          <Collage images={["erfstukken", "zakhorloge", "munten", "kettingen"]} className="lg:col-span-7" />
        </div>
      </section>

      <section className="sec dark" data-ambient aria-labelledby="proces-kop">
        <div className="aura" aria-hidden />
        <div className="wrap relative grid gap-x-20 gap-y-12 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <div data-reveal><p className="eyebrow mb-6">Werkwijze</p><h2 id="proces-kop" className="t-1">U zit aan tafel en ziet alles gebeuren</h2></div>
            <ScaleArt className="mt-10 w-full max-w-[30rem] max-lg:mx-auto max-lg:max-w-[20rem]" />
          </div>
          <ol className="lg:col-span-7">
            {homeSteps.map((s, i) => (
              <li key={s.n} data-reveal>
                <span className="rule" style={ds(i * 1.3)} />
                <div className="group grid grid-cols-[3rem_1fr] gap-x-5 py-8 lg:grid-cols-[6rem_1fr] lg:py-12"><span className="gilded font-serif text-5xl leading-none lg:text-7xl" style={ds(i * -1.8)} aria-hidden>{i + 1}</span><div className="transition-transform duration-700 ease-(--ease) group-hover:translate-x-2"><h3 className="t-3">{s.n}</h3><p className="muted mt-3 max-w-xl">{s.d}</p></div></div>
              </li>
            ))}
            <li className="list-none"><Button href="/werkwijze/" variant="line">Lees de hele werkwijze</Button></li>
          </ol>
        </div>
      </section>

      <section className="sec coal" data-ambient aria-labelledby="smelt-kop">
        <div className="aura" aria-hidden />
        <div className="wrap relative grid items-center gap-x-10 gap-y-6 lg:grid-cols-12">
          <div className="lg:col-span-7"><GoldBar /></div>
          <div className="lg:col-span-5" data-reveal>
            <p className="eyebrow mb-6">Smelten en scheiden</p>
            <h2 id="smelt-kop" className="t-1">Oud goud krijgt een nieuw begin</h2>
            <p className="lead muted mt-7">Goud dat niet als sieraad verder kan, wordt gesmolten en gescheiden van de andere metalen. Wat overblijft is zuiver goud van 24 karaat, klaar om opnieuw gebruikt te worden.</p>
            <p className="mt-6"><Link href="/kennisbank/wat-gebeurt-er-met-verkocht-goud/" className="link inline-block py-2">Wat gebeurt er met verkocht goud?</Link></p>
          </div>
        </div>
      </section>

      <section className="sec light" data-ambient aria-labelledby="over-kop">
        <div className="wrap grid gap-x-20 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-5"><div className="layer lg:sticky lg:top-28"><div className="frame sheen aspect-[4/5] rounded-stage" data-mask><div className="drift absolute inset-0"><Pic name="winkel-emmen" sizes="(min-width: 64rem) 42vw, 100vw" pos="50% 60%" /></div></div></div></div>
          <div className="lg:col-span-7">
            <div data-reveal><p className="eyebrow mb-6">Over De Goudman</p><h2 id="over-kop" className="t-1">Een vertrouwd adres aan de Dalipassage</h2></div>
            <p className="lead mt-7" data-reveal>Vertrouwen, transparantie en klantvriendelijkheid staan bij ons centraal. We combineren de ervaring van een Duitse keten met de persoonlijke aandacht van een lokale winkel.</p>
            <ul className="mt-12 grid gap-x-12 sm:grid-cols-2">
              {reasons.map((r, i) => <li key={r.h} className="pb-8" data-reveal><span className="rule mb-5" style={ds(i * -1.6)} /><h3 className="t-3">{r.h}</h3><p className="muted mt-2">{r.p}</p></li>)}
            </ul>
            <Button href="/over-ons/" className="mt-3">Maak kennis met De Goudman</Button>
          </div>
        </div>
      </section>

      <Visit />
      <Faq items={homeFaqs} title="Wat mensen ons vooraf vragen" />
      <ContactSection />
      <ArticleLinks slugs={["hoeveel-is-mijn-goud-waard", "echt-zilver-herkennen", "sieraden-uit-erfenis", "wat-meenemen-goud-verkopen"]} title="Eerst zelf uitzoeken? Lees de Kennisbank" />
    </>
  );
}

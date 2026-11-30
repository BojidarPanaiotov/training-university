import { ArrowRight, CirclePlay as PlayCircle, Gauge, Target } from "lucide-react";
import { Corners, Ecg } from "../components/Hud";
import QuestionForm from "../components/QuestionForm";
import { courses, heroImage } from "../data/courses";
import ui from "../locales/bg/ui.json";
import { format } from "../locales/format";

const { landing: copy } = ui;
const disciplines = copy.disciplines;

const orbitChips = courses.map((c, i) => ({ label: c.category, angle: (360 / courses.length) * i - 90 }));

const protocolIcons = [PlayCircle, Target, Gauge];
const protocol = copy.protocol.map((step, i) => ({ ...step, icon: protocolIcons[i] }));

const reelPhotos = [
  "https://images.pexels.com/photos/19138965/pexels-photo-19138965.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/4803672/pexels-photo-4803672.jpeg?auto=compress&cs=tinysrgb&w=900",
  "https://images.pexels.com/photos/10086629/pexels-photo-10086629.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/8520080/pexels-photo-8520080.jpeg?auto=compress&cs=tinysrgb&w=1000",
  "https://images.pexels.com/photos/35021561/pexels-photo-35021561.jpeg?auto=compress&cs=tinysrgb&w=1200",
  "https://images.pexels.com/photos/35703187/pexels-photo-35703187.jpeg?auto=compress&cs=tinysrgb&w=900",
];
const reelWidths = ["w-64", "w-72", "w-[26rem]", "w-80", "w-[24rem]", "w-72"];
const reel = copy.reel.map((item, i) => ({ ...item, src: reelPhotos[i], width: reelWidths[i] }));

function scrollToContact(event: { preventDefault: () => void }) {
  event.preventDefault();
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", "#contact");
}

function SectionTag({ n, children }: { n: string; children: string }) {
  return (
    <p className="hud-label flex items-center gap-3 text-accent">
      <span className="text-zinc-500">// {n}</span>
      <span className="h-px w-10 bg-accent/60" />
      {children}
    </p>
  );
}

export default function Landing() {
  const [lead, ...rest] = courses;

  return (
    <>
      {/* HERO */}
      <section className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-12 px-5 pb-10 pt-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-8">
        <div className="relative z-10 min-w-0 @container">
          <h1 className="max-w-full font-display text-[clamp(2.6rem,12cqi,6.5rem)] font-black uppercase leading-[0.88] tracking-[-0.04em]">
            <span className="block animate-rise [animation-delay:100ms]">{copy.headline[0]}</span>
            <span className="outline-text block animate-rise [animation-delay:200ms]">{copy.headline[1]}</span>
            <span className="gradient-text block animate-rise [animation-delay:300ms]">{copy.headline[2]}</span>
          </h1>

          <p className="mt-8 max-w-lg animate-rise text-lg leading-relaxed text-zinc-400 [animation-delay:400ms]">
            {copy.intro}
          </p>

          <div className="mt-10 flex animate-rise flex-wrap gap-4 [animation-delay:500ms]">
            <a href="#contact" onClick={scrollToContact} className="btn-primary group">
              {copy.startTraining}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" onClick={scrollToContact} className="btn-ghost">
              <PlayCircle className="h-4 w-4" /> {copy.freeSession}
            </a>
          </div>
        </div>

        {/* HUD orb */}
        <div className="relative mx-auto w-full min-w-0 max-w-[36rem] animate-rise [animation-delay:250ms] @container lg:max-w-none">
          <div className="relative aspect-square w-full">
          <div className="absolute inset-[12%] rounded-full bg-accent/20 blur-[90px]" />
          <div className="absolute inset-0 animate-spin-slower rounded-full border border-dashed border-white/15" />
          <div className="absolute inset-[6%] animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,#d4ff00_70deg,transparent_140deg,transparent_200deg,#00f0ff_260deg,transparent_320deg)] [mask:radial-gradient(farthest-side,transparent_calc(100%-3px),#000_calc(100%-2px))]" />
          <svg viewBox="0 0 200 200" className="absolute inset-[10%] animate-spin-slower" aria-hidden>
            {Array.from({ length: 72 }, (_, i) => (
              <line
                key={i}
                x1="100"
                y1="2"
                x2="100"
                y2={i % 6 === 0 ? 9 : 5}
                stroke={i % 6 === 0 ? "#d4ff00" : "rgba(255,255,255,0.25)"}
                strokeWidth={i % 6 === 0 ? 1 : 0.5}
                transform={`rotate(${i * 5} 100 100)`}
              />
            ))}
          </svg>

          <div className="absolute inset-[17%] overflow-hidden rounded-full border border-white/15 bg-ink-800">
            <img
              src={heroImage}
              alt={copy.heroAlt}
              className="h-full w-full scale-110 object-cover grayscale contrast-125"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-accent/40 via-transparent to-plasma/40 mix-blend-color" />
            <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_45%,rgba(3,4,5,0.85)_100%)]" />
            <div className="absolute inset-x-0 h-px animate-scan bg-accent shadow-[0_0_18px_4px_rgba(212,255,0,0.6)]" />
          </div>

          <div className="absolute inset-0 animate-orbit">
            {orbitChips.map(({ label, angle }) => {
              const rad = (angle * Math.PI) / 180;
              return (
                <div
                  key={label}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${50 + 44 * Math.cos(rad)}%`, top: `${50 + 44 * Math.sin(rad)}%` }}
                >
                  <span className="block animate-orbit-reverse whitespace-nowrap border border-white/15 bg-ink-950/80 px-[0.7em] py-[0.35em] font-mono text-[clamp(0.55rem,2.8cqw,0.75rem)] font-bold uppercase tracking-wide text-white backdrop-blur">
                    {label}
                  </span>
                </div>
              );
            })}
          </div>

          </div>
        </div>
      </section>

      <Ecg className="h-16 w-full sm:h-24" />

      <section className="mx-auto max-w-3xl px-5 pb-8">
        <QuestionForm />
      </section>

      {/* MARQUEE */}
      <section aria-label={copy.disciplinesLabel} className="relative my-16 h-40 sm:h-48">
        <div className="absolute inset-x-[-5%] top-6 rotate-[2deg] overflow-hidden border-y border-white/10 py-3">
          <div className="flex w-max animate-marquee [animation-direction:reverse]">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0" aria-hidden={k === 1}>
                {disciplines.map((d) => (
                  <span key={d} className="outline-text px-6 font-display text-4xl font-black uppercase sm:text-6xl">
                    {d} <span className="text-plasma [-webkit-text-stroke:0]">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="absolute inset-x-[-5%] top-14 -rotate-[2deg] overflow-hidden bg-accent py-3 shadow-[0_0_60px_-10px_#d4ff00] sm:top-16">
          <div className="flex w-max animate-marquee">
            {[0, 1].map((k) => (
              <div key={k} className="flex shrink-0" aria-hidden={k === 1}>
                {disciplines.map((d) => (
                  <span key={d} className="px-6 font-display text-4xl font-black uppercase text-ink-950 sm:text-6xl">
                    {d} ✦
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-label={copy.reelLabel} className="group/reel relative overflow-hidden py-2">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink-950 to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink-950 to-transparent sm:w-28" />
        <div className="flex w-max animate-reel group-hover/reel:[animation-play-state:paused]">
          {[0, 1].map((copyIndex) => (
            <ul key={copyIndex} className="flex shrink-0 gap-3 pr-3" aria-hidden={copyIndex === 1}>
              {reel.map((shot) => (
                <li key={shot.label} className={`relative h-72 shrink-0 overflow-hidden sm:h-96 ${shot.width}`}>
                  <img src={shot.src} alt={shot.alt} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-transparent" />
                  <p className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                    <span className="font-display text-lg font-black uppercase leading-none tracking-tight text-white sm:text-xl">
                      {shot.label}
                    </span>
                    <span className="h-2 w-2 shrink-0 bg-accent" />
                  </p>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* PROGRAMS BENTO */}
      <section id="programs" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionTag n="01">{copy.programsTag}</SectionTag>
            <h2 className="mt-4 text-4xl font-black uppercase leading-none sm:text-6xl">
              {copy.programsTitleLead} <span className="gradient-text">{copy.programsTitleAccent}</span>
            </h2>
          </div>
          <p className="max-w-sm text-zinc-400">{copy.programsText}</p>
        </div>

        <div className="mt-12 grid auto-rows-[18rem] gap-4 md:grid-cols-2 lg:auto-rows-[20rem] lg:grid-cols-3">
          {[lead, ...rest].map((c, i) => (
            <article
              key={c.slug}
              className={`group relative overflow-hidden border border-white/10 bg-ink-800 ${
                i === 0 ? "md:row-span-2" : ""
              }`}
            >
              <img
                src={c.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-70 grayscale transition duration-700 group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
              <div
                className={`absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r ${c.gradient} transition-transform duration-500 group-hover:scale-x-100`}
              />
              <Corners className="border-white/0 transition-colors group-hover:border-accent" />

              <div className="relative flex h-full flex-col justify-end p-5 sm:p-6">
                <span className="hud-label absolute left-5 top-5 border border-white/15 bg-ink-950/60 px-2 py-1 !text-white backdrop-blur sm:left-6 sm:top-6">
                  {c.code}
                </span>
                <div>
                  <p className="hud-label !text-accent">
                    {c.level} · {format(ui.card.hours, { hours: c.hours })}
                  </p>
                  <h3
                    className={`mt-2 font-black uppercase leading-[0.95] ${i === 0 ? "text-4xl sm:text-6xl" : "text-2xl sm:text-3xl"}`}
                  >
                    {c.category}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-300">{c.title}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROTOCOL */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionTag n="02">{copy.protocolTag}</SectionTag>
        <h2 className="mt-4 text-4xl font-black uppercase leading-none sm:text-6xl">
          {copy.protocolTitleLead} <span className="outline-text">{copy.protocolTitleAccent}</span>
        </h2>
        <ol className="mt-12 grid gap-4 lg:grid-cols-3">
          {protocol.map(({ n, icon: Icon, title, text }) => (
            <li
              key={n}
              className="group relative border border-white/10 bg-white/[0.02] p-5 transition hover:border-accent/50 hover:bg-accent/[0.04]"
            >
              <span className="outline-text font-display text-5xl font-black transition group-hover:[-webkit-text-stroke-color:#d4ff00]">
                {n}
              </span>
              <h3 className="mt-4 flex items-center gap-2 text-lg font-bold uppercase">
                <Icon className="h-5 w-5 text-accent" /> {title}
              </h3>
              <p className="mt-1 text-sm text-zinc-400">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-8">
        <div className="chamfer relative overflow-hidden bg-accent px-8 py-20 text-center sm:py-28">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(3,4,5,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(3,4,5,0.08)_1px,transparent_1px)] bg-[size:40px_40px]" />
          <p className="hud-label relative !text-ink-950/70">{copy.ctaKicker}</p>
          <h2 className="relative mx-auto mt-4 max-w-4xl text-5xl font-black uppercase leading-[0.9] !text-ink-950 sm:text-7xl">
            {copy.ctaTitle}
          </h2>
          <a
            href="#contact"
            onClick={scrollToContact}
            className="chamfer relative mt-10 inline-flex items-center gap-2 bg-ink-950 px-8 py-4 font-mono text-sm font-bold uppercase tracking-widest text-accent transition hover:bg-ink-800"
          >
            {copy.ctaButton} <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </>
  );
}

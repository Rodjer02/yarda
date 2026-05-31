import { config } from "@/lib/data";

/* декоративная веточка (углы) */
function Sprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden>
      <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M10 110 C 40 80, 55 55, 60 18" />
        <path d="M60 18 c -2 8 -10 12 -18 11 c 3 -8 10 -12 18 -11Z" />
        <path d="M52 40 c -3 7 -11 9 -18 7 c 4 -7 11 -9 18 -7Z" />
        <path d="M45 62 c -4 6 -12 7 -19 4 c 5 -6 12 -7 19 -4Z" />
        <path d="M60 18 c 2 8 10 12 18 11 c -3 -8 -10 -12 -18 -11Z" />
        <path d="M52 40 c 3 7 11 9 18 7 c -4 -7 -11 -9 -18 -7Z" />
        <path d="M45 62 c 4 6 12 7 19 4 c -5 -6 -12 -7 -19 -4Z" />
      </g>
    </svg>
  );
}

const SPARKS = [
  { left: "16%", top: "22%", delay: "0s" },
  { left: "30%", top: "14%", delay: "2.4s" },
  { left: "70%", top: "18%", delay: "1.2s" },
  { left: "84%", top: "26%", delay: "3.6s" },
];

const heroBg = {
  backgroundImage:
    "linear-gradient(to bottom, #f6f0e4 0%, rgba(246,240,228,0.7) 26%, rgba(246,240,228,0.25) 50%, rgba(246,240,228,0.1) 70%, transparent 88%), url('/hero-terrace.jpg?v=8')",
  backgroundSize: "cover, cover",
  backgroundPosition: "center, top center",
  backgroundRepeat: "no-repeat, no-repeat",
};

export default function Hero() {
  return (
    <header className="relative overflow-hidden bg-cream" style={heroBg}>
      {/* паспарту-рамка */}
      <span className="pointer-events-none absolute inset-3 z-10 rounded-2xl border border-gold/30 sm:inset-5" />

      {/* растительный декор по верхним углам */}
      <Sprig className="sway pointer-events-none absolute left-2 top-2 h-28 w-28 text-gold/45 sm:left-7 sm:top-7 sm:h-44 sm:w-44" />
      <Sprig className="sway pointer-events-none absolute right-2 top-2 h-28 w-28 -scale-x-100 text-gold/45 sm:right-7 sm:top-7 sm:h-44 sm:w-44" />

      {SPARKS.map((s, i) => (
        <span
          key={i}
          className="spark"
          style={{ left: s.left, top: s.top, animationDelay: s.delay }}
        />
      ))}

      <div className="relative z-[5] mx-auto flex min-h-[94vh] max-w-3xl flex-col items-center px-6 pb-24 pt-[14vh] text-center">
        {/* EST · Y · 2023 */}
        <div className="hero-rise flex items-center justify-center gap-3 [animation-delay:0ms]">
          <span className="h-px w-8 bg-gold-soft" />
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            est.
          </span>
          <span className="font-serif text-4xl leading-none text-olive">Y</span>
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            2023
          </span>
          <span className="h-px w-8 bg-gold-soft" />
        </div>

        <p className="hero-rise mt-3 font-sans text-sm font-medium uppercase tracking-[0.42em] text-ink [animation-delay:120ms]">
          Кафе-бар
        </p>

        <h1 className="hero-rise gold-shimmer mt-3 font-serif text-7xl font-bold leading-none tracking-wide sm:text-8xl [animation-delay:240ms]">
          YARD&apos;A
        </h1>

        <p className="hero-rise -mt-1 font-serif text-4xl italic text-gold sm:text-5xl [animation-delay:360ms]">
          Меню
        </p>

        <p className="hero-rise mt-5 font-sans text-sm uppercase tracking-[0.32em] text-muted [animation-delay:480ms]">
          {config.slogan}
        </p>

        <a
          href={config.contacts.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hero-rise mt-7 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-card/70 px-5 py-2.5 font-sans text-sm font-medium text-olive shadow-sm backdrop-blur transition-all hover:border-gold hover:bg-card hover:shadow-md [animation-delay:600ms]"
        >
          <span aria-hidden>📍</span>
          {config.contacts.address}
          <span className="text-gold">· 2ГИС</span>
        </a>

        <a
          href="#menu-start"
          className="hero-rise group mt-auto flex flex-col items-center gap-2 text-olive transition-colors hover:text-gold [animation-delay:760ms]"
        >
          <span className="rounded-full bg-cream/70 px-4 py-1 text-[11px] uppercase tracking-[0.28em] backdrop-blur">
            Смотреть меню
          </span>
          <span className="scroll-line h-9 w-px bg-gradient-to-b from-gold to-transparent" />
        </a>
      </div>
    </header>
  );
}

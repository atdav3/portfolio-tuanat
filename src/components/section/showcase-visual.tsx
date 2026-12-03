"use client";

import BlurFade from "@/components/magicui/blur-fade";
import { useLanguage } from "@/i18n/language-provider";

const BLUR_FADE_DELAY = 0.04;

const STARS: { cx: number; cy: number; r: number; delay: string }[] = [
  { cx: 70, cy: 46, r: 1.7, delay: "0s" },
  { cx: 180, cy: 96, r: 1.2, delay: "0.7s" },
  { cx: 300, cy: 38, r: 1.4, delay: "1.3s" },
  { cx: 420, cy: 84, r: 1.1, delay: "0.4s" },
  { cx: 540, cy: 30, r: 1.6, delay: "1.8s" },
  { cx: 655, cy: 70, r: 1.2, delay: "0.9s" },
  { cx: 760, cy: 36, r: 1.3, delay: "2.2s" },
  { cx: 990, cy: 52, r: 1.5, delay: "0.5s" },
  { cx: 1085, cy: 104, r: 1.1, delay: "1.6s" },
  { cx: 1150, cy: 40, r: 1.7, delay: "2.6s" },
  { cx: 240, cy: 150, r: 1, delay: "2.9s" },
  { cx: 1020, cy: 168, r: 1, delay: "1.1s" },
];

/**
 * Elegant animated scene drawn entirely with inline SVG + CSS:
 * a stylised Hanoi skyline over calm water at dusk. No external assets.
 * Sits between the projects and contact sections on the home page.
 */
export default function ShowcaseVisual() {
  const { t } = useLanguage();
  return (
    <section id="showcase" aria-label="Showcase">
      <BlurFade delay={BLUR_FADE_DELAY * 14}>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-lg ring-1 ring-black/5 dark:ring-white/10">
          <svg
            viewBox="0 0 1200 480"
            preserveAspectRatio="xMidYMid slice"
            className="block h-60 w-full sm:h-72 md:h-96"
            role="img"
            aria-label={t.showcase.aria}
          >
            <defs>
              <linearGradient id="sc-sky-light" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c9d8ee" />
                <stop offset="55%" stopColor="#ecdfc6" />
                <stop offset="100%" stopColor="#f6ead0" />
              </linearGradient>
              <linearGradient id="sc-sky-dark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0a1128" />
                <stop offset="55%" stopColor="#1b2a52" />
                <stop offset="100%" stopColor="#33497a" />
              </linearGradient>
              <linearGradient id="sc-water-light" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a9bfd9" />
                <stop offset="100%" stopColor="#7e9bbd" />
              </linearGradient>
              <linearGradient id="sc-water-dark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#122344" />
                <stop offset="100%" stopColor="#060b18" />
              </linearGradient>
              <radialGradient id="sc-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffe9b8" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#f5d78e" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#f5d78e" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Sky */}
            <rect width="1200" height="480" fill="url(#sc-sky-light)" className="dark:hidden" />
            <rect width="1200" height="480" fill="url(#sc-sky-dark)" className="hidden dark:block" />

            {/* Stars (dark mode only) */}
            <g className="hidden dark:block" fill="#ffeec2">
              {STARS.map((s, i) => (
                <circle
                  key={i}
                  cx={s.cx}
                  cy={s.cy}
                  r={s.r}
                  className="showcase-twinkle"
                  style={{ animationDelay: s.delay }}
                />
              ))}
            </g>

            {/* Slow-drifting moon glow */}
            <g className="animate-showcase-glow">
              <circle cx="886" cy="118" r="118" fill="url(#sc-glow)" />
              <circle cx="886" cy="118" r="33" fill="#f7e3ac" />
              <circle cx="874" cy="108" r="6" fill="#ecd28f" opacity="0.7" />
              <circle cx="898" cy="130" r="4" fill="#ecd28f" opacity="0.6" />
            </g>

            {/* Distant skyline (softer, behind) */}
            <g className="fill-[#7d94b5] opacity-60 dark:fill-[#101d38] dark:opacity-100">
              <rect x="30" y="262" width="52" height="78" />
              <rect x="210" y="238" width="44" height="102" />
              <rect x="330" y="270" width="60" height="70" />
              <rect x="690" y="246" width="48" height="94" />
              <rect x="820" y="266" width="56" height="74" />
              <rect x="1064" y="252" width="50" height="88" />
            </g>

            {/* Main skyline silhouette */}
            <g className="fill-[#46608a] dark:fill-[#060b18]">
              <rect x="-10" y="252" width="76" height="88" />
              <rect x="118" y="176" width="54" height="164" />
              <rect x="141" y="138" width="6" height="38" />
              <rect x="196" y="282" width="86" height="58" />
              <rect x="392" y="258" width="64" height="82" />
              <rect x="470" y="292" width="42" height="48" />
              {/* Tiered pagoda roof landmark */}
              <path d="M540 340 L540 306 L636 306 L636 340 Z" />
              <path d="M524 308 L652 308 L622 288 L554 288 Z" />
              <path d="M540 288 L540 272 L636 272 L636 288 Z" />
              <path d="M528 274 L648 274 L622 256 L554 256 Z" />
              <path d="M552 256 L552 244 L624 244 L624 256 Z" />
              <path d="M542 246 L634 246 L612 232 L564 232 Z" />
              <rect x="584" y="212" width="7" height="22" />
              <circle cx="587.5" cy="206" r="5" />
              <rect x="742" y="286" width="70" height="54" />
              <rect x="946" y="156" width="58" height="184" />
              <rect x="970" y="118" width="6" height="38" />
              <rect x="1030" y="238" width="46" height="102" />
              <rect x="1110" y="276" width="100" height="64" />
            </g>

            {/* Lit windows (dark mode only) */}
            <g className="hidden dark:block" fill="#ffd98a" opacity="0.85">
              <rect x="132" y="200" width="7" height="9" />
              <rect x="150" y="232" width="7" height="9" />
              <rect x="132" y="272" width="7" height="9" />
              <rect x="410" y="282" width="7" height="9" />
              <rect x="428" y="306" width="7" height="9" />
              <rect x="962" y="190" width="7" height="9" />
              <rect x="982" y="226" width="7" height="9" />
              <rect x="962" y="272" width="7" height="9" />
              <rect x="1044" y="262" width="7" height="9" />
              <rect x="48" y="282" width="7" height="9" />
            </g>

            {/* Water */}
            <rect y="340" width="1200" height="140" fill="url(#sc-water-light)" className="dark:hidden" />
            <rect y="340" width="1200" height="140" fill="url(#sc-water-dark)" className="hidden dark:block" />

            {/* Small tower on an island in the water */}
            <g className="fill-[#46608a] dark:fill-[#060b18]">
              <ellipse cx="700" cy="392" rx="46" ry="7" />
              <rect x="691" y="362" width="18" height="28" />
              <path d="M684 364 L716 364 L700 350 Z" />
              <rect x="697" y="340" width="6" height="11" />
            </g>

            {/* Moon reflection shimmer */}
            <ellipse
              cx="886"
              cy="384"
              rx="96"
              ry="9"
              fill="#f5d78e"
              opacity="0.28"
              className="showcase-twinkle"
              style={{ animationDelay: "1.4s" }}
            />
            <ellipse cx="886" cy="412" rx="58" ry="6" fill="#f5d78e" opacity="0.18" />

            {/* Gentle moving wave lines */}
            <g fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round">
              <path
                className="animate-showcase-wave"
                opacity="0.22"
                d="M-120 372 Q -90 364 -60 372 T 0 372 T 60 372 T 120 372 T 180 372 T 240 372 T 300 372 T 360 372 T 420 372 T 480 372 T 540 372 T 600 372 T 660 372 T 720 372 T 780 372 T 840 372 T 900 372 T 960 372 T 1020 372 T 1080 372 T 1140 372 T 1200 372 T 1260 372 T 1320 372"
              />
              <path
                className="animate-showcase-wave-slow"
                opacity="0.14"
                d="M-120 408 Q -90 400 -60 408 T 0 408 T 60 408 T 120 408 T 180 408 T 240 408 T 300 408 T 360 408 T 420 408 T 480 408 T 540 408 T 600 408 T 660 408 T 720 408 T 780 408 T 840 408 T 900 408 T 960 408 T 1020 408 T 1080 408 T 1140 408 T 1200 408 T 1260 408 T 1320 408"
              />
              <path
                className="animate-showcase-wave"
                opacity="0.1"
                style={{ animationDelay: "1.8s" }}
                d="M-120 442 Q -90 435 -60 442 T 0 442 T 60 442 T 120 442 T 180 442 T 240 442 T 300 442 T 360 442 T 420 442 T 480 442 T 540 442 T 600 442 T 660 442 T 720 442 T 780 442 T 840 442 T 900 442 T 960 442 T 1020 442 T 1080 442 T 1140 442 T 1200 442 T 1260 442 T 1320 442"
              />
            </g>
          </svg>

          {/* Elegant caption */}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-col items-center px-6 pt-7 text-center md:pt-11">
            <p className="font-serif text-[25px] leading-snug tracking-wide text-[#22345a] dark:text-[#f5efe0] sm:text-3xl md:text-4xl">
              {t.showcase.title}
            </p>
            <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.35em] text-[#54678c] dark:text-[#cfc4a5] md:text-xs">
              {t.showcase.subtitle}
            </p>
          </div>
        </div>
      </BlurFade>
    </section>
  );
}

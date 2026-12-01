'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { useSmoothScroll } from '@/components/motion/SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Spread {
  id: number;
  page: string;
  chapter: string;
  title: string;
  metric: string;
  copy: string;
  imageSrc?: string;
  imageAlt?: string;
}

const SPREADS: Spread[] = [
  {
    id: 0,
    page: '01',
    chapter: 'Heritage & Craft',
    title: 'Where Western Ghats estates meet terracotta-lined drums.',
    metric: 'Est. Bengaluru · Small-Batch Roastery',
    copy: 'Kaapi & Kiln began with a simple frustration: traditional South Indian filter coffee was buried under mass-produced chicory blends, while third-wave roasters rarely respected the brass-filter ritual. Scroll or swipe sideways to turn the pages.',
    imageSrc: '/images/story/redwood-cathedral.png',
    imageAlt: 'Sunlit forest canopy representing Western Ghats shade-grown heritage',
  },
  {
    id: 1,
    page: '02',
    chapter: 'Origin · 1,450m',
    title: 'Shade-Grown Western Ghats Estates',
    metric: 'Chikmagalur · Shevaroy · Nilgiris',
    copy: 'We source 100% specialty-grade Arabica and washed Robusta directly from misty, biodiversity-rich estates shaded by silver oak, pepper vines, and cardamom.',
    imageSrc: '/images/story/lush-mountains.png',
    imageAlt: 'Lush mountain slopes of high-altitude coffee estates',
  },
  {
    id: 2,
    page: '03',
    chapter: 'The Kiln · 205°C',
    title: 'Terracotta-Lined Drum Roasting',
    metric: '12 kg Micro-Lots · Slow Caramelization',
    copy: 'Our clay-lined roasting drums radiate gentle, even infrared heat—caramelizing natural bean sugars into dark chocolate and jaggery notes without scorching delicate aromatics.',
    imageSrc: '/images/story/dynamic-beans.png',
    imageAlt: 'Dynamic close-up of freshly roasted coffee beans',
  },
  {
    id: 3,
    page: '04',
    chapter: 'Freshness · < 2 Hours',
    title: 'Ground to Order & 24-Hour Dispatch',
    metric: 'Calibrated Steel Burrs · One-Way Valve',
    copy: 'Every lot rests briefly for peak degassing, is ground within 2 hours of courier handoff to match your exact brewer, and sealed in nitrogen-flushed pouches.',
    imageSrc: '/images/story/hand-picking-beans.png',
    imageAlt: 'Hand-sorting specialty coffee beans',
  },
  {
    id: 4,
    page: '05',
    chapter: 'The Ritual',
    title: 'The Brass Davara-Tumbler Pour',
    metric: '92°C Bloom · Pure Syrupy Decoction',
    copy: 'Hot water unlocks syrupy cocoa, roasted hazelnut, and bright citrus notes—ready for traditional frothy brass-filter kaapi or a clean morning pour-over.',
    imageSrc: '/images/story/barista-pouring.png',
    imageAlt: 'Barista pouring freshly brewed South Indian filter coffee',
  },
];

function BookletFigure({ index }: { index: number }) {
  if (index === 0) {
    // Compass & Topographic Contour Figure
    return (
      <svg
        viewBox="0 0 220 180"
        className="h-24 w-full text-espresso lg:h-40"
        role="img"
        aria-label="Animated topographic contour map and compass figure"
      >
        <motion.path
          d="M 20 135 Q 70 85 115 110 T 200 75"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.3"
          strokeWidth="1.4"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1.2 }}
        />
        <motion.path
          d="M 15 155 Q 80 105 130 130 T 205 95"
          fill="none"
          stroke="#C85A32"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1.3, delay: 0.15 }}
        />
        <circle
          cx="110"
          cy="76"
          r="38"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <motion.g
          animate={{ rotate: [-12, 16, -12] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '110px 76px' }}
        >
          <polygon points="110,44 116,76 110,84 104,76" fill="#C85A32" />
          <polygon points="110,108 116,76 110,68 104,76" fill="currentColor" fillOpacity="0.4" />
        </motion.g>
        <circle cx="110" cy="76" r="4" fill="#FAF6F0" stroke="#C85A32" strokeWidth="2" />
      </svg>
    );
  }

  if (index === 1) {
    // Botanical Coffee Cherry Branch Figure
    return (
      <svg
        viewBox="0 0 220 180"
        className="h-24 w-full text-espresso lg:h-40"
        role="img"
        aria-label="Animated coffee cherry branch figure"
      >
        <motion.path
          d="M 28 148 Q 95 110 188 52"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          transition={{ duration: 1.1 }}
        />
        <motion.path
          d="M 85 115 Q 68 74 108 62 Q 116 96 85 115 Z"
          fill="#5C7457"
          fillOpacity="0.35"
          stroke="#5C7457"
          strokeWidth="1.6"
          animate={{ rotate: [-3, 4, -3] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '85px 115px' }}
        />
        <motion.path
          d="M 142 82 Q 168 44 198 62 Q 178 96 142 82 Z"
          fill="#5C7457"
          fillOpacity="0.35"
          stroke="#5C7457"
          strokeWidth="1.6"
          animate={{ rotate: [3, -4, 3] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '142px 82px' }}
        />
        {[
          { cx: 105, cy: 112, d: 0 },
          { cx: 124, cy: 104, d: 0.3 },
          { cx: 158, cy: 86, d: 0.6 },
        ].map((cherry) => (
          <motion.circle
            key={cherry.cx}
            cx={cherry.cx}
            cy={cherry.cy}
            r="9"
            fill="#C85A32"
            stroke="currentColor"
            strokeWidth="1.5"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: cherry.d }}
          />
        ))}
      </svg>
    );
  }

  if (index === 2) {
    // Rotating Terracotta Kiln Drum Figure
    return (
      <svg
        viewBox="0 0 220 180"
        className="h-24 w-full text-espresso lg:h-40"
        role="img"
        aria-label="Animated terracotta roasting drum figure"
      >
        <circle
          cx="110"
          cy="86"
          r="52"
          fill="#C85A32"
          fillOpacity="0.1"
          stroke="#C85A32"
          strokeWidth="2.5"
        />
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '110px 86px' }}
        >
          <circle
            cx="110"
            cy="86"
            r="38"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeDasharray="8 6"
          />
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="110"
              cy="56"
              rx="6"
              ry="4"
              fill="#4A2C1D"
              stroke="#C85A32"
              strokeWidth="1"
              transform={`rotate(${deg} 110 86)`}
            />
          ))}
        </motion.g>
        {/* Heat embers below drum */}
        {[86, 110, 134].map((x, idx) => (
          <motion.path
            key={x}
            d={`M ${x} 162 Q ${x - 5} 150 ${x} 142 Q ${x + 5} 150 ${x} 162 Z`}
            fill="#C85A32"
            animate={{ y: [0, -5, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: idx * 0.3 }}
          />
        ))}
      </svg>
    );
  }

  if (index === 3) {
    // Burr Grinder & Valve Pouch Figure
    return (
      <svg
        viewBox="0 0 220 180"
        className="h-24 w-full text-espresso lg:h-40"
        role="img"
        aria-label="Animated burr grinder and valve pouch figure"
      >
        {/* Spinning burrs */}
        <motion.circle
          cx="82"
          cy="68"
          r="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeDasharray="6 4"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '82px 68px' }}
        />
        <motion.circle
          cx="126"
          cy="68"
          r="20"
          fill="none"
          stroke="#C85A32"
          strokeWidth="3.5"
          strokeDasharray="6 4"
          animate={{ rotate: -360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '126px 68px' }}
        />
        {/* Falling grounds */}
        {[96, 104, 112].map((x, idx) => (
          <motion.circle
            key={x}
            cx={x}
            cy="98"
            r="2.2"
            fill="#C85A32"
            animate={{ y: [0, 38], opacity: [1, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: idx * 0.28 }}
          />
        ))}
        {/* Kraft pouch below */}
        <rect
          x="84"
          y="122"
          width="42"
          height="42"
          rx="6"
          fill="#C85A32"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="105" cy="140" r="4" fill="#5C7457" />
      </svg>
    );
  }

  // Brass Davara-Tumbler Figure
  return (
    <svg
      viewBox="0 0 220 180"
      className="h-24 w-full text-espresso lg:h-40"
      role="img"
      aria-label="Animated South Indian brass davara-tumbler figure"
    >
      {/* Rising steam */}
      {[96, 110, 124].map((x, idx) => (
        <motion.path
          key={x}
          d={`M ${x} 66 Q ${x - 6} 50 ${x + 2} 36`}
          fill="none"
          stroke="#C85A32"
          strokeWidth="2"
          strokeLinecap="round"
          animate={{ y: [4, -10], opacity: [0, 0.85, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: idx * 0.35 }}
        />
      ))}
      {/* Tumbler */}
      <path
        d="M 84 74 L 136 74 L 128 134 L 92 134 Z"
        fill="#C85A32"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Brass Davara saucer */}
      <path
        d="M 68 122 L 152 122 L 144 146 C 142 152 130 156 110 156 C 90 156 78 152 76 146 Z"
        fill="#C85A32"
        fillOpacity="0.35"
        stroke="#C85A32"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function StoryBooklet() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activePage, setActivePage] = useState(0);
  const stRef = useRef<ScrollTrigger | null>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      if (!wrapper || !track) return;

      const panels = gsap.utils.toArray<HTMLElement>('.booklet-spread');
      if (panels.length <= 1) return;

      const tween = gsap.to(track, {
        xPercent: -100 * ((panels.length - 1) / panels.length),
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top 64px',
          pin: true,
          scrub: true,
          anticipatePin: 1,
          end: () => `+=${window.innerHeight * (panels.length - 1) * 0.9}`,
          onUpdate: (self) => {
            stRef.current = self;
            const idx = Math.min(
              panels.length - 1,
              Math.max(0, Math.round(self.progress * (panels.length - 1)))
            );
            setActivePage(idx);
          },
        },
      });

      stRef.current = tween.scrollTrigger ?? null;
    },
    { scope: wrapperRef }
  );

  const jumpToPage = (index: number) => {
    const clamped = Math.max(0, Math.min(SPREADS.length - 1, index));
    const st = stRef.current;
    if (!st) return;
    const targetY =
      st.start + (st.end - st.start) * (clamped / (SPREADS.length - 1));
    scrollTo(targetY, { offset: 0, duration: 0.9 });
  };

  return (
    <div ref={wrapperRef} className="relative overflow-hidden bg-canvas text-espresso">
      {/* Booklet Top Header Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 pt-3 pb-1.5 lg:px-8 lg:pt-6 lg:pb-2">
        <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>The Roastery Booklet</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => jumpToPage(activePage - 1)}
            disabled={activePage === 0}
            aria-label="Previous booklet page"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-espresso transition-colors hover:border-terracotta disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="font-mono text-xs text-umber min-w-[54px] text-center">
            {SPREADS[activePage].page} / 0{SPREADS.length}
          </span>
          <button
            type="button"
            onClick={() => jumpToPage(activePage + 1)}
            disabled={activePage === SPREADS.length - 1}
            aria-label="Next booklet page"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-espresso transition-colors hover:border-terracotta disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Booklet Track (500% width for 5 spreads) */}
      <div
        ref={trackRef}
        className="flex will-change-transform"
        style={{ width: `${SPREADS.length * 100}%` }}
      >
        {SPREADS.map((spread) => (
          <article
            key={spread.id}
            className="booklet-spread flex w-full shrink-0 items-stretch px-3 py-2 lg:min-h-[76vh] lg:items-center lg:px-8 lg:py-4"
            style={{ width: `${100 / SPREADS.length}%` }}
          >
            <div className="relative mx-auto flex h-[540px] sm:h-[580px] lg:h-[500px] w-full max-w-6xl flex-col justify-between overflow-hidden rounded-2xl lg:rounded-3xl border border-border bg-card shadow-xl lg:grid lg:grid-cols-12">
              {/* Booklet Center Spine Shadow on Desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-8 -translate-x-1/2 bg-gradient-to-r from-transparent via-espresso/8 to-transparent lg:block"
              />

              {/* Left Page: Editorial Copy */}
              <div className="flex flex-1 flex-col justify-between p-4 sm:p-6 lg:p-10 lg:col-span-6 lg:border-r lg:border-border/70">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] lg:text-xs uppercase tracking-[0.2em] text-terracotta">
                      {spread.chapter}
                    </span>
                    <span className="font-mono text-[11px] lg:text-xs text-umber">
                      Page {spread.page}
                    </span>
                  </div>

                  <h2 className="mt-2 lg:mt-4 font-serif text-xl sm:text-3xl lg:text-5xl font-bold leading-snug lg:leading-tight text-espresso">
                    {spread.title}
                  </h2>

                  <p className="mt-2 lg:mt-4 text-xs sm:text-sm lg:text-base leading-relaxed text-umber line-clamp-4 lg:line-clamp-none">
                    {spread.copy}
                  </p>
                </div>

                <div className="mt-3 lg:mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5 lg:pt-5">
                  <span className="font-mono text-[11px] lg:text-xs text-umber">
                    {spread.metric}
                  </span>

                  {spread.id === SPREADS.length - 1 ? (
                    <Link
                      href="/#shop"
                      className="inline-flex items-center gap-2 rounded-xl bg-terracotta px-4 py-2 lg:px-5 lg:py-2.5 text-xs lg:text-sm font-semibold text-white transition-colors hover:bg-[#b34e28]"
                    >
                      <span>Explore Our Roasts</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => jumpToPage(spread.id + 1)}
                      className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] lg:text-xs font-semibold text-terracotta hover:underline"
                    >
                      <span>Turn to Page 0{spread.id + 2}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Right Page: Stacked Animated SVG Figure + Full-Width Photo Below */}
              <div className="flex flex-col justify-between gap-2.5 lg:gap-4 bg-canvas/55 p-3 sm:p-5 lg:p-8 lg:col-span-6">
                <div className="rounded-xl lg:rounded-2xl border border-border bg-card/90 p-2 lg:p-4">
                  <BookletFigure index={spread.id} />
                </div>

                {spread.imageSrc && (
                  <div className="relative h-36 sm:h-44 lg:h-52 w-full overflow-hidden rounded-xl lg:rounded-2xl border border-border">
                    <img
                      src={spread.imageSrc}
                      alt={spread.imageAlt ?? spread.title}
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#1A110C]/40 via-transparent to-transparent"
                    />
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom Page Indicator Dots */}
      <div className="flex items-center justify-center gap-2 pb-20 pt-2">
        {SPREADS.map((spread) => {
          const isCurrent = spread.id === activePage;
          return (
            <button
              key={spread.id}
              type="button"
              onClick={() => jumpToPage(spread.id)}
              aria-label={`Go to booklet page ${spread.page}`}
              className={`h-2 cursor-pointer rounded-full transition-all ${
                isCurrent
                  ? 'w-8 bg-terracotta'
                  : 'w-2 bg-border hover:bg-umber'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

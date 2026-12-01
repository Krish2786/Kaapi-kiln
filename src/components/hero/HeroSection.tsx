'use client';

import {
  useRef,
  useState,
  type MouseEvent,
  type TouchEvent,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Flame, Mountain, Sparkles } from 'lucide-react';
import BatchStatusPill from './BatchStatusPill';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HEADLINE_WORDS = [
  'South',
  'Indian',
  'Filter',
  'Heritage,',
  'Roasted',
  'to',
  'Order',
];

const AROMA_MOTES = [
  { left: '14%', bottom: '18%', size: 4, delay: 0, duration: 7.5 },
  { left: '28%', bottom: '10%', size: 3, delay: 1.4, duration: 8.5 },
  { left: '42%', bottom: '22%', size: 5, delay: 0.7, duration: 9.2 },
  { left: '56%', bottom: '14%', size: 3, delay: 2.1, duration: 7.8 },
  { left: '68%', bottom: '26%', size: 4, delay: 0.3, duration: 8.8 },
  { left: '76%', bottom: '12%', size: 5, delay: 1.8, duration: 9.6 },
  { left: '84%', bottom: '28%', size: 3, delay: 2.7, duration: 8.1 },
  { left: '91%', bottom: '16%', size: 4, delay: 1.1, duration: 7.9 },
];

interface TapRipple {
  id: number;
  x: number;
  y: number;
}

export default function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const magnetRef = useRef<HTMLAnchorElement | null>(null);
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const bgAmbientRef = useRef<HTMLDivElement | null>(null);
  const badgesLayerRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const [activeBadgeNote, setActiveBadgeNote] = useState<'elevation' | 'drum' | null>(null);
  const [tapRipples, setTapRipples] = useState<TapRipple[]>([]);

  const magnetX = useRef<gsap.QuickToFunc | null>(null);
  const magnetY = useRef<gsap.QuickToFunc | null>(null);
  const bgMoveX = useRef<gsap.QuickToFunc | null>(null);
  const bgMoveY = useRef<gsap.QuickToFunc | null>(null);
  const badgeMoveX = useRef<gsap.QuickToFunc | null>(null);
  const badgeMoveY = useRef<gsap.QuickToFunc | null>(null);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (!reducedMotion) {
        gsap.fromTo(
          '.hero-accent-line',
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.8,
            ease: 'power3.out',
            delay: 0.1,
          }
        );

        gsap.fromTo(
          '.hero-word',
          {
            y: 32,
            opacity: 0,
            filter: 'blur(8px)',
            rotateX: 18,
          },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            rotateX: 0,
            duration: 0.85,
            stagger: 0.065,
            ease: 'power3.out',
            clearProps: 'opacity,filter,transform',
          }
        );

        gsap.fromTo(
          '.hero-fade-in',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            delay: 0.25,
            ease: 'power2.out',
            clearProps: 'opacity,transform',
          }
        );

        if (bgAmbientRef.current) {
          gsap.fromTo(
            bgAmbientRef.current,
            { scale: 1.03, rotation: -0.4 },
            {
              scale: 1.09,
              rotation: 0.5,
              duration: 14,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            }
          );
        }

        gsap.to('.hero-float-badge-1', {
          y: -5,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to('.hero-float-badge-2', {
          y: 5,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.6,
        });

        gsap.utils.toArray<HTMLElement>('.hero-mote').forEach((mote, i) => {
          const cfg = AROMA_MOTES[i % AROMA_MOTES.length];
          gsap.fromTo(
            mote,
            { y: 0, opacity: 0, scale: 0.6 },
            {
              y: -140 - (i % 3) * 35,
              x: (i % 2 === 0 ? 1 : -1) * 18,
              opacity: 0.65,
              scale: 1.15,
              duration: cfg.duration,
              delay: cfg.delay,
              repeat: -1,
              ease: 'sine.inOut',
              keyframes: [
                { opacity: 0, y: 0, scale: 0.6, duration: 0.1 },
                { opacity: 0.6, y: -55, scale: 1, duration: cfg.duration * 0.45 },
                { opacity: 0, y: -155, scale: 0.5, duration: cfg.duration * 0.55 },
              ],
            }
          );
        });

        gsap.fromTo(
          '.hero-scroll-line',
          { scaleY: 0.25, opacity: 0.35 },
          {
            scaleY: 1,
            opacity: 0.9,
            duration: 1.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          }
        );

        if (bgImgRef.current && heroRef.current) {
          gsap.fromTo(
            bgImgRef.current,
            { yPercent: -8 },
            {
              yPercent: 10,
              ease: 'none',
              scrollTrigger: {
                trigger: heroRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      }

      if (magnetRef.current) {
        magnetX.current = gsap.quickTo(magnetRef.current, 'x', {
          duration: 0.35,
          ease: 'power3.out',
        });
        magnetY.current = gsap.quickTo(magnetRef.current, 'y', {
          duration: 0.35,
          ease: 'power3.out',
        });
      }

      if (bgImgRef.current) {
        bgMoveX.current = gsap.quickTo(bgImgRef.current, 'x', {
          duration: 0.6,
          ease: 'power3.out',
        });
        bgMoveY.current = gsap.quickTo(bgImgRef.current, 'y', {
          duration: 0.6,
          ease: 'power3.out',
        });
      }

      if (badgesLayerRef.current) {
        badgeMoveX.current = gsap.quickTo(badgesLayerRef.current, 'x', {
          duration: 0.45,
          ease: 'power3.out',
        });
        badgeMoveY.current = gsap.quickTo(badgesLayerRef.current, 'y', {
          duration: 0.45,
          ease: 'power3.out',
        });
      }
    },
    { scope: heroRef }
  );

  const updatePointerEffect = (clientX: number, clientY: number) => {
    const hero = heroRef.current;
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    const relX = (clientX - rect.left) / rect.width - 0.5;
    const relY = (clientY - rect.top) / rect.height - 0.5;

    bgMoveX.current?.(-relX * 22);
    bgMoveY.current?.(-relY * 16);
    badgeMoveX.current?.(relX * 24);
    badgeMoveY.current?.(relY * 18);

    if (glareRef.current) {
      glareRef.current.style.opacity = '1';
      glareRef.current.style.background = `radial-gradient(circle 340px at ${(relX + 0.5) * 100}% ${(relY + 0.5) * 100}%, rgba(245, 185, 100, 0.28), rgba(200, 90, 50, 0.08) 45%, transparent 72%)`;
    }
  };

  const resetPointerEffect = () => {
    bgMoveX.current?.(0);
    bgMoveY.current?.(0);
    badgeMoveX.current?.(0);
    badgeMoveY.current?.(0);
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  const spawnTapRipple = (clientX: number, clientY: number) => {
    const hero = heroRef.current;
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    const id = Date.now() + Math.random();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    setTapRipples((prev) => [...prev.slice(-3), { id, x, y }]);
    window.setTimeout(() => {
      setTapRipples((prev) => prev.filter((r) => r.id !== id));
    }, 850);
  };

  const handleHeroPointerMove = (event: MouseEvent<HTMLElement>) => {
    updatePointerEffect(event.clientX, event.clientY);
  };

  const handleHeroTouchStart = (event: TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    updatePointerEffect(touch.clientX, touch.clientY);
    spawnTapRipple(touch.clientX, touch.clientY);
  };

  const handleHeroTouchMove = (event: TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    updatePointerEffect(touch.clientX, touch.clientY);
  };

  const handleMagnetMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const el = magnetRef.current;
    if (!el || !magnetX.current || !magnetY.current) return;
    const rect = el.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    magnetX.current(dx * 0.25);
    magnetY.current(dy * 0.25);
  };

  const handleMagnetLeave = () => {
    magnetX.current?.(0);
    magnetY.current?.(0);
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      onMouseMove={handleHeroPointerMove}
      onMouseLeave={resetPointerEffect}
      onTouchStart={handleHeroTouchStart}
      onTouchMove={handleHeroTouchMove}
      onTouchEnd={resetPointerEffect}
      className="relative overflow-hidden border-b border-border bg-canvas min-h-[82vh] flex items-center"
    >
      {/* Full-bleed roasted coffee beans backdrop interlaced behind & around typography */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          ref={bgAmbientRef}
          className="h-full w-full will-change-transform"
        >
          <img
            ref={bgImgRef}
            src="/images/coffee-beans-hero.jpg"
            alt=""
            className="h-[118%] w-[108%] -ml-[4%] -mt-[9%] object-cover object-center will-change-transform"
          />
        </div>

        {/* Editorial directional scrim: legible on left, glossy beans open on right */}
        <div className="absolute inset-0 bg-gradient-to-r from-canvas via-canvas/85 to-canvas/25 dark:from-canvas/95 dark:via-canvas/80 dark:to-canvas/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-canvas/85 via-transparent to-canvas/40" />

        {/* Subtle warm roast-aroma motes */}
        {AROMA_MOTES.map((mote, index) => (
          <span
            key={index}
            className="hero-mote absolute rounded-full bg-amber-300/70 dark:bg-amber-400/60 blur-[1px] will-change-transform"
            style={{
              left: mote.left,
              bottom: mote.bottom,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              opacity: 0,
            }}
          />
        ))}

        {/* Pointer / Touch-tracking golden-amber specular glare */}
        <div
          ref={glareRef}
          className="absolute inset-0 transition-opacity duration-300"
          style={{ opacity: 0 }}
        />

        {/* Mobile Touch Tap Ripples */}
        <AnimatePresence>
          {tapRipples.map((ripple) => (
            <motion.span
              key={ripple.id}
              initial={{ scale: 0.2, opacity: 0.7 }}
              animate={{ scale: 2.6, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-400/70 bg-terracotta/20 blur-[1px]"
              style={{ left: ripple.x, top: ripple.y }}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Interlaced Editorial Content */}
      <div
        ref={contentRef}
        className="relative z-10 max-w-7xl w-full mx-auto px-4 lg:px-8 pt-12 pb-28 lg:pt-20 lg:pb-28 will-change-transform"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8" style={{ perspective: '800px' }}>
            <div className="hero-fade-in mb-4 flex items-center gap-3">
              <span className="hero-accent-line h-[2px] w-8 origin-left bg-terracotta block" />
              <p className="text-xs sm:text-sm font-mono font-semibold uppercase tracking-widest text-terracotta">
                SMALL-BATCH ROASTED TO ORDER
              </p>
            </div>

            <h1
              aria-label="South Indian Filter Heritage, Roasted to Order"
              className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-espresso leading-[1.08] tracking-tight drop-shadow-xs"
            >
              {HEADLINE_WORDS.map((word, index) => {
                const isHighlight = index >= 4;
                return (
                  <span
                    key={`${word}-${index}`}
                    className={`hero-word inline-block mr-[0.26em] will-change-transform ${
                      isHighlight
                        ? 'text-terracotta dark:text-[#E5845E]'
                        : ''
                    }`}
                  >
                    {word}
                  </span>
                );
              })}
            </h1>

            <p className="hero-fade-in text-base sm:text-lg font-sans text-umber mt-5 max-w-xl leading-relaxed">
              High-altitude Arabica &amp; Robusta from Western Ghats estates.
              Small-batch roasted in terracotta-lined drums, ground to order,
              and dispatched within 24 hours.
            </p>

            {/* Mobile-only interactive touch hint */}
            <p className="hero-fade-in mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-terracotta/90 sm:hidden">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>Touch &amp; drag beans for warm roast glow</span>
            </p>

            <div className="hero-fade-in mt-6 sm:mt-8 flex flex-wrap items-center gap-4">
              <motion.a
                ref={magnetRef}
                href="#shop"
                onMouseMove={handleMagnetMove}
                onMouseLeave={handleMagnetLeave}
                whileTap={{ scale: 0.96 }}
                className="group relative overflow-hidden bg-terracotta text-white px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl text-base sm:text-lg font-semibold hover:bg-[#b34e28] transition-colors inline-flex items-center justify-center gap-2.5 shadow-lg will-change-transform"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                />
                <span className="relative z-10">Build Your Coffee Box</span>
                <ArrowRight
                  className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>
            </div>

            <div className="hero-fade-in">
              <BatchStatusPill />
            </div>
          </div>

          {/* Interactive Floating estate metadata badges */}
          <div
            ref={badgesLayerRef}
            className="hero-fade-in lg:col-span-4 flex flex-col items-start lg:items-end gap-2.5 will-change-transform"
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                setActiveBadgeNote((prev) =>
                  prev === 'elevation' ? null : 'elevation'
                )
              }
              className="hero-float-badge-1 inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card/85 px-4 py-2 font-mono text-xs font-medium text-espresso shadow-md backdrop-blur-md transition-colors hover:border-terracotta"
            >
              <Mountain className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              <span>1,450m Elevation • Western Ghats</span>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                setActiveBadgeNote((prev) => (prev === 'drum' ? null : 'drum'))
              }
              className="hero-float-badge-2 inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-[#231812]/90 px-4 py-2 font-mono text-xs font-medium text-[#FAF6F0] shadow-md backdrop-blur-md transition-colors hover:border-terracotta"
            >
              <Flame className="h-3.5 w-3.5 text-[#D96B43]" aria-hidden="true" />
              <span>Small-Batch Drum Roasted</span>
            </motion.button>

            <AnimatePresence>
              {activeBadgeNote && (
                <motion.p
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  className="max-w-xs rounded-xl border border-border bg-card/95 px-3.5 py-2 text-xs leading-relaxed text-umber shadow-lg backdrop-blur-md lg:text-right"
                >
                  {activeBadgeNote === 'elevation'
                    ? 'Shade-grown Arabica & Peaberry lots harvested at 1,100–1,650m across Chikmagalur, Shevaroy & Nilgiris.'
                    : 'Clay-lined terracotta drums roast 12kg micro-lots at 205°C for syrupy jaggery sweetness.'}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 right-6 hidden lg:flex flex-col items-center gap-2 text-umber/70"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="hero-scroll-line h-8 w-[1.5px] origin-top bg-terracotta/80 block" />
      </div>
    </section>
  );
}

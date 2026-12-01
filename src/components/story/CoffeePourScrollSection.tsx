'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function CoffeePourScrollSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const kettleRef = useRef<SVGGElement | null>(null);
  const streamRef = useRef<SVGPathElement | null>(null);
  const liquidRef = useRef<SVGRectElement | null>(null);
  const cremaRef = useRef<SVGEllipseElement | null>(null);
  const rippleRef = useRef<SVGEllipseElement | null>(null);
  const steamGroupRef = useRef<SVGGElement | null>(null);
  const meterFillRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (reducedMotion || !sectionRef.current) {
        if (liquidRef.current) {
          gsap.set(liquidRef.current, { attr: { y: 152, height: 68 } });
        }
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          end: 'bottom 45%',
          scrub: true,
        },
      });

      // 1. Tilt the brass pouring kettle around the spout pivot so the tip stays aligned
      if (kettleRef.current) {
        tl.fromTo(
          kettleRef.current,
          { rotation: -6, transformOrigin: '136px 66px' },
          { rotation: 22, duration: 0.35, ease: 'power2.inOut' },
          0
        ).to(
          kettleRef.current,
          { rotation: 4, duration: 0.25, ease: 'power2.out' },
          0.75
        );
      }

      // 2. Pouring stream shoots from spout into cup
      if (streamRef.current) {
        const length = streamRef.current.getTotalLength();
        gsap.set(streamRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
          opacity: 0,
        });

        tl.to(
          streamRef.current,
          {
            opacity: 1,
            strokeDashoffset: 0,
            duration: 0.35,
            ease: 'power2.in',
          },
          0.12
        ).to(
          streamRef.current,
          {
            opacity: 0,
            strokeDashoffset: -length,
            duration: 0.22,
            ease: 'power2.out',
          },
          0.76
        );
      }

      // 3. Coffee liquid rises smoothly inside the cup (GPU scaleY)
      if (liquidRef.current) {
        tl.fromTo(
          liquidRef.current,
          { scaleY: 0, transformOrigin: '50% 100%' },
          { scaleY: 1, duration: 0.65, ease: 'none' },
          0.22
        );
      }

      // 4. Golden crema surface rises with the liquid (GPU y + scaleX)
      if (cremaRef.current) {
        tl.fromTo(
          cremaRef.current,
          { y: 68, scaleX: 0.3, opacity: 0, transformOrigin: '50% 50%' },
          { y: 0, scaleX: 1, opacity: 1, duration: 0.65, ease: 'none' },
          0.22
        );
      }

      // 5. Splash ripple when stream hits cup (GPU scale + opacity)
      if (rippleRef.current) {
        tl.fromTo(
          rippleRef.current,
          { scale: 0.2, opacity: 0, transformOrigin: '50% 50%' },
          {
            scale: 1.35,
            opacity: 0.75,
            duration: 0.3,
            yoyo: true,
            repeat: 1,
          },
          0.35
        );
      }

      // 6. Warm steam curls appear once cup is filled
      if (steamGroupRef.current) {
        tl.fromTo(
          steamGroupRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: -4, duration: 0.3, ease: 'power2.out' },
          0.65
        );
      }

      // 7. Extraction meter bar
      if (meterFillRef.current) {
        tl.fromTo(
          meterFillRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.9, ease: 'none' },
          0.08
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="pour-craft"
      aria-labelledby="pour-craft-heading"
      className="border-b border-border bg-canvas py-14 sm:py-20 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-border bg-card p-6 sm:p-10 shadow-sm lg:grid-cols-12">
          {/* Left: Editorial Copy + Scroll Extraction Meter */}
          <div className="space-y-4 lg:col-span-5">
            <h2
              id="pour-craft-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-espresso leading-tight"
            >
              Syrupy decoction, poured fresh.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-umber">
              As you scroll, watch our 92°C South Indian brass-filter decoction
              pour smoothly into the cup—capturing rich dark chocolate body and
              golden crema in every batch.
            </p>

            <div className="pt-2">
              <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-umber">
                <span>92°C Brass Filter Extraction</span>
                <span className="text-terracotta font-semibold">100% Pure Decoction</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-border">
                <div
                  ref={meterFillRef}
                  className="h-full w-full origin-left bg-terracotta will-change-transform"
                  style={{ transform: 'scaleX(0)' }}
                />
              </div>
            </div>
          </div>

          {/* Right: Interactive Scroll-Driven Side Pour SVG Stage */}
          <div className="lg:col-span-7">
            <div className="relative flex items-center justify-center rounded-2xl border border-border/80 bg-canvas/80 p-4 sm:p-6">
              <svg
                viewBox="0 0 360 250"
                className="h-auto w-full max-w-[440px]"
                role="img"
                aria-label="Animated coffee cup being filled from a tilted kettle on the side as you scroll"
              >
                <defs>
                  <clipPath id="cup-cavity-clip">
                    <path d="M 184 142 L 284 142 L 274 202 C 271 216 254 224 234 224 C 214 224 197 216 194 202 Z" />
                  </clipPath>
                  <linearGradient id="coffee-liquid-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6E331A" />
                    <stop offset="55%" stopColor="#3B1B0E" />
                    <stop offset="100%" stopColor="#231812" />
                  </linearGradient>
                  <linearGradient id="pour-stream-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D96B43" />
                    <stop offset="50%" stopColor="#8C4220" />
                    <stop offset="100%" stopColor="#3B1B0E" />
                  </linearGradient>
                </defs>

                {/* Subtle tabletop shadow */}
                <ellipse
                  cx="234"
                  cy="228"
                  rx="62"
                  ry="8"
                  fill="currentColor"
                  className="text-espresso"
                  fillOpacity="0.12"
                />

                {/* Curved Coffee Stream from Spout into Cup (rendered behind spout tip for clean origin) */}
                <path
                  ref={streamRef}
                  d="M 148 64 Q 212 82 228 192"
                  fill="none"
                  stroke="url(#pour-stream-grad)"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />

                {/* Tilting Side Kettle / Brass Dabara */}
                <g ref={kettleRef}>
                  {/* Kettle handle */}
                  <path
                    d="M 48 56 C 26 56 26 94 50 94"
                    fill="none"
                    stroke="#C85A32"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  {/* Kettle body */}
                  <path
                    d="M 50 44 L 108 44 L 118 102 C 118 110 108 114 79 114 C 50 114 44 108 46 98 Z"
                    fill="#C85A32"
                    stroke="#231812"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  {/* Brass highlight band */}
                  <path
                    d="M 55 58 L 105 58"
                    stroke="#FAF6F0"
                    strokeOpacity="0.35"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  {/* Kettle lid */}
                  <path
                    d="M 56 44 C 62 34 96 34 102 44 Z"
                    fill="#231812"
                  />
                  <circle cx="79" cy="34" r="4" fill="#C85A32" />
                  {/* Side spout */}
                  <path
                    d="M 110 72 L 148 56 L 152 63 L 114 88 Z"
                    fill="#C85A32"
                    stroke="#231812"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Coffee Liquid Filling Inside Cup (Clipped) */}
                <g clipPath="url(#cup-cavity-clip)">
                  <rect
                    ref={liquidRef}
                    x="180"
                    y="154"
                    width="110"
                    height="68"
                    fill="url(#coffee-liquid-grad)"
                    className="will-change-transform"
                  />
                  {/* Golden Crema Top Layer */}
                  <ellipse
                    ref={cremaRef}
                    cx="234"
                    cy="154"
                    rx="46"
                    ry="7"
                    fill="#D98A54"
                    opacity="0"
                    className="will-change-transform"
                  />
                  {/* Splash Ripple */}
                  <ellipse
                    ref={rippleRef}
                    cx="230"
                    cy="168"
                    rx="20"
                    ry="4.5"
                    fill="none"
                    stroke="#FAF6F0"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                    opacity="0"
                    className="will-change-transform"
                  />
                </g>

                {/* Ceramic Cup Handle */}
                <path
                  d="M 282 152 C 308 152 308 194 277 194"
                  fill="none"
                  stroke="currentColor"
                  className="text-espresso"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />

                {/* Ceramic Cup Outline */}
                <path
                  d="M 184 142 L 284 142 L 274 202 C 271 216 254 224 234 224 C 214 224 197 216 194 202 Z"
                  fill="none"
                  stroke="currentColor"
                  className="text-espresso"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                {/* Terracotta cup rim accent */}
                <ellipse
                  cx="234"
                  cy="142"
                  rx="50"
                  ry="6"
                  fill="none"
                  stroke="#C85A32"
                  strokeWidth="2.5"
                />

                {/* Rising Steam Curls */}
                <g ref={steamGroupRef} opacity="0">
                  <path
                    d="M 214 132 Q 208 118 216 106 T 212 86"
                    fill="none"
                    stroke="currentColor"
                    className="text-umber"
                    strokeOpacity="0.55"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 234 128 Q 240 112 232 98 T 236 78"
                    fill="none"
                    stroke="#C85A32"
                    strokeOpacity="0.6"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 254 132 Q 248 118 256 106 T 252 88"
                    fill="none"
                    stroke="currentColor"
                    className="text-umber"
                    strokeOpacity="0.55"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Coffee,
  Flame,
  Package,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';

interface JourneyStep {
  id: number;
  code: string;
  label: string;
  title: string;
  subtitle: string;
  metric: string;
  description: string;
}

const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: 0,
    code: '01',
    label: 'Kiln Roasted',
    title: 'Terracotta Drum Roasting',
    subtitle: '205°C • 11 min slow caramelization',
    metric: 'Batch Small-Lot: 12 kg',
    description:
      'High-altitude Western Ghats Arabica & Robusta tumble inside clay-lined drums, absorbing gentle radiant heat for deep jaggery sweetness without bitterness.',
  },
  {
    id: 1,
    code: '02',
    label: 'Ground Fresh',
    title: 'Precision Burr Grinding',
    subtitle: 'Ground within 2 hours of dispatch',
    metric: 'Uniform Particle Profile',
    description:
      'Once rested, your lot passes through calibrated steel burrs tailored to your exact brewer—whether coarse French Press or fine South Indian brass filter.',
  },
  {
    id: 2,
    code: '03',
    label: 'Sealed & Shipped',
    title: 'Nitrogen-Flushed & Express Dispatched',
    subtitle: 'Same-day courier handoff',
    metric: 'Free Express Over ₹799',
    description:
      'Immediately sealed in one-way degassing valve pouches to lock in volatile aromatics, then dispatched via express air courier within 24 hours of roasting.',
  },
  {
    id: 3,
    code: '04',
    label: 'Brewed Cup',
    title: 'Rich Decoction in Your Cup',
    subtitle: '92°C bloom • Peak crema & aroma',
    metric: '100% Specialty Grade',
    description:
      'Hot water unlocks syrupy dark chocolate, roasted hazelnut, and citrus aromatics—ready for traditional brass-filter kaapi with frothed milk or clean pour-over.',
  },
];

function StepVisual({ stepIndex }: { stepIndex: number }) {
  if (stepIndex === 0) {
    // 01: Rotating Terracotta Kiln Drum + Glowing Embers + Tumbling Beans
    return (
      <div className="relative flex h-56 w-full items-center justify-center overflow-hidden rounded-2xl border border-border bg-canvas/80 p-4">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="relative flex h-32 w-32 items-center justify-center rounded-full border-4 border-dashed border-terracotta/70 bg-terracotta/10"
        >
          {[0, 60, 120, 180, 240, 300].map((deg, idx) => (
            <motion.span
              key={deg}
              animate={{
                scale: [1, 1.15, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: idx * 0.2,
              }}
              className="absolute h-4 w-6 rounded-full bg-[#4A2C1D] border border-amber-700/50 shadow-sm"
              style={{
                transform: `rotate(${deg}deg) translate(36px)`,
              }}
            />
          ))}
          <Flame className="h-8 w-8 text-terracotta" aria-hidden="true" />
        </motion.div>

        <div className="absolute bottom-4 flex gap-3">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{ y: [-2, -10, -2], opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.35 }}
              className="h-2 w-2 rounded-full bg-terracotta"
            />
          ))}
        </div>
      </div>
    );
  }

  if (stepIndex === 1) {
    // 02: Precision Burr Grinding — beans drop -> spinning burrs -> fine grounds fall
    return (
      <div className="relative flex h-56 w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-canvas/80 p-4">
        {/* Falling Whole Beans */}
        <div className="relative h-10 w-24 overflow-hidden">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={{ y: [-10, 38], opacity: [0, 1, 0] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.38,
                ease: 'easeIn',
              }}
              className="absolute left-1/2 h-3 w-4 -translate-x-1/2 rounded-full bg-[#4A2C1D]"
              style={{ marginLeft: `${(i - 1) * 14}px` }}
            />
          ))}
        </div>

        {/* Spinning Burr Gears */}
        <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 shadow-sm">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
            className="h-8 w-8 rounded-full border-4 border-dotted border-espresso"
          />
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-terracotta">
            Grinding
          </span>
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
            className="h-8 w-8 rounded-full border-4 border-dotted border-espresso"
          />
        </div>

        {/* Falling Fine Grounds */}
        <div className="relative mt-1 h-14 w-28 overflow-hidden">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <motion.span
              key={i}
              animate={{ y: [0, 48], opacity: [1, 0.8, 0] }}
              transition={{
                duration: 0.9,
                repeat: Infinity,
                delay: i * 0.15,
                ease: 'linear',
              }}
              className="absolute h-1.5 w-1.5 rounded-full bg-terracotta"
              style={{ left: `${18 + i * 13}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (stepIndex === 2) {
    // 03: Valve-Sealed & Shipped Express Route
    return (
      <div className="relative flex h-56 w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-canvas/80 p-6">
        <div className="relative w-full max-w-xs">
          <div className="h-[2px] w-full border-t-2 border-dashed border-border" />
          <motion.div
            animate={{ x: [0, 220, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-6 left-0 flex items-center gap-2 rounded-xl border border-terracotta/50 bg-card px-3 py-2 shadow-md"
          >
            <Package className="h-5 w-5 text-terracotta" aria-hidden="true" />
            <span className="font-mono text-[11px] font-semibold text-espresso">
              24h Express
            </span>
          </motion.div>
        </div>

        <div className="mt-12 flex items-center gap-2 rounded-full bg-sage/15 px-3.5 py-1.5 font-mono text-xs font-medium text-sage">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Nitrogen-Flushed One-Way Valve</span>
        </div>
      </div>
    );
  }

  // 04: Brewed Cup with Rising Steam & Crema Fill
  return (
    <div className="relative flex h-56 w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-canvas/80 p-4">
      {/* Rising Steam Curls */}
      <div className="flex gap-3 mb-2">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            animate={{ y: [6, -18], opacity: [0, 0.7, 0], scale: [0.8, 1.2, 0.9] }}
            transition={{ duration: 2.1, repeat: Infinity, delay: i * 0.4 }}
            className="h-6 w-1.5 rounded-full bg-umber/40 blur-[1px]"
          />
        ))}
      </div>

      {/* Cup Filling with Rich Decoction */}
      <div className="relative flex h-24 w-28 items-end overflow-hidden rounded-b-3xl rounded-t-md border-2 border-espresso bg-card shadow-md">
        <motion.div
          animate={{ height: ['35%', '82%', '78%'] }}
          transition={{ duration: 2.6, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          className="w-full bg-gradient-to-t from-[#231812] via-[#5A2D18] to-[#C85A32]/85"
        />
        <Coffee
          className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 text-[#FAF6F0]/90"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export default function RoastToCupJourney() {
  const [activeStep, setActiveStep] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % JOURNEY_STEPS.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [isAutoPlay]);

  const current = JOURNEY_STEPS[activeStep];
  const progressPercent = ((activeStep + 1) / JOURNEY_STEPS.length) * 100;

  return (
    <section
      aria-labelledby="journey-heading"
      className="rounded-3xl border border-border bg-card p-6 sm:p-8 lg:p-10 shadow-sm"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
            Interactive Process
          </p>
          <h2
            id="journey-heading"
            className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-espresso"
          >
            From Kiln to Cup
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsAutoPlay((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-canvas px-3.5 py-1.5 font-mono text-xs text-umber transition-colors hover:border-terracotta hover:text-espresso"
          >
            {isAutoPlay ? (
              <>
                <Pause className="h-3.5 w-3.5 text-terracotta" />
                <span>Auto-Play</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-terracotta" />
                <span>Paused</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setIsAutoPlay(false);
              setActiveStep(
                (prev) => (prev - 1 + JOURNEY_STEPS.length) % JOURNEY_STEPS.length
              );
            }}
            aria-label="Previous process step"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-canvas text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              setIsAutoPlay(false);
              setActiveStep((prev) => (prev + 1) % JOURNEY_STEPS.length);
            }}
            aria-label="Next process step"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-canvas text-espresso transition-colors hover:border-terracotta hover:text-terracotta"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Step Selector Pills + Progress Bar */}
      <div className="mt-6">
        <div className="h-1 w-full overflow-hidden rounded-full bg-border">
          <motion.div
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="h-full bg-terracotta"
          />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {JOURNEY_STEPS.map((step) => {
            const isSelected = step.id === activeStep;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => {
                  setIsAutoPlay(false);
                  setActiveStep(step.id);
                }}
                aria-pressed={isSelected}
                className={`relative cursor-pointer rounded-xl border px-3 py-2.5 text-left transition-all ${
                  isSelected
                    ? 'border-terracotta bg-terracotta/10 text-espresso'
                    : 'border-border bg-canvas/60 text-umber hover:border-terracotta/40 hover:text-espresso'
                }`}
              >
                <span className="font-mono text-[11px] font-semibold text-terracotta">
                  {step.code}
                </span>
                <span className="mt-0.5 block font-sans text-xs sm:text-sm font-semibold">
                  {step.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Stage Content (swipeable on mobile) */}
      <div className="mt-6">
        <p className="mb-2 text-center font-mono text-[11px] text-umber sm:hidden">
          Swipe left or right to step through
        </p>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x < -45) {
                setIsAutoPlay(false);
                setActiveStep((prev) => (prev + 1) % JOURNEY_STEPS.length);
              } else if (info.offset.x > 45) {
                setIsAutoPlay(false);
                setActiveStep(
                  (prev) => (prev - 1 + JOURNEY_STEPS.length) % JOURNEY_STEPS.length
                );
              }
            }}
            className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 touch-pan-y cursor-grab active:cursor-grabbing"
          >
            <div className="lg:col-span-5">
              <StepVisual stepIndex={current.id} />
            </div>

            <div className="space-y-3 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-terracotta/15 px-3 py-1 font-mono text-xs font-semibold text-terracotta">
                  Step {current.code} · {current.label}
                </span>
                <span className="rounded-full border border-border bg-canvas px-3 py-1 font-mono text-xs text-umber">
                  {current.metric}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-espresso">
                {current.title}
              </h3>

              <p className="font-mono text-xs text-terracotta">
                {current.subtitle}
              </p>

              <p className="text-sm sm:text-base leading-relaxed text-umber">
                {current.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface FilterBarProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const FILTER_OPTIONS = [
  'All Roasts',
  'Chocolate',
  'Nutty',
  'Citrus',
  'Spiced',
  'Filter Blends',
] as const;

export default function FilterBar({ activeFilter, onFilterChange }: FilterBarProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (reducedMotion) return;

      gsap.fromTo(
        '.filter-reveal',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} aria-labelledby="filter-bar-heading" className="w-full">
      <h2
        id="filter-bar-heading"
        className="filter-reveal font-serif text-3xl sm:text-4xl font-semibold text-center text-espresso mb-2"
      >
        Roasted to Order
      </h2>
      <p className="filter-reveal text-umber text-center mb-4">
        Filter our small-batch Western Ghats roasts by flavor profile
      </p>

      <div
        role="group"
        aria-label="Filter roasts by flavor profile"
        data-lenis-prevent
        className="flex flex-nowrap overflow-x-auto sm:flex-wrap sm:overflow-visible gap-2 justify-start sm:justify-center py-4 sm:py-6 px-4 cart-scrollbar"
      >
        {FILTER_OPTIONS.map((filter) => {
          const isActive = activeFilter === filter;

          return (
            <motion.button
              key={filter}
              type="button"
              layout
              whileTap={{ scale: 0.94 }}
              aria-pressed={isActive}
              onClick={() => onFilterChange(filter)}
              className={`filter-reveal relative shrink-0 px-5 py-2.5 rounded-full text-sm font-medium cursor-pointer transition-all duration-200 ${
                isActive
                  ? 'text-white border border-transparent'
                  : 'bg-card border border-border text-umber hover:border-terracotta hover:text-terracotta'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="active-roast-filter-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-terracotta shadow-md"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{filter}</span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}

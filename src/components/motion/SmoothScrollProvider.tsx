'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePathname } from 'next/navigation';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

interface SmoothScrollContextValue {
  scrollTo: (
    target: string | number | HTMLElement,
    options?: { offset?: number; duration?: number }
  ) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export default function SmoothScrollProvider({
  children,
}: {
  children: ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    }, 380);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const lenis = new Lenis({
      lerp: prefersReducedMotion ? 1 : 0.08,
      duration: prefersReducedMotion ? 0 : 1.2,
      smoothWheel: !prefersReducedMotion,
    });

    lenisRef.current = lenis;

    const updateProgress = (progress: number) => {
      if (progressBarRef.current) {
        const clamped = Math.min(1, Math.max(0, progress || 0));
        progressBarRef.current.style.transform = `scaleX(${clamped})`;
      }
    };

    const handleLenisScroll = ({ progress }: { progress: number }) => {
      updateProgress(progress);
      ScrollTrigger.update();
    };

    lenis.on('scroll', handleLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href) return;

      let hash = '';
      if (href.startsWith('#') && href.length > 1) {
        hash = href;
      } else if (href.startsWith('/#') && window.location.pathname === '/') {
        hash = href.slice(1);
      }

      if (!hash) return;

      const sectionEl = document.querySelector<HTMLElement>(hash);
      if (!sectionEl) return;

      event.preventDefault();
      lenis.scrollTo(sectionEl, { offset: -72, duration: 1.2 });
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.off('scroll', handleLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      options?: { offset?: number; duration?: number }
    ) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, {
          offset: options?.offset ?? -72,
          duration: options?.duration ?? 1.2,
        });
      } else if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'smooth' });
      } else if (typeof target === 'string') {
        document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },
    []
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2px] bg-[#E6DDD0]/40"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-[#C85A32] will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
      {children}
    </SmoothScrollContext.Provider>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, input, select, textarea, [role="button"], [data-cursor-hover]';

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!mediaQuery.matches || reducedMotion) {
      return;
    }

    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let isHovering = false;
    let isVisible = false;
    let rafId = 0;

    const updateHoverState = (target: EventTarget | null) => {
      const el = target as HTMLElement | null;
      isHovering = Boolean(el?.closest(INTERACTIVE_SELECTOR));
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!isVisible) {
        currentX = mouseX;
        currentY = mouseY;
        isVisible = true;
      }
      updateHoverState(event.target);
    };

    const handleMouseLeave = () => {
      isVisible = false;
      isHovering = false;
    };

    const render = () => {
      currentX += (mouseX - currentX) * 0.16;
      currentY += (mouseY - currentY) * 0.16;

      if (ringRef.current) {
        const scale = isHovering ? 1.65 : 1;
        ringRef.current.style.opacity = isVisible ? '1' : '0';
        ringRef.current.style.transform = `translate3d(${currentX - 14}px, ${currentY - 14}px, 0) scale(${scale})`;
        ringRef.current.style.borderColor = isHovering
          ? 'rgba(200, 90, 50, 0.75)'
          : 'rgba(35, 24, 18, 0.35)';
        ringRef.current.style.backgroundColor = isHovering
          ? 'rgba(200, 90, 50, 0.08)'
          : 'transparent';
      }

      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-7 w-7 rounded-full border transition-[border-color,background-color] duration-200 will-change-transform [@media(pointer:fine)]:block"
      style={{ opacity: 0 }}
    />
  );
}

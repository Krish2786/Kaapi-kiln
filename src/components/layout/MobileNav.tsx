'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

const MOBILE_NAV_LINKS = [
  { label: 'Shop', href: '/#shop' },
  { label: 'Our Story', href: '/our-story' },
  { label: 'Subscriptions', href: '/subscriptions' },
  { label: 'Brewing Guides', href: '/brewing-guides' },
] as const;

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <motion.div
            key="mobile-nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-[#231812]/50 backdrop-blur-xs"
          />

          <motion.div
            key="mobile-nav-panel"
            data-lenis-prevent
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="relative z-10 flex h-full w-full flex-col justify-between bg-[#FAF6F0] px-6 py-6 shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#E6DDD0] pb-4">
                <Link
                  href="/"
                  onClick={onClose}
                  className="font-serif text-2xl font-semibold tracking-tight text-[#231812]"
                >
                  Kaapi &amp; Kiln
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="rounded-md p-2 text-[#231812] transition-colors hover:bg-[#E6DDD0]/50 hover:text-[#C85A32] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A32]"
                >
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile" className="mt-10 flex flex-col gap-6">
                {MOBILE_NAV_LINKS.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + index * 0.04, duration: 0.2 }}
                  >
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="block font-serif text-2xl font-medium text-[#231812] transition-colors hover:text-[#C85A32]"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </div>

            <div className="border-t border-[#E6DDD0] pt-6">
              <p className="font-sans text-sm text-[#6B5B50]">
                Small-batch South Indian filter &amp; single-estate specialty coffee, roasted to order.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
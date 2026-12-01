'use client';

import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowUp, Coffee, Flame, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useSmoothScroll } from './SmoothScrollProvider';
import ThemeToggle from './ThemeToggle';

export default function FloatingDock() {
  const pathname = usePathname();
  const router = useRouter();
  const { toggleCart, cartCount } = useCart();
  const { scrollTo } = useSmoothScroll();

  const handleJump = (sectionId: string, fallbackRoute?: string) => {
    if (pathname === '/') {
      if (sectionId === 'top') {
        scrollTo(0);
      } else {
        scrollTo(`#${sectionId}`, { offset: -72 });
      }
    } else if (fallbackRoute) {
      router.push(fallbackRoute);
    } else {
      router.push(`/#${sectionId}`);
    }
  };

  return (
    <motion.nav
      aria-label="Quick section navigation"
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, delay: 0.25, ease: 'easeOut' }}
      className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2"
    >
      <div className="flex items-center gap-1 rounded-full border border-border bg-canvas/85 px-2 py-1.5 shadow-[0_8px_30px_rgba(35,24,18,0.16)] backdrop-blur-md">
        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => handleJump('top', '/')}
          className="flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 font-sans text-xs font-medium text-umber transition-colors hover:bg-border/50 hover:text-espresso"
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Top</span>
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => handleJump('shop', '/shop')}
          className="flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 font-sans text-xs font-medium text-umber transition-colors hover:bg-border/50 hover:text-espresso"
        >
          <Coffee className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
          <span>Roasts</span>
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => toggleCart()}
          aria-label={`Open coffee bag${cartCount > 0 ? `, ${cartCount} items` : ''}`}
          className="mx-1 flex cursor-pointer items-center gap-1.5 rounded-full bg-espresso px-4 py-1.5 font-sans text-xs font-semibold text-canvas shadow-xs transition-all hover:bg-terracotta hover:text-white"
        >
          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Bag</span>
          {cartCount > 0 && (
            <span className="rounded-full bg-terracotta px-1.5 py-0.2 font-mono text-[10px] font-bold text-white">
              {cartCount}
            </span>
          )}
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => handleJump('standard', '/our-story')}
          className="flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 font-sans text-xs font-medium text-umber transition-colors hover:bg-border/50 hover:text-espresso"
        >
          <Flame className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
          <span>Craft</span>
        </motion.button>

        <div className="pl-1">
          <ThemeToggle compact />
        </div>
      </div>
    </motion.nav>
  );
}

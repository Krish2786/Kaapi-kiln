'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import MobileNav from '@/components/layout/MobileNav';
import ThemeToggle from '@/components/motion/ThemeToggle';

const NAV_LINKS = [
  { label: 'Shop', href: '/#shop' },
  { label: 'Our Story', href: '/our-story' },
  { label: 'Subscriptions', href: '/subscriptions' },
  { label: 'Brewing Guides', href: '/brewing-guides' },
] as const;

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();
  const { toggleCart, cartCount } = useCart();

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    setIsSearchOpen(false);
    if (trimmed) {
      router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
      setSearchQuery('');
    } else {
      router.push('/shop');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-canvas/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMobileMenuOpen}
              className="rounded-md p-1.5 text-espresso transition-colors hover:bg-border/40 hover:text-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <Link
            href="/"
            className="font-serif text-2xl font-semibold tracking-tight text-espresso transition-opacity hover:opacity-85"
          >
            Kaapi &amp; Kiln
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-sans text-sm font-medium text-umber transition-colors hover:text-terracotta"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setIsSearchOpen((prev) => !prev)}
              aria-label={isSearchOpen ? 'Close search' : 'Search coffees'}
              aria-expanded={isSearchOpen}
              className="rounded-md p-1.5 text-espresso transition-colors hover:text-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
            >
              {isSearchOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Search className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleCart()}
              aria-label={`Shopping bag${cartCount > 0 ? `, ${cartCount} items` : ''}`}
              className="relative rounded-md p-1.5 text-espresso transition-colors hover:text-terracotta focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
            >
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-terracotta font-sans text-xs font-semibold text-white">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isSearchOpen && (
            <motion.div
              key="header-search"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="overflow-hidden border-t border-[#E6DDD0] bg-[#FAF6F0]"
            >
              <form
                onSubmit={handleSearchSubmit}
                className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 lg:px-8"
              >
                <Search className="h-4 w-4 shrink-0 text-[#6B5B50]" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search single-estate roasts, filter blends, or brewing gear..."
                  autoFocus
                  className="w-full bg-transparent font-sans text-sm text-[#231812] placeholder-[#6B5B50]/70 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-md bg-[#C85A32] px-4 py-1.5 font-sans text-xs font-semibold text-white transition-colors hover:bg-[#B24D28]"
                >
                  Search
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileNav isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
    </>
  );
}
'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Flame, Truck } from 'lucide-react';
import HeroSection from '@/components/hero/HeroSection';
import MarqueeTicker from '@/components/hero/MarqueeTicker';
import CoffeePourScrollSection from '@/components/story/CoffeePourScrollSection';
import FilterBar from '@/components/products/FilterBar';
import ProductGrid from '@/components/products/ProductGrid';
import RoastToCupJourney from '@/components/story/RoastToCupJourney';
import products from '@/data/products';

const FEATURES = [
  {
    icon: Flame,
    title: 'Terracotta Kiln Roasted',
    description:
      'Our signature clay-lined drums impart a subtle earthiness and silky caramel depth that stainless steel roasters simply cannot replicate.',
  },
  {
    icon: Clock,
    title: 'Ground & Shipped in 2 Hours',
    description:
      'From roaster to dispatch in under 2 hours, sealed immediately in nitrogen-flushed, one-way valve bags to lock in peak volatile aromatics.',
  },
  {
    icon: Truck,
    title: 'Free Express Shipping',
    description:
      'Orders over ₹799 ship free via express air courier across India, bringing estate-fresh South Indian filter and pour-over roasts straight to your door.',
  },
] as const;

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState<string>('All Roasts');

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'All Roasts') {
      return products;
    }
    return products.filter((product) =>
      product.filterCategories.includes(activeFilter)
    );
  }, [activeFilter]);

  return (
    <div className="min-h-screen bg-canvas text-espresso">
      <HeroSection />
      <MarqueeTicker />
      <CoffeePourScrollSection />

      <section
        id="shop"
        aria-labelledby="shop-heading"
        className="py-16 bg-canvas"
      >
        <h2 id="shop-heading" className="sr-only">
          Small-Batch Roasts &amp; Filter Blends
        </h2>
        <FilterBar
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />
        <ProductGrid products={filteredProducts} />
      </section>

      <section
        id="standard"
        aria-labelledby="why-kaapi-kiln-heading"
        className="bg-canvas border-t border-border"
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-14 pb-4">
          <RoastToCupJourney />
        </div>

        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 pb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="text-center max-w-2xl mx-auto mb-12 space-y-3"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta">
              The Kaapi &amp; Kiln Standard
            </p>
            <h2
              id="why-kaapi-kiln-heading"
              className="font-serif text-3xl sm:text-4xl font-semibold text-espresso tracking-tight"
            >
              Why Kaapi &amp; Kiln?
            </h2>
            <p className="text-sm sm:text-base text-umber leading-relaxed">
              Every batch is roasted to order in small clay-lined drums and
              dispatched at peak freshness from our Bengaluru roastery.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.article
                  key={feature.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: 'easeOut',
                  }}
                  className="text-center space-y-3 rounded-2xl border border-border bg-card p-8"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-terracotta text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-espresso">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-umber">
                    {feature.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

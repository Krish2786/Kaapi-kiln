'use client';

import { useMemo, useState } from 'react';
import FilterBar from '@/components/products/FilterBar';
import ProductGrid from '@/components/products/ProductGrid';
import products from '@/data/products';

export default function ShopPage() {
  const [activeFilter, setActiveFilter] = useState<string>('All Roasts');

  const filteredProducts = useMemo(() => {
    if (activeFilter === 'All Roasts') return products;
    return products.filter((p) => p.filterCategories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <div className="bg-canvas text-espresso py-12 lg:py-16 pb-28">
      <div className="mx-auto max-w-7xl px-4 text-center lg:px-8">
        <span className="font-mono text-xs uppercase tracking-widest text-terracotta">
          Small-Batch Catalog
        </span>
        <h1 className="mt-2 font-serif text-4xl font-bold text-espresso lg:text-5xl">
          Roasted to Order
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-base text-umber">
          Single-estate Western Ghats lots and heritage South Indian filter blends.
          Ground within 2 hours of dispatch.
        </p>
      </div>

      <div className="mt-6">
        <FilterBar
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />
        <ProductGrid products={filteredProducts} />
      </div>
    </div>
  );
}

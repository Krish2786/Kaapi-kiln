'use client';

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import type { Product } from '@/data/products';
import ProductCard from './ProductCard';
import ProductQuickView from './ProductQuickView';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface ProductGridProps {
  products: Product[];
  onQuickView?: (product: Product) => void;
}

export default function ProductGrid({
  products,
  onQuickView,
}: ProductGridProps) {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );
  const gridRef = useRef<HTMLDivElement | null>(null);
  const hasAnimatedInitial = useRef(false);

  const productKey = products.map((p) => p.id).join(',');

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      if (reducedMotion || products.length === 0) return;

      const cards = gsap.utils.toArray<HTMLElement>('.roast-card-item');
      if (cards.length === 0) return;

      if (!hasAnimatedInitial.current) {
        hasAnimatedInitial.current = true;
        gsap.fromTo(
          cards,
          { y: 28, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'opacity,transform',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      } else {
        gsap.fromTo(
          cards,
          { y: 16, opacity: 0, scale: 0.94, rotateX: 6 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotateX: 0,
            duration: 0.45,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'opacity,transform',
          }
        );
        ScrollTrigger.refresh();
      }
    },
    { scope: gridRef, dependencies: [productKey] }
  );

  const handleQuickView = (product: Product) => {
    if (onQuickView) {
      onQuickView(product);
    } else {
      setQuickViewProduct(product);
    }
  };

  return (
    <div ref={gridRef} className="max-w-7xl mx-auto px-4 lg:px-8">
      {products.length === 0 ? (
        <div className="bg-white border border-[#E6DDD0] rounded-2xl p-12 text-center">
          <p className="font-serif text-xl text-[#231812]">
            No roasts match this flavor profile.
          </p>
          <p className="text-sm text-[#6B5B50] mt-2">
            Try selecting another filter to explore our small-batch harvests.
          </p>
        </div>
      ) : (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          style={{ perspective: '1000px' }}
        >
          {products.map((product) => (
            <div key={product.id} className="roast-card-item h-full">
              <ProductCard product={product} onQuickView={handleQuickView} />
            </div>
          ))}
        </div>
      )}

      {!onQuickView && (
        <ProductQuickView
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
}

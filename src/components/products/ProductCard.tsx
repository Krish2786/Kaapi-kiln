'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Eye, ShoppingBag } from 'lucide-react';
import type { Product } from '@/data/products';
import {
  useCart,
  type BagSize,
  type GrindSize,
  type SubscriptionCadence,
} from '@/context/CartContext';
import { calculateSubscriptionPrice, formatCurrency } from '@/lib/utils';
import FlavorRadar from './FlavorRadar';
import GrindSelector from './GrindSelector';
import BagSizeToggle from './BagSizeToggle';
import SubscriptionToggle from './SubscriptionToggle';

export interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

const BAG_GRAMS: Record<BagSize, number> = {
  '250g': 250,
  '500g': 500,
  '1kg': 1000,
};

const GRIND_VALUE_MAP: Record<string, GrindSize> = {
  'Whole Bean': 'whole-bean',
  'South Indian Filter': 'south-indian-filter',
  'French Press': 'french-press',
  Espresso: 'espresso',
};

const CADENCE_VALUE_MAP: Record<string, SubscriptionCadence> = {
  'Every 2 Weeks': 'every-2-weeks',
  'Every 4 Weeks': 'every-4-weeks',
  'Every 6 Weeks': 'every-6-weeks',
};

const ROAST_BADGE_STYLES: Record<Product['roastLevel'], string> = {
  Light: 'bg-yellow-100 text-yellow-900 border border-yellow-200',
  'Light-Medium': 'bg-yellow-100 text-amber-900 border border-amber-200',
  Medium: 'bg-amber-100 text-amber-950 border border-amber-300',
  'Medium-Dark': 'bg-[#6B5B50]/20 text-[#231812] border border-[#6B5B50]/30',
  Dark: 'bg-[#231812]/15 text-[#231812] border border-[#231812]/25',
};

const PRODUCT_GRADIENTS: Record<string, string> = {
  'malnad-heritage-blend':
    'from-[#C85A32]/25 via-[#8B4A2B]/30 to-[#231812]/45',
  'bababudangiri-peaberry-reserve':
    'from-[#D97706]/25 via-[#C85A32]/25 to-[#4A3222]/40',
  'shevaroy-monsoon-malabar':
    'from-[#5C7457]/25 via-[#6B5B50]/35 to-[#231812]/50',
  'nilgiri-high-grown-honey-process':
    'from-[#EAB308]/25 via-[#C85A32]/20 to-[#5C7457]/35',
};

const ROAST_FALLBACK_GRADIENTS: Record<Product['roastLevel'], string> = {
  Light: 'from-amber-200/40 via-[#C85A32]/20 to-[#5C7457]/30',
  'Light-Medium': 'from-amber-300/35 via-[#C85A32]/25 to-[#6B5B50]/35',
  Medium: 'from-[#C85A32]/25 via-amber-700/25 to-[#231812]/35',
  'Medium-Dark': 'from-[#C85A32]/25 via-[#6B5B50]/35 to-[#231812]/45',
  Dark: 'from-[#6B5B50]/35 via-[#3E2723]/40 to-[#231812]/55',
};

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addItem } = useCart();

  const [selectedGrind, setSelectedGrind] = useState<string>(
    product.grindOptions[0] ?? 'Whole Bean'
  );
  const [selectedBagSize, setSelectedBagSize] = useState<BagSize>('250g');
  const [isSubscription, setIsSubscription] = useState<boolean>(false);
  const [subscriptionCadence, setSubscriptionCadence] =
    useState<string>('Every 4 Weeks');
  const [justAdded, setJustAdded] = useState<boolean>(false);
  const addedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current !== null) {
        window.clearTimeout(addedTimerRef.current);
      }
    };
  }, []);

  const originalPrice = product.price[selectedBagSize];
  const discountedPrice = calculateSubscriptionPrice(originalPrice);
  const activePrice = isSubscription ? discountedPrice : originalPrice;
  const perGramPrice = (activePrice / BAG_GRAMS[selectedBagSize]).toFixed(2);

  const gradientClasses =
    PRODUCT_GRADIENTS[product.id] ??
    ROAST_FALLBACK_GRADIENTS[product.roastLevel];

  const handleAddToCart = () => {
    const mappedGrind: GrindSize =
      GRIND_VALUE_MAP[selectedGrind] ?? 'whole-bean';
    const mappedCadence: SubscriptionCadence =
      CADENCE_VALUE_MAP[subscriptionCadence] ?? 'every-4-weeks';

    addItem({
      productId: product.id,
      name: product.name,
      price: originalPrice,
      grindSize: mappedGrind,
      bagSize: selectedBagSize,
      isSubscription,
      ...(isSubscription ? { subscriptionCadence: mappedCadence } : {}),
      imageSrc: product.imageSrc,
    });

    setJustAdded(true);
    if (addedTimerRef.current !== null) {
      window.clearTimeout(addedTimerRef.current);
    }
    addedTimerRef.current = window.setTimeout(() => {
      setJustAdded(false);
      addedTimerRef.current = null;
    }, 1400);
  };

  return (
    <motion.article
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl hover:border-terracotta/40 transition-shadow duration-300 group flex flex-col h-full"
    >
      <div
        className={`aspect-[4/3] relative overflow-hidden bg-gradient-to-br ${gradientClasses} flex flex-col justify-between p-4`}
      >
        <motion.img
          src={product.imageSrc}
          alt={product.name}
          initial={{ scale: 1.06, opacity: 0.85 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 will-change-transform"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#231812]/70 via-[#231812]/15 to-[#231812]/30"
        />

        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#231812] bg-white/85 backdrop-blur-xs px-2.5 py-1 rounded-full border border-[#E6DDD0]/80">
            {product.batchNumber}
          </span>
          <span className="font-mono text-[11px] text-[#231812] bg-white/85 backdrop-blur-xs px-2.5 py-1 rounded-full border border-[#E6DDD0]/80">
            {product.altitude}
          </span>
        </div>

        <div className="relative z-10 flex items-end justify-between gap-2">
          <p className="font-serif text-base text-white drop-shadow-xs leading-snug">
            {product.estateRegion}
          </p>
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/90 shrink-0">
            Roasted to Order
          </span>
        </div>

        <div className="absolute inset-0 z-20 flex items-end justify-end p-3 sm:items-center sm:justify-center sm:bg-[#231812]/30 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200 pointer-events-none sm:pointer-events-auto">
          <button
            type="button"
            onClick={() => onQuickView?.(product)}
            className="pointer-events-auto bg-white/95 text-[#231812] px-3.5 py-2 rounded-full text-xs font-semibold shadow-md hover:bg-[#C85A32] hover:text-white active:scale-95 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Eye size={14} aria-hidden="true" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-start justify-between gap-2">
              <span
                className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${ROAST_BADGE_STYLES[product.roastLevel]}`}
              >
                {product.roastLevel}
              </span>
            </div>

            <h3 className="font-serif text-xl text-espresso leading-snug">
              {product.name}
            </h3>
            <p className="text-sm text-umber">{product.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-1.5" aria-label="Flavor notes">
            {product.flavorNotes.map((note) => (
              <span
                key={note}
                className="bg-canvas border border-border text-umber text-xs px-2 py-0.5 rounded-full"
              >
                {note}
              </span>
            ))}
          </div>

          <div className="py-1 border-y border-[#E6DDD0]/60">
            <FlavorRadar scores={product.radarScores} size="sm" />
          </div>

          <div className="space-y-3">
            <GrindSelector
              selectedGrind={selectedGrind}
              onSelect={setSelectedGrind}
            />

            <BagSizeToggle
              selectedSize={selectedBagSize}
              onSelect={setSelectedBagSize}
              prices={product.price}
            />

            <SubscriptionToggle
              isSubscription={isSubscription}
              onToggle={setIsSubscription}
              cadence={subscriptionCadence}
              onCadenceChange={setSubscriptionCadence}
              originalPrice={originalPrice}
              discountedPrice={discountedPrice}
            />
          </div>
        </div>

        <div className="space-y-3 pt-2 border-t border-[#E6DDD0]/70">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-2xl text-[#231812]">
                {formatCurrency(activePrice)}
              </span>
              {isSubscription && (
                <span className="text-xs text-[#6B5B50] line-through">
                  {formatCurrency(originalPrice)}
                </span>
              )}
            </div>
            <span className="font-mono text-xs text-[#6B5B50]">
              ₹{perGramPrice}/g
            </span>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="w-full bg-[#C85A32] text-white py-3 rounded-lg font-semibold hover:bg-[#b34e28] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            {justAdded ? (
              <>
                <Check size={18} aria-hidden="true" />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag size={18} aria-hidden="true" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
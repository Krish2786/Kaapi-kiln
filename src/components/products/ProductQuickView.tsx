'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, MapPin, Mountain, ShoppingBag, X } from 'lucide-react';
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

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
}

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

export default function ProductQuickView({
  product,
  onClose,
}: ProductQuickViewProps) {
  const { addItem, toggleCart } = useCart();
  const [selectedGrind, setSelectedGrind] = useState<string>('Whole Bean');
  const [selectedBagSize, setSelectedBagSize] = useState<BagSize>('250g');
  const [isSubscription, setIsSubscription] = useState<boolean>(false);
  const [subscriptionCadence, setSubscriptionCadence] =
    useState<string>('Every 4 Weeks');
  const [justAdded, setJustAdded] = useState<boolean>(false);

  useEffect(() => {
    if (!product) return;
    setSelectedGrind(product.grindOptions[0] ?? 'Whole Bean');
    setSelectedBagSize('250g');
    setIsSubscription(false);
    setSubscriptionCadence('Every 4 Weeks');
    setJustAdded(false);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const originalPrice = product.price[selectedBagSize];
  const discountedPrice = calculateSubscriptionPrice(originalPrice);
  const activePrice = isSubscription ? discountedPrice : originalPrice;

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: originalPrice,
      grindSize: GRIND_VALUE_MAP[selectedGrind] ?? 'whole-bean',
      bagSize: selectedBagSize,
      isSubscription,
      ...(isSubscription
        ? {
            subscriptionCadence:
              CADENCE_VALUE_MAP[subscriptionCadence] ?? 'every-4-weeks',
          }
        : {}),
      imageSrc: product.imageSrc,
    });
    setJustAdded(true);
    setTimeout(() => {
      onClose();
      toggleCart(true);
    }, 450);
  };

  return (
    <AnimatePresence>
      <motion.div
        key="quick-view-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      >
        <motion.div
          key="quick-view-modal"
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
          data-lenis-prevent
          className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border bg-card text-espresso p-6 shadow-2xl lg:p-8 cart-scrollbar"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="absolute right-4 top-4 rounded-full p-2 text-[#6B5B50] transition-colors hover:bg-[#FAF6F0] hover:text-[#231812]"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="space-y-5">
              <div>
                <span className="inline-block rounded-full border border-[#E6DDD0] bg-[#FAF6F0] px-2.5 py-0.5 font-mono text-xs text-[#6B5B50]">
                  Batch {product.batchNumber}
                </span>
                <h2 className="mt-2 font-serif text-2xl font-bold text-[#231812] lg:text-3xl">
                  {product.name}
                </h2>
                <p className="mt-1 text-sm text-[#6B5B50]">
                  {product.subtitle} · {product.roastLevel} Roast
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.flavorNotes.map((note) => (
                  <span
                    key={note}
                    className="rounded-full border border-[#E6DDD0] bg-[#FAF6F0] px-3 py-1 text-xs font-medium text-[#6B5B50]"
                  >
                    {note}
                  </span>
                ))}
              </div>

              <div className="rounded-xl border border-[#E6DDD0] bg-[#FAF6F0]/70 p-4">
                <p className="mb-2 text-center font-sans text-xs font-semibold uppercase tracking-wider text-[#6B5B50]">
                  Flavor Profile
                </p>
                <div className="flex justify-center">
                  <FlavorRadar scores={product.radarScores} size="lg" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs text-[#6B5B50]">
                <div className="flex items-center gap-2 rounded-lg border border-[#E6DDD0] bg-[#FAF6F0]/50 p-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#C85A32]" />
                  <span>{product.estateRegion}</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-[#E6DDD0] bg-[#FAF6F0]/50 p-2.5 font-mono">
                  <Mountain className="h-4 w-4 shrink-0 text-[#C85A32]" />
                  <span>{product.altitude}</span>
                </div>
              </div>

              <p className="text-xs text-[#6B5B50]">
                <span className="font-semibold text-[#231812]">Best For:</span>{' '}
                {product.bestFor.join(', ')}
              </p>
            </div>

            <div className="flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B5B50]">
                    Grind Size
                  </label>
                  <GrindSelector
                    selectedGrind={selectedGrind}
                    onSelect={setSelectedGrind}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B5B50]">
                    Bag Size
                  </label>
                  <BagSizeToggle
                    selectedSize={selectedBagSize}
                    onSelect={setSelectedBagSize}
                    prices={product.price}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#6B5B50]">
                    Purchase Mode
                  </label>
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

              <div className="border-t border-[#E6DDD0] pt-4">
                <div className="mb-3 flex items-baseline justify-between">
                  <span className="text-sm text-[#6B5B50]">Total</span>
                  <div className="flex items-baseline gap-2">
                    {isSubscription && (
                      <span className="font-mono text-sm text-[#6B5B50] line-through">
                        {formatCurrency(originalPrice)}
                      </span>
                    )}
                    <span className="font-serif text-2xl font-bold text-[#231812]">
                      {formatCurrency(activePrice)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#C85A32] py-3.5 font-semibold text-white transition-colors hover:bg-[#b34e28]"
                >
                  {justAdded ? (
                    <>
                      <Check className="h-5 w-5" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-5 w-5" />
                      <span>Add to Cart — {formatCurrency(activePrice)}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

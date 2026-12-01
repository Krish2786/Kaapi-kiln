'use client';

import { useId } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';

const CADENCE_OPTIONS = [
  'Every 2 Weeks',
  'Every 4 Weeks',
  'Every 6 Weeks',
] as const;

export interface SubscriptionToggleProps {
  isSubscription: boolean;
  onToggle: (val: boolean) => void;
  cadence: string;
  onCadenceChange: (val: string) => void;
  originalPrice: number;
  discountedPrice: number;
}

export default function SubscriptionToggle({
  isSubscription,
  onToggle,
  cadence,
  onCadenceChange,
  originalPrice,
  discountedPrice,
}: SubscriptionToggleProps) {
  const selectId = useId();
  const savings = Math.max(0, originalPrice - discountedPrice);

  return (
    <div>
      <div
        role="radiogroup"
        aria-label="Purchase frequency"
        className="grid grid-cols-2 gap-2"
      >
        <button
          type="button"
          role="radio"
          aria-checked={!isSubscription}
          onClick={() => onToggle(false)}
          className={`border-2 rounded-lg p-3 cursor-pointer text-left transition-all ${
            !isSubscription
              ? 'border-[#231812] bg-white'
              : 'border-[#E6DDD0] bg-white hover:border-[#231812]/40'
          }`}
        >
          <span className="block text-sm font-semibold text-[#231812]">
            One-Time
          </span>
          <span className="mt-1 block text-sm font-medium text-[#231812]">
            {formatCurrency(originalPrice)}
          </span>
        </button>

        <button
          type="button"
          role="radio"
          aria-checked={isSubscription}
          onClick={() => onToggle(true)}
          className={`border-2 rounded-lg p-3 cursor-pointer text-left transition-all ${
            isSubscription
              ? 'border-[#C85A32] bg-[#C85A32]/5'
              : 'border-[#E6DDD0] bg-white hover:border-[#C85A32]/40'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-1">
            <span className="text-sm font-semibold text-[#C85A32]">
              Subscribe &amp; Save
            </span>
            <span className="bg-[#5C7457] text-white text-xs px-2 py-0.5 rounded-full font-medium">
              Save 15%
            </span>
          </div>
          <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
            <span className="text-xs text-[#6B5B50] line-through">
              {formatCurrency(originalPrice)}
            </span>
            <span className="text-sm text-[#5C7457] font-semibold">
              {formatCurrency(discountedPrice)}
            </span>
          </div>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isSubscription && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pt-2 space-y-1.5">
              <label htmlFor={selectId} className="sr-only">
                Delivery cadence
              </label>
              <select
                id={selectId}
                value={cadence}
                onChange={(e) => onCadenceChange(e.target.value)}
                data-lenis-prevent
                className="w-full border border-border rounded-lg px-3 py-2 text-sm bg-card text-espresso focus:outline-none focus:border-terracotta"
              >
                {CADENCE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <p className="text-sage text-sm font-medium flex items-center gap-1.5">
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>You save {formatCurrency(savings)} per bag</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
'use client';

import { formatCurrency } from '@/lib/utils';

export type BagSize = '250g' | '500g' | '1kg';

const BAG_SIZES: BagSize[] = ['250g', '500g', '1kg'];

export interface BagSizeToggleProps {
  selectedSize: BagSize;
  onSelect: (size: BagSize) => void;
  prices: {
    '250g': number;
    '500g': number;
    '1kg': number;
  };
}

export default function BagSizeToggle({
  selectedSize,
  onSelect,
  prices,
}: BagSizeToggleProps) {
  return (
    <div role="group" aria-label="Select bag size" className="flex gap-1">
      {BAG_SIZES.map((size) => {
        const isSelected = selectedSize === size;

        return (
          <button
            key={size}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(size)}
            className={`px-3 py-2 rounded-lg text-center cursor-pointer transition-all flex-1 ${
              isSelected
                ? 'bg-espresso text-canvas'
                : 'bg-canvas border border-border text-espresso hover:border-espresso/40'
            }`}
          >
            <span className="block text-sm font-semibold">{size}</span>
            <span className="block text-xs text-current/70">
              {formatCurrency(prices[size])}
            </span>
          </button>
        );
      })}
    </div>
  );
}
'use client';

import { Minus, Plus, Trash2 } from 'lucide-react';
import {
  useCart,
  SUBSCRIPTION_DISCOUNT_RATE,
  type CartItem,
} from '@/context/CartContext';

interface CartLineItemProps {
  item: CartItem;
}

const GRIND_LABELS: Record<CartItem['grindSize'], string> = {
  'whole-bean': 'Whole Bean',
  'south-indian-filter': 'South Indian Filter',
  'french-press': 'French Press',
  espresso: 'Espresso',
};

const CADENCE_LABELS: Record<
  NonNullable<CartItem['subscriptionCadence']>,
  string
> = {
  'every-2-weeks': 'Every 2 Weeks',
  'every-4-weeks': 'Every 4 Weeks',
  'every-6-weeks': 'Every 6 Weeks',
};

export default function CartLineItem({ item }: CartLineItemProps) {
  const { updateQuantity, removeItem } = useCart();

  const originalLineTotal = Math.round(item.price * item.quantity);
  const discountedUnitPrice = item.isSubscription
    ? Math.round(item.price * (1 - SUBSCRIPTION_DISCOUNT_RATE))
    : item.price;
  const lineTotal = Math.round(discountedUnitPrice * item.quantity);
  const hasSubscriptionDiscount =
    item.isSubscription && originalLineTotal > lineTotal;

  const handleDecrement = () => {
    if (item.quantity <= 1) {
      removeItem(
        item.productId,
        item.grindSize,
        item.bagSize,
        item.isSubscription
      );
      return;
    }
    updateQuantity(
      item.productId,
      item.grindSize,
      item.bagSize,
      item.quantity - 1,
      item.isSubscription
    );
  };

  const handleIncrement = () => {
    updateQuantity(
      item.productId,
      item.grindSize,
      item.bagSize,
      item.quantity + 1,
      item.isSubscription
    );
  };

  const handleRemove = () => {
    removeItem(
      item.productId,
      item.grindSize,
      item.bagSize,
      item.isSubscription
    );
  };

  return (
    <div className="flex gap-3 p-3 border-b border-[#E6DDD0] last:border-0">
      <img
        src={item.imageSrc}
        alt={item.name}
        className="w-[60px] h-[60px] shrink-0 rounded-lg object-cover border border-[#E6DDD0]"
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium text-sm text-[#231812] leading-snug truncate">
            {item.name}
          </h3>
          <button
            type="button"
            onClick={handleRemove}
            aria-label={`Remove ${item.name} from cart`}
            className="text-[#6B5B50] hover:text-red-500 transition-colors shrink-0 p-0.5"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 mt-1.5 mb-2.5">
          <span className="bg-[#FAF6F0] text-[#6B5B50] text-xs px-2 py-0.5 rounded-full border border-[#E6DDD0]">
            {GRIND_LABELS[item.grindSize] ?? item.grindSize}
          </span>
          <span className="bg-[#FAF6F0] text-[#6B5B50] text-xs px-2 py-0.5 rounded-full border border-[#E6DDD0] font-mono">
            {item.bagSize}
          </span>
          {item.isSubscription && item.subscriptionCadence && (
            <span className="bg-[#C85A32]/10 text-[#C85A32] text-xs px-2 py-0.5 rounded-full font-medium">
              {CADENCE_LABELS[item.subscriptionCadence] ??
                item.subscriptionCadence}
            </span>
          )}
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDecrement}
              aria-label={`Decrease quantity of ${item.name}`}
              className="w-7 h-7 rounded-full border border-[#E6DDD0] flex items-center justify-center text-[#231812] hover:bg-[#FAF6F0] transition-colors"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono text-sm text-[#231812] min-w-[1.25rem] text-center">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={handleIncrement}
              aria-label={`Increase quantity of ${item.name}`}
              className="w-7 h-7 rounded-full border border-[#E6DDD0] flex items-center justify-center text-[#231812] hover:bg-[#FAF6F0] transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex items-baseline gap-1.5">
            {hasSubscriptionDiscount && (
              <span className="text-xs text-[#6B5B50] line-through font-mono">
                ₹{originalLineTotal.toLocaleString('en-IN')}
              </span>
            )}
            <span className="font-semibold text-sm text-[#231812] font-mono">
              ₹{lineTotal.toLocaleString('en-IN')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

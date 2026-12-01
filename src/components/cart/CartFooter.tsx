'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartFooter() {
  const { items, cartTotal, subscriptionSavings } = useCart();
  const [checkoutSubmitted, setCheckoutSubmitted] = useState(false);

  const isEmpty = items.length === 0;
  const subtotal = cartTotal + subscriptionSavings;

  const handleCheckout = () => {
    if (isEmpty) return;
    setCheckoutSubmitted(true);
  };

  return (
    <div className="border-t border-border p-4 space-y-3 bg-card">
      <div className="flex justify-between items-center text-sm text-[#6B5B50]">
        <span>Subtotal</span>
        <span className="font-mono text-[#231812]">
          ₹{subtotal.toLocaleString('en-IN')}
        </span>
      </div>

      {subscriptionSavings > 0 && (
        <div className="flex justify-between items-center text-sm text-[#5C7457]">
          <span>Subscription Savings</span>
          <span className="font-mono font-medium">
            -₹{subscriptionSavings.toLocaleString('en-IN')}
          </span>
        </div>
      )}

      <div className="flex justify-between items-center font-semibold text-lg text-[#231812] pt-1 border-t border-[#E6DDD0]/60">
        <span>Total</span>
        <span className="font-mono">₹{cartTotal.toLocaleString('en-IN')}</span>
      </div>

      {checkoutSubmitted && !isEmpty && (
        <div className="flex items-center gap-2 rounded-lg bg-[#5C7457]/10 px-3 py-2 text-xs text-[#5C7457] font-medium">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Roast reservation ready — continuing to checkout.</span>
        </div>
      )}

      <button
        type="button"
        disabled={isEmpty}
        onClick={handleCheckout}
        className={`w-full bg-[#C85A32] text-white py-4 rounded-lg font-semibold text-lg transition-colors mt-2 flex items-center justify-center gap-2 ${
          isEmpty
            ? 'opacity-50 cursor-not-allowed'
            : 'hover:bg-[#b34e28] cursor-pointer'
        }`}
      >
        <span>Proceed to Checkout</span>
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
}
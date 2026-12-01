'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import FreeShippingBar from './FreeShippingBar';
import CartLineItem from './CartLineItem';
import CartFooter from './CartFooter';

export default function CartDrawer() {
  const { isOpen, toggleCart, items, cartTotal } = useCart();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        toggleCart();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, toggleCart]);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="cart-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => toggleCart(false)}
          aria-hidden="true"
          className="fixed inset-0 z-50 bg-black/50"
        />
      )}

      {isOpen && (
        <motion.div
          key="cart-drawer"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 320 }}
          role="dialog"
          aria-modal="true"
          aria-label="Your Cart"
          data-lenis-prevent
          className="fixed right-0 top-0 h-full w-full max-w-md bg-card text-espresso shadow-2xl z-50 flex flex-col border-l border-border"
        >
          <div className="flex justify-between items-center p-4 border-b border-[#E6DDD0]">
            <div className="flex items-center gap-2.5">
              <h2 className="font-serif text-xl text-[#231812]">Your Cart</h2>
              {itemCount > 0 && (
                <span className="font-mono text-xs bg-[#FAF6F0] text-[#6B5B50] border border-[#E6DDD0] px-2 py-0.5 rounded-full">
                  {itemCount}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => toggleCart(false)}
              aria-label="Close cart"
              className="p-2 rounded-full text-[#6B5B50] hover:text-[#231812] hover:bg-[#FAF6F0] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            data-lenis-prevent
            className="flex-1 overflow-y-auto p-4 space-y-4 cart-scrollbar"
          >
            {items.length === 0 ? (
              <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center px-6 py-12">
                <div className="w-16 h-16 rounded-full bg-[#FAF6F0] border border-[#E6DDD0] flex items-center justify-center mb-4">
                  <ShoppingBag className="w-7 h-7 text-[#6B5B50]" />
                </div>
                <p className="font-serif text-lg text-[#231812] mb-1">
                  Your cart is empty
                </p>
                <p className="text-sm text-[#6B5B50] max-w-xs">
                  Add our small-batch South Indian filter blends or single-estate roasts to get started.
                </p>
              </div>
            ) : (
              <>
                <FreeShippingBar currentTotal={cartTotal} threshold={799} />
                <div>
                  {items.map((item) => (
                    <CartLineItem
                      key={`${item.productId}-${item.grindSize}-${item.bagSize}-${item.isSubscription ? 'sub' : 'once'}`}
                      item={item}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          <CartFooter />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
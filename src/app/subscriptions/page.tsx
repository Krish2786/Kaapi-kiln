'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calendar, Check, ChevronDown, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const FAQS = [
  {
    q: 'How does the 15% subscription discount work?',
    a: 'Every coffee bag on Kaapi & Kiln can be ordered on autopilot at 15% off the one-time price. Select "Subscribe & Save 15%" on any product card and pick Every 2, 4, or 6 Weeks.',
  },
  {
    q: 'Can I pause, skip, or cancel anytime?',
    a: 'Yes. You can skip a roast batch, swap your grind size or estate lot, or pause and cancel with zero lock-in fees.',
  },
  {
    q: 'When is my subscription coffee roasted and ground?',
    a: 'We roast your lot on the morning of dispatch and grind it within 2 hours of handing it to our courier partner.',
  },
  {
    q: 'Do subscriptions qualify for Free Express Shipping?',
    a: 'All orders above ₹799—whether one-time or subscription—automatically unlock Free Express Shipping across India.',
  },
];

export default function SubscriptionsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-canvas text-espresso py-16 lg:py-24 pb-28">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sage/15 px-3 py-1 font-mono text-xs font-semibold text-sage">
            <Sparkles className="h-3.5 w-3.5" />
            Save 15% on Every Bag
          </span>
          <h1 className="mt-4 font-serif text-4xl font-bold text-espresso lg:text-5xl">
            Freshly Ground, On Autopilot.
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-umber">
            Never run out of morning filter kaapi. Lock in 15% savings, choose
            your delivery cadence, and adjust or pause anytime.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              title: 'Every 2 Weeks',
              desc: 'Ideal for daily multi-cup households & espresso bars.',
            },
            {
              title: 'Every 4 Weeks',
              desc: 'Our most popular cadence for 250g–500g solo drinkers.',
            },
            {
              title: 'Every 6 Weeks',
              desc: 'Great for weekend pour-overs and 1kg stock-ups.',
            },
          ].map((tier) => (
            <div
              key={tier.title}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <Calendar className="h-5 w-5 text-terracotta" />
              <h2 className="mt-3 font-serif text-xl font-semibold text-espresso">
                {tier.title}
              </h2>
              <p className="mt-1.5 text-sm text-umber">{tier.desc}</p>
              <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-sage">
                <Check className="h-4 w-4" />
                <span>15% Off + Priority Roast Slot</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <h2 className="font-serif text-2xl font-bold text-espresso">
            Subscription FAQ
          </h2>
          <div className="mt-4 divide-y divide-border rounded-2xl border border-border bg-card">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={faq.q} className="p-5">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between text-left font-medium text-espresso"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-umber transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden pt-3 text-sm leading-relaxed text-umber"
                      >
                        {faq.a}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/#shop"
            className="inline-block rounded-lg bg-terracotta px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-[#b34e28]"
          >
            Build Your Coffee Box
          </Link>
        </div>
      </div>
    </div>
  );
}

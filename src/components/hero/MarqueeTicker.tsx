'use client';

const MARQUEE_ITEMS = [
  '100% Specialty Grade',
  'Ground Within 2 Hours of Dispatch',
  'Pause or Cancel Subscriptions Anytime',
  'Free Shipping Over ₹799',
  'Estate-Direct Sourcing',
  'Terracotta Kiln Roasted',
];

export default function MarqueeTicker() {
  return (
    <div
      className="w-full bg-[#231812] text-[#FAF6F0] py-3 overflow-hidden"
      aria-label="Kaapi & Kiln highlights"
    >
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        <span className="inline-flex items-center shrink-0 text-sm font-sans tracking-wide">
          {MARQUEE_ITEMS.map((item, index) => (
            <span key={`first-${index}`} className="whitespace-nowrap">
              {item}
              {' ✦ '}
            </span>
          ))}
        </span>
        <span
          aria-hidden="true"
          className="inline-flex items-center shrink-0 text-sm font-sans tracking-wide"
        >
          {MARQUEE_ITEMS.map((item, index) => (
            <span key={`second-${index}`} className="whitespace-nowrap">
              {item}
              {' ✦ '}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
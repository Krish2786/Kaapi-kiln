import Link from 'next/link';
import { Flame, Mountain, Sprout } from 'lucide-react';
import RoastToCupJourney from '@/components/story/RoastToCupJourney';

export const metadata = {
  title: 'Our Story | Kaapi & Kiln',
  description:
    'Bridging South Indian filter coffee heritage with modern third-wave specialty roasting in terracotta-lined drums.',
};

export default function OurStoryPage() {
  return (
    <div className="bg-canvas text-espresso py-16 lg:py-24 pb-28">
      <div className="mx-auto max-w-5xl px-4 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-widest text-terracotta">
          Heritage &amp; Craft
        </span>
        <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-espresso lg:text-6xl">
          Where Western Ghats estates meet terracotta-lined drums.
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-umber">
          Kaapi &amp; Kiln began with a simple frustration: traditional South Indian
          filter coffee was buried under mass-produced chicory blends, while
          third-wave specialty roasters rarely respected the brass-filter ritual.
          We built our roastery to honor both.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
              <Mountain className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-serif text-xl font-semibold text-espresso">
              Shade-Grown Estates
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-umber">
              We source 100% specialty-grade Arabica and washed Robusta directly
              from high-altitude estates in Chikmagalur, Shevaroy, and the Nilgiris.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
              <Flame className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-serif text-xl font-semibold text-espresso">
              Terracotta Kiln Roasting
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-umber">
              Our clay-lined roasting drums radiate gentle, even heat that
              caramelizes sugars slowly without scorching delicate aromatics.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
              <Sprout className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-serif text-xl font-semibold text-espresso">
              24-Hour Dispatch
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-umber">
              Every bag is roasted to order, rested just long enough for degassing,
              ground within 2 hours of dispatch, and shipped fresh.
            </p>
          </div>
        </div>

        <div className="mt-14">
          <RoastToCupJourney />
        </div>

        <div className="mt-14 rounded-2xl border border-border bg-card p-8 text-center">
          <h2 className="font-serif text-2xl font-bold text-espresso">
            Taste the difference of freshly roasted kaapi
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-umber">
            Explore our four signature single-estate and heritage filter roasts.
          </p>
          <Link
            href="/#shop"
            className="mt-6 inline-block rounded-lg bg-terracotta px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#b34e28]"
          >
            Explore Our Roasts
          </Link>
        </div>
      </div>
    </div>
  );
}

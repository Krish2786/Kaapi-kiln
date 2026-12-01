import Link from 'next/link';
import { Clock, Coffee, Droplets, Thermometer } from 'lucide-react';

export const metadata = {
  title: 'Brewing Guides | Kaapi & Kiln',
  description:
    'Dial in your South Indian Brass Filter, Pour Over, AeroPress, and French Press recipes.',
};

const GUIDES = [
  {
    title: 'South Indian Brass Filter',
    recommended: 'Malnad Heritage Blend · Shevaroy Monsoon Malabar',
    ratio: '18g coffee : 120ml water',
    temp: '92°C (just off boil)',
    time: '12–15 min drip',
    steps: [
      'Add 18g of South Indian Filter grind to the upper chamber and lightly level with the tamper—do not press hard.',
      'Pour 120ml of 92°C water in a slow circular motion and cover with the lid.',
      'Wait 12–15 minutes for a rich, syrupy decoction to collect below.',
      'Combine 45ml decoction with 120ml hot frothed milk and jaggery or raw sugar to taste.',
    ],
  },
  {
    title: 'V60 Pour Over',
    recommended: 'Bababudangiri Peaberry Reserve',
    ratio: '15g coffee : 250ml water',
    temp: '93°C',
    time: '2:45 – 3:00',
    steps: [
      'Rinse paper filter with hot water and discard rinse water.',
      'Add 15g medium-fine ground coffee and bloom with 45ml water for 35 seconds.',
      'Pour remaining water in two steady concentric spirals up to 250ml.',
      'Swirl gently and let drawdown finish by 3:00.',
    ],
  },
  {
    title: 'AeroPress (Inverted)',
    recommended: 'Nilgiri High-Grown Honey Process',
    ratio: '16g coffee : 220ml water',
    temp: '90°C',
    time: '2:00',
    steps: [
      'Set AeroPress inverted and add 16g medium-fine coffee.',
      'Pour 220ml water at 90°C and stir gently 4 times.',
      'Attach rinsed cap at 1:30, flip onto your mug, and press steadily for 30 seconds.',
    ],
  },
  {
    title: 'French Press',
    recommended: 'Bababudangiri Peaberry · Malnad Heritage',
    ratio: '24g coffee : 360ml water',
    temp: '94°C',
    time: '4:00',
    steps: [
      'Add 24g coarse French Press grind to the preheated carafe.',
      'Pour 360ml water, stir the crust at 1:00, and place lid on top.',
      'At 4:00, press plunger slowly and decant immediately so extraction stops.',
    ],
  },
];

export default function BrewingGuidesPage() {
  return (
    <div className="bg-canvas text-espresso py-16 lg:py-24 pb-28">
      <div className="mx-auto max-w-6xl px-4 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-widest text-terracotta">
            Dial It In
          </span>
          <h1 className="mt-2 font-serif text-4xl font-bold text-espresso lg:text-5xl">
            Brewing Guides
          </h1>
          <p className="mt-3 text-base text-umber">
            Tested recipes tailored for our Western Ghats roasts, whether you
            brew in a traditional brass davara-tumbler or a precision pour-over.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {GUIDES.map((guide) => (
            <article
              key={guide.title}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 lg:p-8"
            >
              <div>
                <h2 className="font-serif text-2xl font-bold text-espresso">
                  {guide.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-terracotta">
                  Best with: {guide.recommended}
                </p>

                <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl border border-border bg-canvas p-3 font-mono text-xs text-espresso">
                  <div className="flex items-center gap-1.5">
                    <Coffee className="h-3.5 w-3.5 text-terracotta shrink-0" />
                    <span>{guide.ratio}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Thermometer className="h-3.5 w-3.5 text-terracotta shrink-0" />
                    <span>{guide.temp}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-terracotta shrink-0" />
                    <span>{guide.time}</span>
                  </div>
                </div>

                <ol className="mt-5 space-y-2.5 text-sm leading-relaxed text-umber">
                  {guide.steps.map((step, index) => (
                    <li key={step} className="flex gap-2.5">
                      <span className="font-mono text-xs font-semibold text-terracotta">
                        0{index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 border-t border-border pt-4">
                <Link
                  href="/#shop"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:underline"
                >
                  <Droplets className="h-4 w-4" />
                  Shop recommended roasts
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';

const QUICK_LINKS = [
  { label: 'Shop All', href: '/shop' },
  { label: 'Subscriptions', href: '/subscriptions' },
  { label: 'Gift Cards', href: '/gift-cards' },
  { label: 'Wholesale', href: '/wholesale' },
] as const;

const SUPPORT_LINKS = [
  { label: 'Brewing Guides', href: '/brewing-guides' },
  { label: 'Grind Size Chart', href: '/grind-size-chart' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact Us', href: '/contact' },
] as const;

function InstagramIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#231812] px-4 py-16 text-[#FAF6F0] lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block font-serif text-2xl font-semibold tracking-tight text-[#FAF6F0]"
            >
              Kaapi &amp; Kiln
            </Link>
            <p className="font-sans text-sm leading-relaxed text-[#FAF6F0]/70">
              Small-batch South Indian filter blends and single-estate specialty coffee from Chikmagalur and the Nilgiris, roasted to order.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kaapi & Kiln on Instagram"
                className="text-[#FAF6F0]/70 transition-colors hover:text-[#FAF6F0]"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kaapi & Kiln on Twitter"
                className="text-[#FAF6F0]/70 transition-colors hover:text-[#FAF6F0]"
              >
                <TwitterIcon />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kaapi & Kiln on Facebook"
                className="text-[#FAF6F0]/70 transition-colors hover:text-[#FAF6F0]"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-lg font-medium text-[#FAF6F0]">Quick Links</h2>
            <ul className="mt-4 space-y-3 font-sans text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#FAF6F0]/70 transition-colors hover:text-[#FAF6F0]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-lg font-medium text-[#FAF6F0]">Brewing Support</h2>
            <ul className="mt-4 space-y-3 font-sans text-sm">
              {SUPPORT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#FAF6F0]/70 transition-colors hover:text-[#FAF6F0]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-lg font-medium text-[#FAF6F0]">Stay Fresh</h2>
            <p className="mt-4 font-sans text-sm leading-relaxed text-[#FAF6F0]/70">
              First dibs on micro-lot harvests, roast schedules, and South Indian filter rituals.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                required
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="you@example.com"
                className="w-full rounded-md border border-[#FAF6F0]/20 bg-[#FAF6F0]/10 px-3.5 py-2.5 font-sans text-sm text-[#FAF6F0] placeholder-[#FAF6F0]/50 focus:border-[#C85A32] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-md bg-[#C85A32] px-4 py-2.5 font-sans text-sm font-semibold text-white transition-colors hover:bg-[#B24D28] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF6F0]"
              >
                Subscribe
              </button>
            </form>
            {subscribed && (
              <p className="mt-2 font-sans text-xs text-[#5C7457]">
                You&apos;re on the roast list. Fresh drops coming soon.
              </p>
            )}
          </div>
        </div>

        <div className="mt-14 border-t border-[#FAF6F0]/15 pt-8 text-center font-sans text-sm text-[#FAF6F0]/70 md:flex md:items-center md:justify-between md:text-left">
          <p>© 2024 Kaapi &amp; Kiln. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Roasted fresh in Bengaluru, India.</p>
        </div>
      </div>
    </footer>
  );
}
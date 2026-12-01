const GRIND_TOOLTIPS: Record<string, string> = {
  'Whole Bean': 'Unground beans for maximum freshness. Grind just before brewing.',
  'South Indian Filter': 'Fine-medium grind, ideal for traditional brass drip filters.',
  'French Press': 'Coarse grind for full-bodied immersion brewing.',
  'Espresso': 'Extra-fine grind for high-pressure espresso machines.',
};

/**
 * Formats a numeric amount as Indian Rupees (e.g. "₹440", "₹1,580").
 */
export function formatCurrency(amount: number): string {
  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.abs(amount));
  const numericPart = formatted.replace(/₹/g, '').trim();
  return amount < 0 ? `-₹${numericPart}` : `₹${numericPart}`;
}

/**
 * Calculates the subscription price with a 15% discount applied.
 */
export function calculateSubscriptionPrice(price: number): number {
  return Math.round(price * 0.85);
}

/**
 * Calculates the savings amount for a subscription purchase.
 */
export function calculateSavings(price: number): number {
  return price - calculateSubscriptionPrice(price);
}

/**
 * Returns a brief brewing guidance tooltip for a given grind size.
 */
export function getGrindTooltip(grind: string): string {
  return GRIND_TOOLTIPS[grind] ?? '';
}

/**
 * Conditionally joins class names, filtering out falsy values.
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
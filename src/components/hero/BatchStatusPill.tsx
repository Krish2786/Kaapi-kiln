'use client';

export default function BatchStatusPill() {
  return (
    <div className="inline-flex items-center gap-2 bg-card/85 border border-border px-4 py-2 rounded-full mt-4 backdrop-blur-sm shadow-xs">
      <span
        className="w-2 h-2 rounded-full bg-sage animate-pulse"
        aria-hidden="true"
      />
      <span className="text-sm font-mono text-umber">
        Next Roast Batch: Tomorrow, 7:00 AM
      </span>
    </div>
  );
}

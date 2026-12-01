'use client';

import { motion } from 'framer-motion';

interface FreeShippingBarProps {
  currentTotal: number;
  threshold?: number;
}

export default function FreeShippingBar({
  currentTotal,
  threshold = 799,
}: FreeShippingBarProps) {
  const safeThreshold = threshold > 0 ? threshold : 799;
  const progress = Math.min(
    100,
    Math.max(0, (currentTotal / safeThreshold) * 100)
  );
  const remaining = Math.max(0, Math.ceil(safeThreshold - currentTotal));
  const isUnlocked = currentTotal >= safeThreshold;

  return (
    <div className="mb-4 p-3 bg-[#FAF6F0] rounded-lg border border-[#E6DDD0]">
      <p
        className={
          isUnlocked
            ? 'text-sm text-[#5C7457] font-semibold mb-2'
            : 'text-sm text-[#6B5B50] mb-2'
        }
      >
        {isUnlocked
          ? "🎉 You've unlocked Free Express Shipping!"
          : `Add ₹${remaining} more to unlock Free Express Shipping`}
      </p>
      <div
        className="w-full bg-[#E6DDD0] rounded-full h-2.5 overflow-hidden"
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Free express shipping progress"
      >
        <motion.div
          className={`h-full rounded-full ${
            isUnlocked ? 'bg-[#5C7457]' : 'bg-[#C85A32]'
          }`}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
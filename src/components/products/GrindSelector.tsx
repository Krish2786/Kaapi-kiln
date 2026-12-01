'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { getGrindTooltip } from '@/lib/utils';

const GRIND_OPTIONS = [
  'Whole Bean',
  'South Indian Filter',
  'French Press',
  'Espresso',
] as const;

export interface GrindSelectorProps {
  selectedGrind: string;
  onSelect: (grind: string) => void;
}

export default function GrindSelector({
  selectedGrind,
  onSelect,
}: GrindSelectorProps) {
  const tooltip = selectedGrind ? getGrindTooltip(selectedGrind) : '';

  return (
    <div>
      <div
        role="group"
        aria-label="Select grind size"
        className="flex flex-wrap gap-1.5"
      >
        {GRIND_OPTIONS.map((grind) => {
          const isSelected = selectedGrind === grind;

          return (
            <button
              key={grind}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(grind)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all ${
                isSelected
                  ? 'bg-terracotta text-white'
                  : 'bg-canvas border border-border text-umber hover:border-terracotta'
              }`}
            >
              {grind}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {tooltip && (
          <motion.p
            key={selectedGrind}
            initial={{ opacity: 0, y: -2 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -2 }}
            transition={{ duration: 0.15 }}
            className="text-xs text-umber italic mt-1"
          >
            {tooltip}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
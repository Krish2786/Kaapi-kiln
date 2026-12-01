'use client';

import { motion } from 'framer-motion';

const SHADING_HATCHES = [
  // Main peak right-face diagonal pencil hatching
  { d: 'M 176 34 L 194 52', delay: 1.05 },
  { d: 'M 180 44 L 204 68', delay: 1.1 },
  { d: 'M 184 54 L 214 84', delay: 1.15 },
  { d: 'M 190 66 L 222 98', delay: 1.2 },
  { d: 'M 196 78 L 228 110', delay: 1.25 },
  { d: 'M 204 92 L 234 122', delay: 1.3 },
  // Secondary left peak right-face hatching
  { d: 'M 88 64 L 104 80', delay: 1.22 },
  { d: 'M 92 74 L 112 94', delay: 1.27 },
  { d: 'M 96 84 L 118 106', delay: 1.32 },
  // Right spur shadow hatching
  { d: 'M 262 72 L 278 88', delay: 1.28 },
  { d: 'M 266 82 L 288 104', delay: 1.33 },
  { d: 'M 272 94 L 296 118', delay: 1.38 },
];

export default function MountainElevationBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, scale: 1.015 }}
      className="hero-float-badge-1 w-[310px] sm:w-[350px] overflow-hidden rounded-2xl border border-border bg-card/85 p-4 shadow-xl backdrop-blur-md"
    >
      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-border/70 bg-canvas/85">
        <svg
          viewBox="0 0 340 170"
          className="h-full w-full text-espresso"
          role="img"
          aria-label="Stylized pencil drawing of the Western Ghats mountain range at 1,450 meters elevation"
        >
          <defs>
            {/* Subtle graphite pencil tooth filter */}
            <filter id="pencil-grain" x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.65"
                numOctaves="2"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="1.15"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>

          {/* Stylized editorial sun / sky arc in fine dashed pencil */}
          <motion.circle
            cx="248"
            cy="46"
            r="22"
            fill="none"
            stroke="#C85A32"
            strokeWidth="1.1"
            strokeDasharray="3 4"
            initial={{ pathLength: 0, opacity: 0, rotate: -25 }}
            animate={{ pathLength: 1, opacity: 0.75, rotate: 0 }}
            transition={{ duration: 1.3, delay: 0.45, ease: 'easeOut' }}
            style={{ transformOrigin: '248px 46px' }}
          />
          <motion.circle
            cx="248"
            cy="46"
            r="14"
            fill="#C85A32"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.14 }}
            transition={{ duration: 0.9, delay: 0.55 }}
          />

          <g filter="url(#pencil-grain)" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Distant soft horizon ridgeline */}
            <motion.path
              d="M 8 118 Q 48 86 86 102 T 156 80 T 236 96 T 332 78"
              stroke="currentColor"
              strokeOpacity="0.32"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Secondary left mountain spur */}
            <motion.path
              d="M 14 142 L 54 92 L 72 78 L 88 62 L 106 82 L 134 114"
              stroke="currentColor"
              strokeOpacity="0.72"
              strokeWidth="1.35"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.15, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Left peak internal ridge crease */}
            <motion.path
              d="M 88 62 L 82 88 L 94 112"
              stroke="currentColor"
              strokeOpacity="0.5"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.9, ease: 'easeOut' }}
            />

            {/* Main Western Ghats summit contour (1,450m) */}
            <motion.path
              d="M 96 144 L 132 94 L 154 68 L 176 32 L 202 64 L 228 104 L 256 134"
              stroke="currentColor"
              strokeWidth="1.75"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.35, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Main peak internal spine & crag lines */}
            <motion.path
              d="M 176 32 L 170 66 L 182 96 L 174 134"
              stroke="currentColor"
              strokeOpacity="0.65"
              strokeWidth="1.2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.95, ease: 'easeOut' }}
            />
            <motion.path
              d="M 154 68 L 164 84 L 148 108"
              stroke="currentColor"
              strokeOpacity="0.4"
              strokeWidth="0.95"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 1.05, ease: 'easeOut' }}
            />

            {/* Right shoulder ridge */}
            <motion.path
              d="M 224 98 L 246 82 L 262 70 L 286 96 L 326 136"
              stroke="currentColor"
              strokeOpacity="0.78"
              strokeWidth="1.4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M 262 70 L 258 96 L 268 120"
              stroke="currentColor"
              strokeOpacity="0.48"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.75, delay: 1.0, ease: 'easeOut' }}
            />

            {/* Stylized diagonal pencil cross-hatching on shadowed slopes */}
            {SHADING_HATCHES.map((hatch, i) => (
              <motion.path
                key={i}
                d={hatch.d}
                stroke="currentColor"
                strokeOpacity="0.38"
                strokeWidth="0.9"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.35, delay: hatch.delay, ease: 'easeOut' }}
              />
            ))}

            {/* Foothill valley contour & subtle mist strokes */}
            <motion.path
              d="M 16 146 Q 94 134 172 146 T 326 142"
              stroke="currentColor"
              strokeOpacity="0.55"
              strokeWidth="1.15"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.1, delay: 1.1, ease: 'easeOut' }}
            />
            <motion.path
              d="M 48 156 Q 140 148 232 156"
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeWidth="0.9"
              animate={{ x: [-5, 5, -5] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </g>

          {/* Terracotta summit elevation pin & dashed leader line */}
          <motion.line
            x1="176"
            y1="32"
            x2="176"
            y2="14"
            stroke="#C85A32"
            strokeWidth="1.2"
            strokeDasharray="2 2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.45, delay: 1.45, ease: 'easeOut' }}
          />
          <motion.circle
            cx="176"
            cy="32"
            r="6.5"
            fill="#C85A32"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [1, 1.75, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ duration: 2.4, delay: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="176"
            cy="32"
            r="2.8"
            fill="#FAF6F0"
            stroke="#C85A32"
            strokeWidth="1.6"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, delay: 1.45, ease: 'backOut' }}
          />
          <motion.text
            x="184"
            y="18"
            fill="#C85A32"
            className="font-mono text-[10px] font-semibold"
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 1.55 }}
          >
            1,450m
          </motion.text>
        </svg>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 px-0.5 font-mono text-xs">
        <span className="font-semibold text-terracotta">1,450m Elevation</span>
        <span className="text-umber">Western Ghats</span>
      </div>
    </motion.div>
  );
}

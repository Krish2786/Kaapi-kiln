'use client';

import React from 'react';
import { motion } from 'framer-motion';

export interface FlavorScores {
  body: number;
  acidity: number;
  sweetness: number;
  roastIntensity: number;
}

export interface FlavorRadarProps {
  scores: FlavorScores;
  size?: 'sm' | 'lg';
  className?: string;
}

interface AxisPoint {
  x: number;
  y: number;
}

const GUIDE_LEVELS = [1, 2, 3, 4, 5] as const;
const MAX_SCORE = 5;

function clampScore(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(MAX_SCORE, value));
}

function getDiamondPoints(center: number, radius: number): AxisPoint[] {
  return [
    { x: center, y: center - radius }, // 0° (top) - Body
    { x: center + radius, y: center }, // 90° (right) - Acidity
    { x: center, y: center + radius }, // 180° (bottom) - Sweetness
    { x: center - radius, y: center }, // 270° (left) - Roast Intensity
  ];
}

function formatPolygonPoints(points: AxisPoint[]): string {
  return points.map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ');
}

export function calculateRadarPolygonPoints(
  scores: FlavorScores,
  center: number,
  maxRadius: number
): AxisPoint[] {
  const normalized = [
    clampScore(scores.body) / MAX_SCORE,
    clampScore(scores.acidity) / MAX_SCORE,
    clampScore(scores.sweetness) / MAX_SCORE,
    clampScore(scores.roastIntensity) / MAX_SCORE,
  ];

  const directions: Array<[number, number]> = [
    [0, -1], // 0° top: Body
    [1, 0],  // 90° right: Acidity
    [0, 1],  // 180° bottom: Sweetness
    [-1, 0], // 270° left: Roast Intensity
  ];

  return normalized.map((ratio, index) => {
    const [dx, dy] = directions[index];
    const r = ratio * maxRadius;
    return {
      x: center + dx * r,
      y: center + dy * r,
    };
  });
}

export default function FlavorRadar({
  scores,
  size = 'sm',
  className = '',
}: FlavorRadarProps) {
  const isLarge = size === 'lg';
  const viewBoxSize = isLarge ? 200 : 100;
  const center = viewBoxSize / 2;
  const maxRadius = isLarge ? 50 : 40;

  const outerVertices = getDiamondPoints(center, maxRadius);
  const dataPoints = calculateRadarPolygonPoints(scores, center, maxRadius);
  const dotRadius = isLarge ? 3.5 : 2.5;
  const labelOffset = 8;

  const ariaLabel = `Flavor profile: Body ${scores.body} of 5, Acidity ${scores.acidity} of 5, Sweetness ${scores.sweetness} of 5, Roast Intensity ${scores.roastIntensity} of 5`;

  return (
    <div
      className={`flex w-full items-center justify-center ${className}`.trim()}
    >
      <svg
        viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
        role="img"
        aria-label={ariaLabel}
        className={
          isLarge
            ? 'h-auto w-full max-w-[200px] overflow-visible'
            : 'h-auto w-full max-w-[100px]'
        }
      >
        {/* 5 concentric diamond guide polygons */}
        {GUIDE_LEVELS.map((level) => {
          const radius = (level / MAX_SCORE) * maxRadius;
          const points = formatPolygonPoints(getDiamondPoints(center, radius));
          return (
            <polygon
              key={level}
              points={points}
              fill="none"
              stroke="#E6DDD0"
              strokeOpacity={0.3}
              strokeWidth={1}
            />
          );
        })}

        {/* 4 axis lines from center to each vertex */}
        {outerVertices.map((vertex, index) => (
          <line
            key={index}
            x1={center}
            y1={center}
            x2={vertex.x}
            y2={vertex.y}
            stroke="#E6DDD0"
            strokeWidth={1}
          />
        ))}

        {/* Animated data polygon & vertex dots */}
        <motion.g
          initial={{ scale: 0.45, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: `${center}px ${center}px` }}
        >
          <polygon
            points={formatPolygonPoints(dataPoints)}
            fill="#C85A32"
            fillOpacity={0.22}
            stroke="#C85A32"
            strokeWidth={2}
            strokeLinejoin="round"
          />

          {dataPoints.map((point, index) => (
            <circle
              key={index}
              cx={point.x}
              cy={point.y}
              r={dotRadius}
              fill="#C85A32"
            />
          ))}
        </motion.g>

        {/* Axis labels (lg only) */}
        {isLarge && (
          <g className="font-sans text-xs text-[#6B5B50]" fill="#6B5B50">
            <text
              x={center}
              y={center - maxRadius - labelOffset}
              textAnchor="middle"
              dominantBaseline="auto"
            >
              Body
            </text>
            <text
              x={center + maxRadius + labelOffset}
              y={center}
              textAnchor="start"
              dominantBaseline="middle"
            >
              Acidity
            </text>
            <text
              x={center}
              y={center + maxRadius + labelOffset}
              textAnchor="middle"
              dominantBaseline="hanging"
            >
              Sweetness
            </text>
            <text
              x={center - maxRadius - labelOffset}
              y={center}
              textAnchor="end"
              dominantBaseline="middle"
            >
              Roast
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
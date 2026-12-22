import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface OpticalStarRatingProps {
  value: number;
  onChange: (rating: number) => void;
}

const RATING_LABELS: Record<number, { title: string; code: string }> = {
  1: { title: 'Needs Calibration', code: 'IDX 01 // SUBOPTIMAL' },
  2: { title: 'Functional', code: 'IDX 02 // BASELINE' },
  3: { title: 'Proficient', code: 'IDX 03 // RELIABLE' },
  4: { title: 'Exceptional', code: 'IDX 04 // HIGH-PRECISION' },
  5: { title: 'Clinical Benchmark', code: 'IDX 05 // OPTIMAL CLARITY' },
};

export const OpticalStarRating: React.FC<OpticalStarRatingProps> = ({
  value,
  onChange,
}) => {
  const [hovered, setHovered] = useState<number>(0);
  const [pulseKey, setPulseKey] = useState<number>(0);
  const shouldReduceMotion = useReducedMotion();

  const activeLevel = hovered || value;

  const handleSelect = (star: number) => {
    onChange(star);
    setPulseKey((prev) => prev + 1);
  };

  const handleKeyDown = (e: React.KeyboardEvent, star: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      handleSelect(Math.min(5, (value || star) + 1));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      handleSelect(Math.max(1, (value || star) - 1));
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div
        role="radiogroup"
        aria-label="Overall CYTO-VISION rating"
        className="flex items-center gap-2 sm:gap-4"
        onMouseLeave={() => setHovered(0)}
      >
        {[1, 2, 3, 4, 5].map((star, index) => {
          const isLit = star <= activeLevel;
          const isSelectedTarget = star === value;

          return (
            <motion.button
              key={star}
              type="button"
              role="radio"
              aria-checked={value === star}
              aria-label={`Rate ${star} out of 5 stars: ${RATING_LABELS[star].title}`}
              onClick={() => handleSelect(star)}
              onMouseEnter={() => setHovered(star)}
              onKeyDown={(e) => handleKeyDown(e, star)}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: shouldReduceMotion ? 0 : index * 0.045,
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.06 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
              className="group relative flex h-14 w-14 items-center justify-center rounded-xl border border-transparent transition-colors focus-visible:border-cyan-400/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 sm:h-16 sm:w-16"
            >
              {isSelectedTarget && !shouldReduceMotion && (
                <motion.span
                  key={`pulse-${pulseKey}-${star}`}
                  initial={{ scale: 0.65, opacity: 0.7 }}
                  animate={{ scale: 1.55, opacity: 0 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className="pointer-events-none absolute inset-1 rounded-full border border-cyan-400/70"
                />
              )}

              <motion.span
                animate={{
                  opacity: isLit ? 0.28 : 0,
                  scale: isLit ? 1 : 0.7,
                }}
                transition={{ duration: 0.22 }}
                className="pointer-events-none absolute inset-2 rounded-full bg-cyan-400 blur-md"
              />

              <motion.svg
                viewBox="0 0 24 24"
                className="relative h-8 w-8 sm:h-9 sm:w-9"
                animate={{
                  scale: isLit ? 1.06 : 0.96,
                  rotate:
                    isSelectedTarget && !shouldReduceMotion ? [0, -6, 0] : 0,
                }}
                transition={{ type: 'spring', stiffness: 380, damping: 20 }}
              >
                <path
                  d="M12 2.4L14.85 8.18L21.22 9.1L16.61 13.59L17.7 19.94L12 16.94L6.3 19.94L7.39 13.59L2.78 9.1L9.15 8.18L12 2.4Z"
                  fill={isLit ? 'rgba(34, 211, 238, 0.22)' : 'transparent'}
                  stroke={isLit ? '#22D3EE' : 'rgba(148, 163, 184, 0.42)'}
                  strokeWidth={isLit ? 1.65 : 1.35}
                  strokeLinejoin="round"
                />
                {isLit && <circle cx="12" cy="11.8" r="1.4" fill="#A5F3FC" />}
              </motion.svg>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-5 flex h-12 flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {activeLevel > 0 ? (
            <motion.div
              key={activeLevel}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center text-center"
            >
              <span className="font-display text-base font-medium tracking-wide text-cyan-200">
                {RATING_LABELS[activeLevel].title}
              </span>
              <span className="font-mono-tech mt-0.5 text-[10px] tracking-[0.2em] text-cyan-400/65">
                {RATING_LABELS[activeLevel].code}
              </span>
            </motion.div>
          ) : (
            <motion.span
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-slate-400"
            >
              Select an optical rating node
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CYTO_FEATURES } from './FeatureSelector';
import { MagneticButton } from './MagneticButton';

interface SuccessSequenceProps {
  rating: number;
  selectedFeatures: string[];
  comment: string;
  reviewerName: string;
  completionSeconds: number;
  onReset: () => void;
}

export const SuccessSequence: React.FC<SuccessSequenceProps> = ({
  rating,
  selectedFeatures,
  comment,
  reviewerName,
  completionSeconds,
  onReset,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const featureLabels = CYTO_FEATURES.filter((f) =>
    selectedFeatures.includes(f.id)
  ).map((f) => f.label);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center py-4 text-center"
    >
      <div className="relative mb-6 flex h-24 w-24 items-center justify-center">
        {!shouldReduceMotion && (
          <motion.div
            initial={{ scale: 0.5, opacity: 0.7 }}
            animate={{ scale: 1.85, opacity: 0 }}
            transition={{ duration: 1.15, ease: 'easeOut' }}
            className="absolute inset-2 rounded-full border border-cyan-400/60"
          />
        )}
        <div className="absolute inset-2 rounded-full bg-cyan-400/10 blur-md" />
        <svg viewBox="0 0 80 80" className="relative h-20 w-20" fill="none">
          <motion.circle
            cx="40"
            cy="40"
            r="35"
            stroke="#22D3EE"
            strokeWidth="1.5"
            initial={{ pathLength: 0, rotate: -90 }}
            animate={{ pathLength: 1, rotate: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: '40px 40px' }}
          />
          <motion.path
            d="M26 41L35.5 50.5L54 31"
            stroke="#A5F3FC"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, delay: 0.35, ease: 'easeOut' }}
          />
        </svg>
      </div>

      <motion.span
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="font-mono-tech rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-cyan-300"
      >
        Telemetry Logged • {completionSeconds}s Completion
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.32 }}
        className="font-display mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
      >
        Thank you{reviewerName.trim() ? `, ${reviewerName.trim()}` : ''}.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-2 max-w-md text-sm leading-relaxed text-slate-300"
      >
        Your CYTO-VISION review has been recorded and synchronized with our
        product engineering team.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.48 }}
        className="mt-7 w-full rounded-xl border border-slate-700/60 bg-slate-900/60 p-4 text-left"
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-slate-400">
            Optical Score
          </span>
          <span className="font-display text-sm font-semibold text-cyan-300">
            {rating}.0 / 5.0 ★
          </span>
        </div>

        {featureLabels.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {featureLabels.map((label) => (
              <span
                key={label}
                className="rounded-md border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1 text-xs text-cyan-200"
              >
                {label}
              </span>
            ))}
          </div>
        )}

        {comment.trim() && (
          <p className="mt-3 border-t border-slate-800 pt-3 text-xs italic leading-relaxed text-slate-300">
            “{comment.trim()}”
          </p>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-7"
      >
        <MagneticButton variant="ghost" onClick={onReset}>
          Submit Another Review
        </MagneticButton>
      </motion.div>
    </motion.div>
  );
};

import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface CinematicIntroProps {
  onComplete: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const BRAND_LETTERS = 'CYTO-VISION'.split('');

export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  onComplete,
}) => {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const duration = shouldReduceMotion ? 600 : 2300;
    const timer = window.setTimeout(onComplete, duration);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onComplete();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onComplete, shouldReduceMotion]);

  return (
    <motion.section
      key="cinematic-intro"
      aria-label="CYTO-VISION Introduction"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: shouldReduceMotion ? 1 : 1.03,
        filter: shouldReduceMotion ? 'none' : 'blur(6px)',
      }}
      transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center px-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: EASE_OUT_EXPO }}
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-cyan-500/15 blur-[80px]"
      />

      <div className="relative mb-8 flex h-24 w-24 items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className="h-full w-full overflow-visible"
          fill="none"
        >
          <motion.circle
            cx="50"
            cy="50"
            r="44"
            stroke="rgba(34, 211, 238, 0.35)"
            strokeWidth="1"
            initial={{ pathLength: 0, rotate: -90 }}
            animate={{ pathLength: 1, rotate: 0 }}
            transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
            style={{ transformOrigin: '50px 50px' }}
          />
          <motion.circle
            cx="50"
            cy="50"
            r="26"
            stroke="#22D3EE"
            strokeWidth="1.5"
            initial={{ pathLength: 0, opacity: 0.2 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.95, delay: 0.18, ease: EASE_OUT_EXPO }}
          />
          <motion.path
            d="M50 2V12 M50 88V98 M2 50H12 M88 50H98"
            stroke="#67E8F9"
            strokeWidth="1.4"
            strokeLinecap="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          />
          <motion.circle
            cx="50"
            cy="50"
            r="5"
            fill="#22D3EE"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 18,
              delay: 0.4,
            }}
          />
        </svg>
      </div>

      <div className="flex items-center overflow-hidden">
        {BRAND_LETTERS.map((char, index) => (
          <motion.span
            key={`${char}-${index}`}
            initial={
              shouldReduceMotion ? { opacity: 0 } : { y: 26, opacity: 0 }
            }
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.55,
              delay: shouldReduceMotion ? 0 : 0.35 + index * 0.032,
              ease: EASE_OUT_EXPO,
            }}
            className={`font-display text-2xl font-semibold tracking-[0.26em] sm:text-4xl ${
              char === '-' ? 'mx-1 text-cyan-400' : 'text-slate-100'
            }`}
          >
            {char}
          </motion.span>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: shouldReduceMotion ? 0.1 : 0.9 }}
        className="font-mono-tech mt-3 text-[11px] uppercase tracking-[0.28em] text-cyan-300/75"
      >
        Experience Verification Protocol
      </motion.p>

      <div className="mt-8 h-[1px] w-44 overflow-hidden bg-slate-800">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0.5 : 2.1,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: 'left' }}
          className="h-full w-full bg-gradient-to-r from-cyan-500/40 via-cyan-300 to-cyan-400"
        />
      </div>

      <motion.button
        type="button"
        onClick={onComplete}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="font-mono-tech mt-10 rounded-full border border-slate-700/70 bg-slate-900/60 px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-slate-300 backdrop-blur-md transition hover:border-cyan-400/50 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      >
        Skip Intro →
      </motion.button>
    </motion.section>
  );
};

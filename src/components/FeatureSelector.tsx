import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface FeatureItem {
  id: string;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
}

export const CYTO_FEATURES: FeatureItem[] = [
  {
    id: 'optical-clarity',
    label: 'Optical Clarity',
    sublabel: 'Crisp banding & signal definition',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'workflow-speed',
    label: 'Workflow Speed',
    sublabel: 'Rapid slide-to-report turnaround',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 3L4 14h7l-1 7 9-11h-7l1-7z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'auto-capture',
    label: 'Automated Capture',
    sublabel: 'Precision metaphase detection',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" strokeLinecap="round" />
        <circle cx="12" cy="12" r="3.5" />
      </svg>
    ),
  },
  {
    id: 'intuitive-ui',
    label: 'Intuitive Interface',
    sublabel: 'Effortless daily case navigation',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="14" rx="2" />
        <path d="M7 9h4M7 13h10" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'fish-precision',
    label: 'FISH & Karyotyping',
    sublabel: 'Consistent signal scoring',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M7 4c3 4 7 12 10 16M17 4c-3 4-7 12-10 16" strokeLinecap="round" />
        <path d="M8.5 8h7M8.5 16h7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'remote-review',
    label: 'Remote Review',
    sublabel: 'Seamless multi-site oversight',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="6" cy="12" r="2.5" />
        <circle cx="18" cy="6" r="2.5" />
        <circle cx="18" cy="18" r="2.5" />
        <path d="M8.3 10.9l7.4-3.8M8.3 13.1l7.4 3.8" />
      </svg>
    ),
  },
];

interface FeatureSelectorProps {
  selected: string[];
  onToggle: (id: string) => void;
}

export const FeatureSelector: React.FC<FeatureSelectorProps> = ({
  selected,
  onToggle,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
      {CYTO_FEATURES.map((item, idx) => {
        const isSelected = selected.includes(item.id);

        return (
          <motion.button
            key={item.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onToggle(item.id)}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: shouldReduceMotion ? 0 : idx * 0.04 }}
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            className={`group relative flex items-start gap-3.5 overflow-hidden rounded-xl border p-3.5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              isSelected
                ? 'border-cyan-400/70 bg-cyan-500/[0.09] shadow-[0_0_24px_-6px_rgba(34,211,238,0.35)]'
                : 'border-slate-700/60 bg-slate-900/45 hover:border-slate-500/70 hover:bg-slate-800/45'
            }`}
          >
            {isSelected && (
              <motion.span
                layoutId={`fiducial-${item.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="pointer-events-none absolute inset-0"
              >
                <span className="absolute left-0 top-0 h-2 w-2 border-l-2 border-t-2 border-cyan-300" />
                <span className="absolute bottom-0 right-0 h-2 w-2 border-b-2 border-r-2 border-cyan-300" />
              </motion.span>
            )}

            <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
              isSelected ? 'border-cyan-400/50 bg-cyan-400/15 text-cyan-300' : 'border-slate-700/70 bg-slate-800/60 text-slate-400 group-hover:text-slate-200'
            }`}>
              {item.icon}
            </div>

            <div className="min-w-0 flex-1 pr-5">
              <div className={`font-display text-sm font-medium transition-colors ${isSelected ? 'text-cyan-100' : 'text-slate-200'}`}>
                {item.label}
              </div>
              <div className="mt-0.5 text-xs leading-snug text-slate-400">{item.sublabel}</div>
            </div>

            <div className={`absolute right-3.5 top-3.5 flex h-4 w-4 items-center justify-center rounded-full border transition-all ${
              isSelected ? 'border-cyan-300 bg-cyan-400 text-slate-950' : 'border-slate-600 bg-transparent'
            }`}>
              {isSelected && (
                <motion.svg
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                  viewBox="0 0 12 12"
                  className="h-2.5 w-2.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M2.5 6.2L4.8 8.5L9.5 3.5" strokeLinecap="round" strokeLinejoin="round" />
                </motion.svg>
              )}
            </div>
          </motion.button>
        );
      })}
    </div>
  );
};

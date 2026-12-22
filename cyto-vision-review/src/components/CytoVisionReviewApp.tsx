import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ScientificBackdrop } from './ScientificBackdrop';
import { CinematicIntro } from './CinematicIntro';
import { OpticalStarRating } from './OpticalStarRating';
import { FeatureSelector } from './FeatureSelector';
import { MagneticButton } from './MagneticButton';
import { SuccessSequence } from './SuccessSequence';

type StepIndex = 0 | 1 | 2;

const QUICK_CHIPS = [
  'Crystal-clear optics',
  'Zero friction workflow',
  'Saved hours weekly',
  'Responsive support',
];

const STEP_META = [
  { code: '01 / RATING', est: '~15s left' },
  { code: '02 / HIGHLIGHTS', est: '~8s left' },
  { code: '03 / REFLECTION', est: 'Final step' },
];

export const CytoVisionReviewApp: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [step, setStep] = useState<StepIndex>(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [rating, setRating] = useState<number>(0);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [comment, setComment] = useState<string>('');
  const [reviewerName, setReviewerName] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [completionSeconds, setCompletionSeconds] = useState<number>(18);

  const startTimeRef = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const handleIntroComplete = () => {
    setShowIntro(false);
    if (!startTimeRef.current) {
      startTimeRef.current = Date.now();
    }
  };

  const goToStep = (next: StepIndex) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
  };

  const handleRatingSelect = (val: number) => {
    if (!startTimeRef.current) startTimeRef.current = Date.now();
    setRating(val);
  };

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const appendChip = (chip: string) => {
    setComment((prev) => {
      if (prev.toLowerCase().includes(chip.toLowerCase())) return prev;
      return prev.trim() ? `${prev.trim()} • ${chip}` : chip;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating || isSubmitting) return;

    setIsSubmitting(true);

    // Replace with your API endpoint when integrating a backend:
    // await fetch('/api/reviews', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ rating, selectedFeatures, comment, reviewerName }),
    // });
    await new Promise((res) => setTimeout(res, 550));

    const elapsed = startTimeRef.current
      ? Math.max(4, Math.round((Date.now() - startTimeRef.current) / 1000))
      : 16;

    setCompletionSeconds(elapsed);
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setRating(0);
    setSelectedFeatures([]);
    setComment('');
    setReviewerName('');
    setIsSubmitted(false);
    setStep(0);
    startTimeRef.current = Date.now();
  };

  const progressPercent = isSubmitted ? 100 : ((step + 1) / 3) * 100;

  const stepVariants = {
    enter: (dir: number) =>
      shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: dir * 22 },
    center: { opacity: 1, x: 0 },
    exit: (dir: number) =>
      shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: dir * -22 },
  };

  return (
    <div className="relative min-h-[100dvh] w-full text-slate-100">
      <ScientificBackdrop />

      <AnimatePresence mode="wait">
        {showIntro && <CinematicIntro onComplete={handleIntroComplete} />}
      </AnimatePresence>

      {!showIntro && (
        <motion.main
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex min-h-[100dvh] flex-col items-center justify-center px-4 py-10 sm:px-6"
        >
          <header className="mb-6 flex w-full max-w-xl items-center justify-between px-1">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-55" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
              </span>
              <span className="font-display text-sm font-semibold tracking-[0.22em] text-slate-100">
                CYTO<span className="text-cyan-400">-</span>VISION
              </span>
            </div>

            <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-cyan-300/75">
              {isSubmitted ? 'VERIFIED' : STEP_META[step].est}
            </span>
          </header>

          <div className="cv-glass-card relative w-full max-w-xl overflow-hidden rounded-2xl border border-slate-700/50 p-5 sm:p-8">
            <div className="pointer-events-none absolute inset-x-12 top-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

            {!isSubmitted && (
              <div className="mb-7">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-cyan-300/80">
                    {STEP_META[step].code}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[0, 1, 2].map((idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Jump to step ${idx + 1}`}
                        disabled={idx > 0 && rating === 0}
                        onClick={() => goToStep(idx as StepIndex)}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === step
                            ? 'w-6 bg-cyan-400'
                            : idx < step
                            ? 'w-3 bg-cyan-400/50'
                            : 'w-3 bg-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="h-[2px] w-full overflow-hidden rounded-full bg-slate-800/90">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-500 via-cyan-300 to-sky-400"
                    initial={false}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            )}

            {isSubmitted ? (
              <SuccessSequence
                rating={rating}
                selectedFeatures={selectedFeatures}
                comment={comment}
                reviewerName={reviewerName}
                completionSeconds={completionSeconds}
                onReset={handleReset}
              />
            ) : (
              <form onSubmit={handleSubmit}>
                <AnimatePresence mode="wait" custom={direction}>
                  {step === 0 && (
                    <motion.div
                      key="step-0"
                      custom={direction}
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="mb-7 text-center">
                        <h1 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                          How was your CYTO-VISION experience?
                        </h1>
                        <p className="mt-2 text-sm text-slate-400">
                          Precision feedback takes less than 20 seconds.
                        </p>
                      </div>

                      <OpticalStarRating
                        value={rating}
                        onChange={handleRatingSelect}
                      />

                      <div className="mt-8 flex justify-end">
                        <MagneticButton
                          type="button"
                          disabled={rating === 0}
                          onClick={() => goToStep(1)}
                          className="w-full sm:w-auto"
                        >
                          Continue
                          <span aria-hidden="true">→</span>
                        </MagneticButton>
                      </div>
                    </motion.div>
                  )}

                  {step === 1 && (
                    <motion.div
                      key="step-1"
                      custom={direction}
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="mb-5">
                        <h2 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                          What stood out most?
                        </h2>
                        <p className="mt-1 text-sm text-slate-400">
                          Select any capabilities that elevated your workflow.
                        </p>
                      </div>

                      <FeatureSelector
                        selected={selectedFeatures}
                        onToggle={toggleFeature}
                      />

                      <div className="mt-7 flex items-center justify-between gap-3">
                        <MagneticButton
                          type="button"
                          variant="ghost"
                          onClick={() => goToStep(0)}
                        >
                          ← Back
                        </MagneticButton>
                        <MagneticButton
                          type="button"
                          onClick={() => goToStep(2)}
                        >
                          {selectedFeatures.length > 0 ? 'Next Step' : 'Skip'}
                          <span aria-hidden="true">→</span>
                        </MagneticButton>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step-2"
                      custom={direction}
                      variants={stepVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="mb-5">
                        <h2 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                          Any final observations?
                        </h2>
                        <p className="mt-1 text-sm text-slate-400">
                          Tap a highlight or add a brief note (optional).
                        </p>
                      </div>

                      <div className="mb-4 flex flex-wrap gap-2">
                        {QUICK_CHIPS.map((chip) => {
                          const isAdded = comment
                            .toLowerCase()
                            .includes(chip.toLowerCase());
                          return (
                            <button
                              key={chip}
                              type="button"
                              onClick={() => appendChip(chip)}
                              className={`rounded-full border px-3 py-1.5 text-xs transition ${
                                isAdded
                                  ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                                  : 'border-slate-700/80 bg-slate-900/60 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-100'
                              }`}
                            >
                              {isAdded ? '✓ ' : '+ '}
                              {chip}
                            </button>
                          );
                        })}
                      </div>

                      <div className="group relative">
                        <label htmlFor="cv-comment" className="sr-only">
                          Review comments
                        </label>
                        <textarea
                          id="cv-comment"
                          rows={3}
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          placeholder="Share a quick thought on image clarity, speed, or usability..."
                          className="w-full resize-none rounded-xl border border-slate-700/70 bg-slate-950/60 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-cyan-400/80 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                        />
                      </div>

                      <div className="mt-3">
                        <label htmlFor="cv-name" className="sr-only">
                          Your name or laboratory (optional)
                        </label>
                        <input
                          id="cv-name"
                          type="text"
                          value={reviewerName}
                          onChange={(e) => setReviewerName(e.target.value)}
                          placeholder="Your name or laboratory (optional)"
                          className="w-full rounded-xl border border-slate-700/70 bg-slate-950/60 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:border-cyan-400/80 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
                        />
                      </div>

                      <div className="mt-7 flex items-center justify-between gap-3">
                        <MagneticButton
                          type="button"
                          variant="ghost"
                          onClick={() => goToStep(1)}
                        >
                          ← Back
                        </MagneticButton>
                        <MagneticButton type="submit" disabled={isSubmitting}>
                          {isSubmitting ? (
                            <>
                              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-slate-900 border-t-transparent" />
                              Logging Review...
                            </>
                          ) : (
                            <>
                              Submit Review
                              <span aria-hidden="true">✓</span>
                            </>
                          )}
                        </MagneticButton>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            )}
          </div>
        </motion.main>
      )}
    </div>
  );
};

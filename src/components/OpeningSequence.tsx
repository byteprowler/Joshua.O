import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROFILE_INFO } from '../data/portfolioData';

interface OpeningSequenceProps {
  reducedMotion: boolean;
  forceReplayKey: number;
  onComplete?: () => void;
}

const SESSION_KEY = 'bp_v3_intro_seen';

export function OpeningSequence({
  reducedMotion,
  forceReplayKey,
  onComplete,
}: OpeningSequenceProps) {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (reducedMotion) return false;
    return window.sessionStorage.getItem(SESSION_KEY) !== '1';
  });

  const [phase, setPhase] = useState<'katakana' | 'wordmark'>('katakana');

  useEffect(() => {
    if (forceReplayKey > 0 && !reducedMotion) {
      setPhase('katakana');
      setVisible(true);
    }
  }, [forceReplayKey, reducedMotion]);

  useEffect(() => {
    if (!visible) return;
    if (reducedMotion) {
      setVisible(false);
      window.sessionStorage.setItem(SESSION_KEY, '1');
      onComplete?.();
      return;
    }

    const phaseTimer = window.setTimeout(() => {
      setPhase('wordmark');
    }, 680);

    const exitTimer = window.setTimeout(() => {
      setVisible(false);
      window.sessionStorage.setItem(SESSION_KEY, '1');
      onComplete?.();
    }, 1750);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setVisible(false);
        window.sessionStorage.setItem(SESSION_KEY, '1');
        onComplete?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(phaseTimer);
      window.clearTimeout(exitTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [visible, reducedMotion, onComplete]);

  const dismiss = () => {
    setVisible(false);
    window.sessionStorage.setItem(SESSION_KEY, '1');
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="opening-curtain"
          role="region"
          aria-label="Opening identity sequence"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#08090D] text-[#F0F2F8] editorial-grain px-6"
        >
          {/* Animated Viewfinder Corner Brackets */}
          <div className="relative flex items-center justify-center px-10 py-8 sm:px-16 sm:py-12">
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, x: -24, y: 24 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-0 left-0 h-10 w-10 border-b-[3px] border-l-[3px] border-[#F0F2F8]"
            />
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, x: 24, y: -24 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-0 right-0 h-10 w-10 border-t-[3px] border-r-[3px] border-[#F0F2F8]"
            />

            <div className="relative overflow-hidden text-center min-w-[240px] sm:min-w-[380px]">
              <AnimatePresence mode="wait">
                {phase === 'katakana' ? (
                  <motion.div
                    key="katakana"
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{
                      opacity: 0,
                      y: -18,
                      filter: 'blur(4px)',
                      transition: { duration: 0.24 },
                    }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-2"
                  >
                    <p
                      className="text-2xl sm:text-4xl font-bold tracking-[0.22em] text-[#F0F2F8]"
                      style={{
                        textShadow:
                          '-2px 0 rgba(54, 123, 255, 0.8), 2px 0 rgba(225, 29, 72, 0.75)',
                      }}
                    >
                      {PROFILE_INFO.katakana}
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="wordmark"
                    initial={{ opacity: 0, y: 18, letterSpacing: '0.32em' }}
                    animate={{ opacity: 1, y: 0, letterSpacing: '0.14em' }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-2"
                  >
                    <p className="font-display text-2xl sm:text-4xl font-extrabold uppercase text-[#F0F2F8]">
                      {PROFILE_INFO.alias}
                    </p>
                    <p className="font-mono-tech text-xs tracking-[0.2em] text-[#C5CAD6]">
                      Beyond the Interface
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <button
            type="button"
            onClick={dismiss}
            className="mt-10 min-h-[44px] px-5 py-2 text-xs font-mono-tech uppercase tracking-[0.18em] text-[#C5CAD6] hover:text-[#F0F2F8] border border-white/15 hover:border-white/40 transition-colors cursor-pointer"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, RotateCcw, X } from 'lucide-react';
import { NAVIGATION_CHAPTERS, PROFILE_INFO } from '../data/portfolioData';

interface EditorialNavProps {
  activeSection: string;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  onReplayIntro: () => void;
  secretSignalActive: boolean;
  onToggleSecretSignal: () => void;
}

export function EditorialNav({
  activeSection,
  reducedMotion,
  onToggleReducedMotion,
  onReplayIntro,
  secretSignalActive,
  onToggleSecretSignal,
}: EditorialNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const currentChapter =
    NAVIGATION_CHAPTERS.find((c) => c.id === activeSection) ?? NAVIGATION_CHAPTERS[0];

  useEffect(() => {
    if (!menuOpen) return;

    const currentIdx = NAVIGATION_CHAPTERS.findIndex((c) => c.id === activeSection);
    if (currentIdx >= 0) {
      setHoveredIndex(currentIdx);
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        triggerRef.current?.focus();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setHoveredIndex((prev) => (prev + 1) % NAVIGATION_CHAPTERS.length);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setHoveredIndex(
          (prev) => (prev - 1 + NAVIGATION_CHAPTERS.length) % NAVIGATION_CHAPTERS.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen, activeSection]);

  const navigateToSection = (id: string) => {
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
    window.setTimeout(() => {
      triggerRef.current?.focus();
    }, 300);
  };

  const activePreview = NAVIGATION_CHAPTERS[hoveredIndex] ?? currentChapter;

  return (
    <>
      <a
        href="#selected-work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:bg-[#367BFF] focus:text-[#F0F2F8] focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
      >
        Skip to Selected Work
      </a>

      <header className="fixed top-0 inset-x-0 z-40 pointer-events-none">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-4 flex items-center justify-between gap-4">
          {/* Zone 1: Minimal Brand Mark */}
          <a
            href="#index"
            onClick={(e) => {
              e.preventDefault();
              navigateToSection('index');
            }}
            className="pointer-events-auto inline-flex items-center gap-2.5 bg-[#08090D]/85 backdrop-blur-md border border-white/10 px-3.5 py-2 text-[#F0F2F8] hover:border-white/30 transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
            aria-label="BYTEPROWLER Home"
          >
            <svg
              width="18"
              height="14"
              viewBox="0 0 18 14"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path d="M1 7V13H6" stroke="currentColor" strokeWidth="1.6" />
              <path d="M17 7V1H12" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="9" cy="7" r="1.7" fill="#367BFF" />
            </svg>
            <span className="font-display text-sm font-bold tracking-[0.14em] uppercase">
              {PROFILE_INFO.alias}
            </span>
          </a>

          {/* Zone 2: Quiet Active Section Indicator */}
          <div
            aria-live="polite"
            className="pointer-events-auto hidden md:flex items-center gap-3 bg-[#08090D]/85 backdrop-blur-md border border-white/10 px-4 py-2 text-xs text-[#C5CAD6] whitespace-nowrap shrink-0 min-h-[42px]"
          >
            <span className="font-mono-tech text-[#367BFF]">{currentChapter.index}</span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <span className="font-medium text-[#F0F2F8] tracking-wide">
              {currentChapter.label}
            </span>
          </div>

          {/* Zone 3: Distinctive Animated INDEX / MENU Trigger */}
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="editorial-index-overlay"
            aria-label="Open navigation index"
            className="pointer-events-auto group inline-flex items-center gap-3 bg-[#08090D]/90 backdrop-blur-md border border-white/15 hover:border-[#367BFF] px-4 py-2 text-[#F0F2F8] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[42px]"
          >
            <span className="font-mono-tech text-xs tracking-[0.16em] uppercase">Index</span>
            <span className="flex flex-col gap-1 w-4" aria-hidden="true">
              <span className="h-[1.5px] w-4 bg-[#F0F2F8] transition-transform duration-200 group-hover:translate-x-0.5" />
              <span className="h-[1.5px] w-2.5 self-end bg-[#367BFF] transition-all duration-200 group-hover:w-4" />
            </span>
          </button>
        </div>
      </header>

      {/* Full-Screen Editorial Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="editorial-index-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site exhibition index"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#08090D] text-[#F0F2F8] editorial-grain overflow-y-auto"
          >
            <div className="mx-auto max-w-[1440px] min-h-full px-4 sm:px-8 lg:px-12 py-6 flex flex-col justify-between gap-10">
              {/* Overlay Header */}
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-base font-bold tracking-[0.14em] uppercase">
                    {PROFILE_INFO.alias}
                  </span>
                  <span className="text-xs text-[#C5CAD6] hidden sm:inline">
                    {PROFILE_INFO.katakana} · Exhibition Index
                  </span>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    triggerRef.current?.focus();
                  }}
                  aria-label="Close navigation index"
                  className="inline-flex items-center gap-2 border border-white/20 hover:border-[#367BFF] px-4 py-2 text-xs font-mono-tech uppercase tracking-[0.16em] text-[#F0F2F8] transition-colors cursor-pointer min-h-[44px]"
                >
                  <span>Close</span>
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Main Navigation Split: Oversized Typography + Live Preview Panel */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start my-auto">
                <nav aria-label="Primary chapters" className="lg:col-span-7">
                  <ul className="divide-y divide-white/10 border-t border-b border-white/10">
                    {NAVIGATION_CHAPTERS.map((chapter, idx) => {
                      const isActive = activeSection === chapter.id;
                      const isFocusedPreview = hoveredIndex === idx;
                      return (
                        <li key={chapter.id}>
                          <a
                            href={`#${chapter.id}`}
                            onMouseEnter={() => setHoveredIndex(idx)}
                            onFocus={() => setHoveredIndex(idx)}
                            onClick={(e) => {
                              e.preventDefault();
                              navigateToSection(chapter.id);
                            }}
                            className="group flex items-baseline justify-between gap-4 py-4 sm:py-5 transition-colors"
                          >
                            <div className="flex items-baseline gap-4 sm:gap-7">
                              <span
                                className={`font-mono-tech text-xs sm:text-sm transition-colors ${
                                  isActive || isFocusedPreview
                                    ? 'text-[#367BFF]'
                                    : 'text-[#C5CAD6]/60'
                                }`}
                              >
                                {chapter.index}
                              </span>
                              <span
                                className={`font-display text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight transition-transform duration-200 ${
                                  isFocusedPreview ? 'translate-x-2 text-[#F0F2F8]' : 'text-[#C5CAD6]'
                                }`}
                              >
                                {chapter.label}
                              </span>
                            </div>

                            <div className="flex items-center gap-3 shrink-0">
                              <span className="hidden sm:inline text-xs text-[#C5CAD6]/70">
                                {chapter.japaneseLabel}
                              </span>
                              <ArrowUpRight
                                className={`w-5 h-5 transition-transform duration-200 ${
                                  isFocusedPreview
                                    ? 'text-[#367BFF] translate-x-0.5 -translate-y-0.5'
                                    : 'text-white/30'
                                }`}
                                aria-hidden="true"
                              />
                            </div>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                {/* Live Chapter Preview Plate */}
                <aside className="lg:col-span-5 flex flex-col gap-5 bg-[#101827]/70 border border-white/10 p-5 sm:p-6">
                  <div className="flex items-center justify-between text-xs font-mono-tech text-[#C5CAD6]">
                    <span>Chapter {activePreview.index}</span>
                    <span>{activePreview.japaneseLabel}</span>
                  </div>

                  {activePreview.previewImage && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#08090D] border border-white/10">
                      <img
                        src={activePreview.previewImage}
                        alt={`${activePreview.label} visual preview`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <div className="space-y-2">
                    <h2 className="font-display text-xl font-bold text-[#F0F2F8]">
                      {activePreview.label}
                    </h2>
                    <p className="text-sm text-[#C5CAD6] leading-relaxed">
                      {activePreview.synopsis}
                    </p>
                  </div>
                </aside>
              </div>

              {/* Overlay Footer Controls */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-[#C5CAD6]">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onToggleReducedMotion}
                    aria-pressed={reducedMotion}
                    className="min-h-[40px] px-3.5 py-2 border border-white/15 hover:border-white/40 text-[#F0F2F8] transition-colors cursor-pointer"
                  >
                    Reduced Motion: {reducedMotion ? 'On' : 'Off'}
                  </button>

                  <button
                    type="button"
                    onClick={onToggleSecretSignal}
                    aria-pressed={secretSignalActive}
                    className="min-h-[40px] px-3.5 py-2 border border-white/15 hover:border-[#7547D8] text-[#F0F2F8] transition-colors cursor-pointer"
                  >
                    Chromatic Signal: {secretSignalActive ? 'Active' : 'Standard'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onReplayIntro();
                    }}
                    className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 border border-white/15 hover:border-white/40 text-[#F0F2F8] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Replay Opening</span>
                  </button>
                </div>

                <div className="flex items-center gap-5">
                  <a
                    href={PROFILE_INFO.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#F0F2F8] underline underline-offset-4"
                  >
                    GitHub
                  </a>
                  <a
                    href={PROFILE_INFO.v2ArchiveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#F0F2F8] underline underline-offset-4"
                  >
                    V2 Archive
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

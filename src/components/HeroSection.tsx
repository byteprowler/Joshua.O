import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { BRAND_ASSETS, PROFILE_INFO } from '../data/portfolioData';
import { ExhibitionLens } from '../types/portfolio';
import { ApertureRotor } from './ApertureRotor';

interface HeroSectionProps {
  reducedMotion: boolean;
  lens: ExhibitionLens;
  onChangeLens: (lens: ExhibitionLens) => void;
  secretSignalActive: boolean;
  onTriggerSecretSignal: () => void;
}

export function HeroSection({
  reducedMotion,
  lens,
  onChangeLens,
  secretSignalActive,
  onTriggerSecretSignal,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [katakanaClicks, setKatakanaClicks] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const titleParallaxY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 72]);
  const logoParallaxY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -48]);
  const curtainScale = useTransform(scrollYProgress, [0.55, 1], [1, reducedMotion ? 1 : 0.96]);

  const handleKatakanaTap = () => {
    const next = katakanaClicks + 1;
    if (next >= 3) {
      setKatakanaClicks(0);
      onTriggerSecretSignal();
    } else {
      setKatakanaClicks(next);
    }
  };

  const scrollToWork = () => {
    const el = document.getElementById('selected-work');
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="index"
      ref={sectionRef}
      aria-labelledby="hero-headline"
      className={`relative min-h-screen flex flex-col justify-between pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden transition-colors duration-500 editorial-grain ${
        lens === 'editorial'
          ? 'bg-[#0C101B]'
          : lens === 'kinetic'
            ? 'bg-[#090B14]'
            : 'bg-[#08090D]'
      }`}
    >
      {/* Architectural Hairline Exhibition Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12"
      >
        <div
          className={`h-full w-full border-x transition-colors duration-500 ${
            lens === 'kinetic' ? 'border-[#7547D8]/25' : 'border-white/[0.07]'
          }`}
        />
      </div>

      {/* Subtle Ambient Light Calibration (controlled, never neon) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-40"
        style={{
          background:
            lens === 'kinetic'
              ? 'radial-gradient(65% 55% at 72% 24%, rgba(117, 71, 216, 0.22), transparent 72%)'
              : lens === 'editorial'
                ? 'radial-gradient(60% 50% at 28% 22%, rgba(54, 123, 255, 0.16), transparent 70%)'
                : 'radial-gradient(55% 50% at 68% 18%, rgba(54, 123, 255, 0.14), transparent 72%)',
        }}
      />

      <motion.div
        style={{ scale: curtainScale }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 flex-1 flex flex-col justify-between gap-10"
      >
        {/* Top Metadata Ledger Line (Unboxed text, typographic separators) */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 text-xs text-[#C5CAD6]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-medium text-[#F0F2F8]">{PROFILE_INFO.name}</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span>{PROFILE_INFO.role}</span>
            <span aria-hidden="true" className="text-white/30 hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline">{PROFILE_INFO.location}</span>
          </div>

          <div className="flex items-center gap-3 font-mono-tech">
            <span>{PROFILE_INFO.trajectory}</span>
          </div>
        </div>

        {/* Unified Asymmetrical Exhibition Composition */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end my-auto py-4">
          {/* Left-Center Span: Brand Artefact + Oversized Editorial Title */}
          <div className="lg:col-span-8 flex flex-col gap-6 sm:gap-8">
            {/* Brand Wordmark Plate & Japanese Katakana Signature */}
            <motion.div
              style={{ y: logoParallaxY }}
              className="flex flex-wrap items-center gap-5 sm:gap-8"
            >
              <div className="relative border border-white/15 bg-black px-4 py-3 sm:px-5 sm:py-3.5 max-w-[260px]">
                <img
                  src={BRAND_ASSETS.logoMark}
                  alt="BYTEPROWLER official viewfinder wordmark"
                  referrerPolicy="no-referrer"
                  className="h-10 sm:h-12 w-auto object-contain"
                />
              </div>

              <button
                type="button"
                onClick={handleKatakanaTap}
                title="Tap 3 times to inspect chromatic signal"
                aria-label="BYTEPROWLER Japanese wordmark バイトプロウラー"
                className="group text-left cursor-pointer py-2 px-1"
              >
                <span
                  className={`block text-lg sm:text-xl font-bold tracking-[0.22em] text-[#F0F2F8] transition-all ${
                    !reducedMotion ? 'bp-glitch-subtle' : ''
                  }`}
                >
                  {PROFILE_INFO.katakana}
                </span>
                <span className="block font-mono-tech text-[11px] text-[#C5CAD6]/75 mt-1 group-hover:text-[#367BFF] transition-colors">
                  {secretSignalActive
                    ? 'Chromatic signal active'
                    : katakanaClicks > 0
                      ? `Signal calibration ${katakanaClicks}/3`
                      : 'Digital Exhibition V3'}
                </span>
              </button>
            </motion.div>

            {/* Oversized Art-Directed Headline */}
            <motion.div style={{ y: titleParallaxY }} className="space-y-5">
              <h1
                id="hero-headline"
                className="font-display text-[clamp(2.75rem,7.2vw,6.25rem)] font-extrabold leading-[0.94] tracking-[-0.03em] text-[#F0F2F8] [text-wrap:balance]"
              >
                Beyond the{' '}
                <span
                  className={`inline-block transition-colors duration-300 ${
                    lens === 'kinetic'
                      ? 'text-[#7547D8]'
                      : lens === 'editorial'
                        ? 'text-[#367BFF]'
                        : 'text-[#C5CAD6]'
                  }`}
                >
                  Interface.
                </span>
              </h1>

              <p className="max-w-xl text-base sm:text-lg text-[#C5CAD6] leading-relaxed">
                {PROFILE_INFO.statement}
              </p>
            </motion.div>

            {/* Primary Exhibition Action & Direct Chapter Link */}
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={scrollToWork}
                className="group inline-flex items-center gap-3 bg-[#367BFF] hover:bg-[#2A66DB] text-[#F0F2F8] px-6 py-3.5 text-sm font-semibold tracking-wide transition-colors cursor-pointer min-h-[48px]"
              >
                <span>Enter Exhibition</span>
                <ArrowDownRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href="#identity"
                className="inline-flex items-center min-h-[48px] px-2 text-sm text-[#C5CAD6] hover:text-[#F0F2F8] underline underline-offset-4 decoration-white/25 hover:decoration-[#367BFF] transition-colors"
              >
                About {PROFILE_INFO.name}
              </a>
            </div>
          </div>

          {/* Right Asymmetric Margin: Interactive Viewfinder Aperture Rotor */}
          <div className="lg:col-span-4 flex flex-col lg:items-end justify-end border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-8">
            <ApertureRotor
              lens={lens}
              onChangeLens={onChangeLens}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>

        {/* Bottom Exhibition Rhythm Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs font-mono-tech text-[#C5CAD6]/80">
          <div className="flex items-center gap-3">
            <span>01 — Hero Stage</span>
            <span aria-hidden="true">→</span>
            <span className="text-[#F0F2F8]">02 — Selected Work Exhibition</span>
          </div>
          <span>Scroll to shift polarity</span>
        </div>
      </motion.div>
    </section>
  );
}

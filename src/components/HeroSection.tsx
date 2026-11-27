import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { BRAND_ASSETS, PROFILE_INFO } from '../data/portfolioData';
import { ExhibitionLens } from '../types/portfolio';
import { ApertureRotor } from './ApertureRotor';
import { MagneticControl } from './MagneticControl';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  reducedMotion: boolean;
  lens: ExhibitionLens;
  onChangeLens: (lens: ExhibitionLens) => void;
  secretSignalActive: boolean;
  onTriggerSecretSignal: () => void;
}

const LINE_ONE = 'BEYOND';
const LINE_TWO = 'THE INTERFACE';

export function HeroSection({
  reducedMotion,
  lens,
  onChangeLens,
  secretSignalActive,
  onTriggerSecretSignal,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const lineOneRef = useRef<HTMLDivElement>(null);
  const lineTwoRef = useRef<HTMLDivElement>(null);
  const bridgeFrameRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const pointerPosRef = useRef<{ x: number; y: number } | null>(null);
  const rafRef = useRef<number | null>(null);

  const [katakanaClicks, setKatakanaClicks] = useState(0);
  const [waveTick, setWaveTick] = useState(0);

  // GSAP Entrance & ScrollTrigger Hero -> Selected Work Transformation
  useLayoutEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Staggered horizontal slit reveal on entrance
      gsap.from('.hero-slit-reveal', {
        clipPath: 'inset(0 0 100% 0)',
        y: 36,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power4.out',
      });

      // Scroll-linked lateral typographic separation & horizon transition into Selected Work
      if (lineOneRef.current && lineTwoRef.current) {
        gsap.to(lineOneRef.current, {
          xPercent: -9,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.65,
          },
        });

        gsap.to(lineTwoRef.current, {
          xPercent: 9,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.65,
          },
        });
      }

      if (bridgeFrameRef.current) {
        gsap.fromTo(
          bridgeFrameRef.current,
          { clipPath: 'inset(0 18% 0 18%)', opacity: 0.4 },
          {
            clipPath: 'inset(0 0% 0 0%)',
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: '45% top',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Genuine per-letter pointer proximity deformation (only active during pointer interaction)
  const applyLetterProximity = () => {
    rafRef.current = null;
    const pointer = pointerPosRef.current;

    for (let i = 0; i < letterRefs.current.length; i++) {
      const el = letterRefs.current[i];
      if (!el) continue;

      if (!pointer || reducedMotion) {
        el.style.transform = 'translate3d(0px, 0px, 0px) rotate(0deg) scale(1)';
        el.style.textShadow = 'none';
        el.style.color = '';
        continue;
      }

      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = cx - pointer.x;
      const dy = cy - pointer.y;
      const dist = Math.hypot(dx, dy);
      const radius = 175;

      if (dist < radius) {
        const strength = 1 - dist / radius;
        const nx = dx / (dist || 1);
        const ny = dy / (dist || 1);
        const shiftX = nx * strength * 14;
        const shiftY = ny * strength * 18 - strength * 8;
        const rotate = nx * strength * 8;
        const scale = 1 + strength * 0.14;
        const rgbSplit = (strength * 4.5).toFixed(1);

        el.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(
          1
        )}px, 0) rotate(${rotate.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        el.style.textShadow = `${-rgbSplit}px 0 rgba(54,123,255,0.85), ${rgbSplit}px 0 rgba(117,71,216,0.8)`;
        el.style.color = strength > 0.45 ? '#F0F2F8' : '';
      } else {
        el.style.transform = 'translate3d(0px, 0px, 0px) rotate(0deg) scale(1)';
        el.style.textShadow = 'none';
        el.style.color = '';
      }
    }
  };

  const scheduleProximityUpdate = () => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(applyLetterProximity);
  };

  // Keyboard / button kinetic wave fallback so non-pointer users can trigger the letter wave
  useEffect(() => {
    if (waveTick === 0 || reducedMotion) return;
    const elements = letterRefs.current.filter(Boolean) as HTMLSpanElement[];
    gsap.fromTo(
      elements,
      { y: 0, rotate: 0 },
      {
        y: -16,
        rotate: -4,
        duration: 0.24,
        stagger: { each: 0.025, yoyo: true, repeat: 1 },
        ease: 'power2.out',
      }
    );
  }, [waveTick, reducedMotion]);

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

  const renderKineticCharacters = (text: string, offsetStart: number, accentRange?: [number, number]) =>
    text.split('').map((char, idx) => {
      const globalIdx = offsetStart + idx;
      const isSpace = char === ' ';
      const isAccent = accentRange && idx >= accentRange[0] && idx <= accentRange[1];

      if (isSpace) {
        return (
          <span key={globalIdx} className="inline-block w-[0.26em]">
            &nbsp;
          </span>
        );
      }

      return (
        <span
          key={globalIdx}
          ref={(node) => {
            letterRefs.current[globalIdx] = node;
          }}
          style={{
            transition: 'transform 340ms cubic-bezier(0.16, 1, 0.3, 1), text-shadow 260ms ease',
          }}
          className={`inline-block will-change-transform select-none ${
            isAccent
              ? lens === 'kinetic'
                ? 'text-[#7547D8]'
                : lens === 'editorial'
                  ? 'text-[#367BFF]'
                  : 'text-[#C5CAD6]'
              : 'text-[#F0F2F8]'
          }`}
        >
          {char}
        </span>
      );
    });

  return (
    <section
      id="index"
      ref={sectionRef}
      aria-labelledby="hero-headline"
      onPointerMove={(e) => {
        if (reducedMotion) return;
        pointerPosRef.current = { x: e.clientX, y: e.clientY };
        scheduleProximityUpdate();
      }}
      onPointerLeave={() => {
        pointerPosRef.current = null;
        scheduleProximityUpdate();
      }}
      className={`relative min-h-screen flex flex-col justify-between pt-24 pb-0 sm:pt-28 overflow-hidden transition-colors duration-500 editorial-grain ${
        lens === 'editorial'
          ? 'bg-[#0C101B]'
          : lens === 'kinetic'
            ? 'bg-[#090B14]'
            : 'bg-[#08090D]'
      }`}
    >
      {/* Subtle Ambient Calibration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-40"
        style={{
          background:
            lens === 'kinetic'
              ? 'radial-gradient(65% 55% at 72% 24%, rgba(117, 71, 216, 0.22), transparent 72%)'
              : 'radial-gradient(58% 50% at 64% 20%, rgba(54, 123, 255, 0.16), transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12 flex-1 flex flex-col justify-between gap-10 pb-14">
        {/* Top Metadata Ledger Line */}
        <div className="hero-slit-reveal flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 text-xs text-[#C5CAD6]">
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

          <div className="flex items-center gap-4 font-mono-tech">
            <span>{PROFILE_INFO.trajectory}</span>
          </div>
        </div>

        {/* Unified Kinetic Composition */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end my-auto py-4">
          <div className="lg:col-span-8 flex flex-col gap-6 sm:gap-8">
            {/* Brand Plate + Triple-Tap Katakana Trigger */}
            <div className="hero-slit-reveal flex flex-wrap items-center gap-5 sm:gap-8">
              <div className="relative border border-white/15 bg-black px-4 py-3 sm:px-5 sm:py-3.5 max-w-[240px]">
                <img
                  src={BRAND_ASSETS.logoMark}
                  alt="BYTEPROWLER official viewfinder wordmark"
                  referrerPolicy="no-referrer"
                  className="h-9 sm:h-11 w-auto object-contain"
                />
              </div>

              <button
                type="button"
                onClick={handleKatakanaTap}
                title="Tap 3 times to unlock chromatic polarity signal"
                aria-label="BYTEPROWLER Japanese wordmark バイトプロウラー"
                className="group text-left cursor-pointer py-2 px-1"
              >
                <span
                  className={`block text-lg sm:text-xl font-bold tracking-[0.22em] text-[#F0F2F8] ${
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
                      : 'Interactive Kinetic Type'}
                </span>
              </button>
            </div>

            {/* Per-Letter Interactive Kinetic Headline + Integrated Viewfinder Geometry */}
            <div className="hero-slit-reveal relative">
              <h1
                id="hero-headline"
                aria-label="Beyond the Interface"
                className="font-display text-[clamp(2.6rem,7vw,6.2rem)] font-extrabold leading-[0.94] tracking-[-0.03em]"
              >
                <div ref={lineOneRef} className="flex items-center gap-4 will-change-transform">
                  <span>{renderKineticCharacters(LINE_ONE, 0)}</span>
                  {/* Graphical Viewfinder Rule Integrated Directly Into Typography */}
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-flex items-center gap-3 flex-1 max-w-[200px]"
                  >
                    <span className="h-[2px] flex-1 bg-white/25" />
                    <span className="w-3.5 h-3.5 rounded-full border-2 border-[#367BFF] flex items-center justify-center">
                      <span className="w-1 h-1 rounded-full bg-[#F0F2F8]" />
                    </span>
                  </span>
                </div>

                <div
                  ref={lineTwoRef}
                  className="mt-1 sm:mt-2 will-change-transform"
                >
                  {renderKineticCharacters(LINE_TWO, LINE_ONE.length, [4, 12])}
                </div>
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-lg text-[#C5CAD6] leading-relaxed">
                {PROFILE_INFO.statement}
              </p>
            </div>

            {/* Primary Exhibition Actions with Magnetic Micro-Interaction */}
            <div className="hero-slit-reveal flex flex-wrap items-center gap-4 pt-2">
              <MagneticControl reducedMotion={reducedMotion}>
                <button
                  type="button"
                  onClick={scrollToWork}
                  className="group inline-flex items-center gap-3 bg-[#367BFF] hover:bg-[#2A66DB] text-[#F0F2F8] px-6 py-3.5 text-sm font-semibold tracking-wide transition-colors cursor-pointer min-h-[48px]"
                >
                  <span className="bp-roll-link">
                    <span className="bp-roll-inner">
                      <span className="block">Enter Exhibition</span>
                      <span className="block text-[#F0F2F8]" aria-hidden="true">
                        Explore Work
                      </span>
                    </span>
                  </span>
                  <ArrowDownRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </MagneticControl>

              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setWaveTick((n) => n + 1)}
                  className="inline-flex items-center gap-2 min-h-[48px] border border-white/15 hover:border-[#367BFF] px-4 py-2.5 text-xs font-mono-tech uppercase tracking-wider text-[#C5CAD6] hover:text-[#F0F2F8] transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#367BFF]" aria-hidden="true" />
                  <span>Pulse Type</span>
                </button>
              )}

              <a
                href="#identity"
                className="inline-flex items-center min-h-[48px] px-2 text-sm text-[#C5CAD6] hover:text-[#F0F2F8] underline underline-offset-4 decoration-white/25 hover:decoration-[#367BFF] transition-colors"
              >
                Fragmented Identity
              </a>
            </div>
          </div>

          {/* Right Margin: Interactive Optical Aperture Rotor */}
          <div className="hero-slit-reveal lg:col-span-4 flex flex-col lg:items-end justify-end border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-8">
            <ApertureRotor
              lens={lens}
              onChangeLens={onChangeLens}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>
      </div>

      {/* Scroll-Driven Horizon Bridge Expanding Into Selected Work */}
      <div
        ref={bridgeFrameRef}
        aria-hidden="true"
        className="relative z-10 w-full bg-[#F0F2F8] text-[#08090D] border-t border-white/20"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-4 flex items-center justify-between text-xs font-mono-tech">
          <span>01 / HERO STAGE</span>
          <span className="text-[#367BFF]">SCROLL TRANSITION → 02 SELECTED WORK</span>
        </div>
      </div>
    </section>
  );
}

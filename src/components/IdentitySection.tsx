import { useState } from 'react';
import { BRAND_ASSETS, PROFILE_INFO } from '../data/portfolioData';
import { FragmentedIdentity } from './FragmentedIdentity';

interface IdentitySectionProps {
  reducedMotion: boolean;
}

export function IdentitySection({ reducedMotion }: IdentitySectionProps) {
  const [plateView, setPlateView] = useState<'katakana' | 'archive'>('katakana');

  return (
    <section
      id="identity"
      aria-labelledby="identity-heading"
      className="relative bg-[#08090D] text-[#F0F2F8] py-20 sm:py-28 lg:py-32 border-t border-white/10 editorial-grain"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 space-y-14">
        {/* Chapter Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-white/10 pb-8">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono-tech text-[#C5CAD6]/75">
              <span>03</span>
              <span aria-hidden="true">/</span>
              <span>Identity</span>
              <span aria-hidden="true">·</span>
              <span>開発者について</span>
            </div>
            <h2
              id="identity-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F0F2F8] [text-wrap:balance]"
            >
              Interface Craft Meets Systems Thinking.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right text-xs font-mono-tech text-[#C5CAD6]">
            <span>{PROFILE_INFO.name}</span>
            <span aria-hidden="true" className="mx-2 text-white/30">
              ·
            </span>
            <span>{PROFILE_INFO.location}</span>
          </div>
        </div>

        {/* Signature Interaction 01: Interactive Fragmented BYTEPROWLER Wordmark */}
        <FragmentedIdentity reducedMotion={reducedMotion} />

        {/* Asymmetric Editorial Monograph Grid (All information remains directly accessible) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pt-4">
          <div className="lg:col-span-7 space-y-8">
            <p className="text-lg sm:text-2xl font-medium text-[#F0F2F8] leading-snug">
              BYTEPROWLER is the independent web engineering practice of{' '}
              <span className="text-[#367BFF]">{PROFILE_INFO.name}</span> — focused on building
              expressive, structured web interfaces while expanding into full-stack architecture.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm sm:text-base text-[#C5CAD6] leading-relaxed border-t border-white/10 pt-8">
              <p>
                Every project begins with visual intention: clear typographic hierarchy, measured
                negative space, and tactile responsiveness that treats the browser as an exhibition
                medium rather than a stack of templates.
              </p>
              <p>
                From commercial web builds like J &amp; L Powertools LTD to editorial and commerce
                explorations like TGN and De-Clothing, the objective remains consistent — build
                software that is fast, legible, and rewarding to explore.
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/10 pt-8">
              <div className="space-y-1">
                <dt className="font-mono-tech text-xs text-[#C5CAD6]/70">Practice</dt>
                <dd className="text-sm font-semibold text-[#F0F2F8]">{PROFILE_INFO.role}</dd>
              </div>
              <div className="space-y-1">
                <dt className="font-mono-tech text-xs text-[#C5CAD6]/70">Trajectory</dt>
                <dd className="text-sm font-semibold text-[#F0F2F8]">{PROFILE_INFO.trajectory}</dd>
              </div>
              <div className="space-y-1">
                <dt className="font-mono-tech text-xs text-[#C5CAD6]/70">Japanese Mark</dt>
                <dd className="text-sm font-semibold text-[#F0F2F8]">{PROFILE_INFO.katakana}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5 bg-[#101827]/70 border border-white/10 p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <span className="font-mono-tech text-xs text-[#C5CAD6]">Visual Specimen</span>
              <div
                role="group"
                aria-label="Select identity visual specimen"
                className="inline-flex gap-1 bg-[#08090D] p-1"
              >
                <button
                  type="button"
                  onClick={() => setPlateView('katakana')}
                  aria-pressed={plateView === 'katakana'}
                  className={`min-h-[36px] px-3 py-1 text-xs font-mono-tech transition-colors cursor-pointer ${
                    plateView === 'katakana'
                      ? 'bg-[#367BFF] text-[#F0F2F8]'
                      : 'text-[#C5CAD6] hover:text-[#F0F2F8]'
                  }`}
                >
                  Katakana
                </button>
                <button
                  type="button"
                  onClick={() => setPlateView('archive')}
                  aria-pressed={plateView === 'archive'}
                  className={`min-h-[36px] px-3 py-1 text-xs font-mono-tech transition-colors cursor-pointer ${
                    plateView === 'archive'
                      ? 'bg-[#367BFF] text-[#F0F2F8]'
                      : 'text-[#C5CAD6] hover:text-[#F0F2F8]'
                  }`}
                >
                  V2 Archive
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#08090D] border border-white/10">
              <img
                src={
                  plateView === 'katakana'
                    ? BRAND_ASSETS.katakanaGlitch
                    : BRAND_ASSETS.previousPortfolioShot
                }
                alt={
                  plateView === 'katakana'
                    ? 'BYTEPROWLER Japanese katakana chromatic mark バイトプロウラー'
                    : 'Previous ByteProwler V2 portfolio interface archive screenshot'
                }
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <p className="text-xs text-[#C5CAD6]/85 leading-relaxed">
              {plateView === 'katakana'
                ? 'Original chromatic katakana identity (バイトプロウラー) informing V3’s optical glitch accents.'
                : 'Archive snapshot from byteprowler.vercel.app documenting the evolution toward V3’s interactive exhibition.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

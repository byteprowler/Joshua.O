import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, RotateCcw } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

interface ContactFooterSectionProps {
  reducedMotion: boolean;
  secretSignalActive: boolean;
  onToggleSecretSignal: () => void;
  onReplayIntro: () => void;
}

export function ContactFooterSection({
  reducedMotion,
  secretSignalActive,
  onToggleSecretSignal,
  onReplayIntro,
}: ContactFooterSectionProps) {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [magnetOffset, setMagnetOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [showCuratorNote, setShowCuratorNote] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const copyContactHandle = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.githubUrl);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const mailtoHref = `mailto:${PROFILE_INFO.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${senderName || 'Visitor'}`
  )}&body=${encodeURIComponent(message)}`;

  return (
    <footer
      id="connect"
      aria-labelledby="connect-heading"
      className="relative bg-[#08090D] text-[#F0F2F8] pt-20 pb-12 sm:pt-28 sm:pb-16 border-t border-white/10 editorial-grain"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 space-y-16">
        {/* Closing Exhibition Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3 text-xs font-mono-tech text-[#C5CAD6]/80">
              <span>06</span>
              <span aria-hidden="true">/</span>
              <span>Connect</span>
              <span aria-hidden="true">·</span>
              <span>お問い合わせ</span>
            </div>

            <h2
              id="connect-heading"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F0F2F8] [text-wrap:balance]"
            >
              Let&apos;s build something worth exploring.
            </h2>

            <p className="max-w-lg text-sm sm:text-base text-[#C5CAD6] leading-relaxed">
              Available for frontend engineering collaborations, interactive product prototypes, and
              creative web architecture.
            </p>

            {/* Verified Direct Links */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={PROFILE_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] bg-[#101827] border border-white/15 hover:border-[#367BFF] px-5 py-2.5 text-sm font-medium text-[#F0F2F8] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE_INFO.v2ArchiveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] border border-white/15 hover:border-white/40 px-5 py-2.5 text-sm font-medium text-[#C5CAD6] hover:text-[#F0F2F8] transition-colors"
              >
                <span>V2 Portfolio Archive</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={copyContactHandle}
                className="inline-flex items-center gap-2 min-h-[44px] px-3 text-xs font-mono-tech text-[#C5CAD6] hover:text-[#F0F2F8] transition-colors cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#367BFF]" aria-hidden="true" />
                    <span>GitHub URL copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy GitHub URL</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Client-Side Message Composer (No backend required in initial prototype) */}
          <div className="lg:col-span-6 bg-[#101827]/60 border border-white/10 p-6 sm:p-8">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono-tech text-xs text-[#C5CAD6]">Direct Dispatch</span>
                  <span className="font-mono-tech text-xs text-[#C5CAD6]/65">
                    Prototype composer
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5 text-xs font-mono-tech text-[#C5CAD6]">
                    <span>Your Name</span>
                    <input
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Ada Lovelace"
                      className="w-full min-h-[44px] bg-[#08090D] border border-white/15 px-3.5 py-2 text-sm text-[#F0F2F8] focus:border-[#367BFF]"
                    />
                  </label>

                  <label className="block space-y-1.5 text-xs font-mono-tech text-[#C5CAD6]">
                    <span>Email Address</span>
                    <input
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full min-h-[44px] bg-[#08090D] border border-white/15 px-3.5 py-2 text-sm text-[#F0F2F8] focus:border-[#367BFF]"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5 text-xs font-mono-tech text-[#C5CAD6]">
                  <span>Project Brief or Note</span>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share context on what you are building..."
                    className="w-full bg-[#08090D] border border-white/15 p-3.5 text-sm text-[#F0F2F8] focus:border-[#367BFF]"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="min-h-[46px] bg-[#367BFF] hover:bg-[#2A66DB] text-[#F0F2F8] px-6 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Prepare Note
                  </button>
                  <span className="text-xs text-[#C5CAD6]/70">
                    Opens a formatted draft ready for email or GitHub outreach.
                  </span>
                </div>
              </form>
            ) : (
              <div className="space-y-5 py-4">
                <p className="font-mono-tech text-xs text-[#367BFF]">Note Prepared</p>
                <h3 className="font-display text-2xl font-bold text-[#F0F2F8]">
                  Thank you, {senderName}.
                </h3>
                <p className="text-sm text-[#C5CAD6] leading-relaxed">
                  Because V3 is running as a standalone frontend prototype without a live mail
                  backend yet, you can launch your email client directly with your formatted message
                  or reach Joshua Ogo via GitHub.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 min-h-[44px] bg-[#367BFF] hover:bg-[#2A66DB] text-[#F0F2F8] px-5 py-2.5 text-sm font-semibold transition-colors"
                  >
                    <span>Open Email Draft</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="min-h-[44px] border border-white/15 px-4 py-2 text-xs font-mono-tech text-[#C5CAD6] hover:text-[#F0F2F8] cursor-pointer"
                  >
                    Edit Message
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Magnetic Interactive Wordmark Footer Plate */}
        <div
          onPointerMove={(e) => {
            if (reducedMotion) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const relX = (e.clientX - rect.left) / rect.width - 0.5;
            const relY = (e.clientY - rect.top) / rect.height - 0.5;
            setMagnetOffset({ x: relX * 18, y: relY * 10 });
          }}
          onPointerLeave={() => setMagnetOffset({ x: 0, y: 0 })}
          className="border-t border-b border-white/10 py-10 sm:py-14 overflow-hidden select-none"
        >
          <p
            style={{
              transform: reducedMotion
                ? 'none'
                : `translate3d(${magnetOffset.x}px, ${magnetOffset.y}px, 0)`,
              transition: 'transform 240ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="font-display text-[clamp(2.5rem,9vw,8.5rem)] font-extrabold leading-none tracking-[-0.04em] text-center text-[#F0F2F8]"
          >
            BYTEPROWLER
          </p>
        </div>

        {/* Secret Easter Egg Curator's Margin Note */}
        {showCuratorNote && (
          <div
            role="status"
            className="bg-[#101827] border border-[#7547D8]/50 p-5 flex flex-wrap items-center justify-between gap-4 text-sm text-[#F0F2F8]"
          >
            <p>
              <span className="font-mono-tech text-xs text-[#7547D8] mr-3">Margin Note</span>
              Beyond the interface lies curiosity — thank you for inspecting the footer margins.
            </p>
            <button
              type="button"
              onClick={onToggleSecretSignal}
              className="min-h-[40px] border border-white/20 hover:border-[#7547D8] px-3.5 py-1.5 text-xs font-mono-tech cursor-pointer"
            >
              {secretSignalActive ? 'Restore Standard Palette' : 'Shift Chromatic Polarity'}
            </button>
          </div>
        )}

        {/* Quiet Copyright & Accessible Footer Utilities */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#C5CAD6]/80">
          <div className="flex flex-wrap items-center gap-3">
            <span>© 2026 {PROFILE_INFO.alias}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE_INFO.name}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE_INFO.katakana}</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-2 hover:text-[#F0F2F8] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Replay Opening</span>
            </button>

            <button
              type="button"
              onClick={() => setShowCuratorNote((prev) => !prev)}
              aria-expanded={showCuratorNote}
              title="Inspect margin note"
              className="min-h-[40px] px-2.5 font-mono-tech text-[#C5CAD6]/70 hover:text-[#7547D8] border border-white/10 hover:border-[#7547D8]/50 transition-colors cursor-pointer"
            >
              [ ? ]
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

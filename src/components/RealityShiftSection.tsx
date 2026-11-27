import { useRef, useState } from 'react';
import { Eye, Scan } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

interface RealityShiftSectionProps {
  reducedMotion: boolean;
}

type LensMode = 'follow' | 'drag' | 'full' | 'off';

export function RealityShiftSection({ reducedMotion }: RealityShiftSectionProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [lensMode, setLensMode] = useState<LensMode>('follow');
  const [lensRadius, setLensRadius] = useState<number>(175);
  const [lensPos, setLensPos] = useState<{ x: number; y: number }>({ x: 52, y: 50 }); // percentage
  const [isDraggingLens, setIsDraggingLens] = useState(false);

  const updatePosFromClient = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(8, Math.min(92, ((clientY - rect.top) / rect.height) * 100));
    setLensPos({ x, y });
  };

  const clipPathValue =
    lensMode === 'off'
      ? 'circle(0px at 50% 50%)'
      : lensMode === 'full'
        ? 'circle(150% at 50% 50%)'
        : `circle(${lensRadius}px at ${lensPos.x}% ${lensPos.y}%)`;

  return (
    <section
      aria-labelledby="reality-shift-heading"
      className="relative bg-[#F0F2F8] text-[#08090D] py-20 sm:py-28 border-t border-[#08090D]/10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 space-y-8">
        {/* Control Bar Above Stage */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#08090D]/15 pb-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-xs font-mono-tech text-[#08090D]/65">
              <span>Signature Interaction</span>
              <span aria-hidden="true">·</span>
              <span>Reality Shift</span>
              <span aria-hidden="true">·</span>
              <span>現実シフト</span>
            </div>
            <h2
              id="reality-shift-heading"
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#08090D]"
            >
              Inspect Beneath the Surface
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Reality Shift lens mode"
              className="inline-flex flex-wrap items-center gap-1 bg-[#08090D]/[0.06] p-1"
            >
              {(
                [
                  { id: 'follow', label: 'Pointer Lens' },
                  { id: 'drag', label: 'Drag Reticle' },
                  { id: 'full', label: 'Full Blueprint' },
                  { id: 'off', label: 'Hide Lens' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLensMode(item.id)}
                  aria-pressed={lensMode === item.id}
                  className={`min-h-[38px] px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    lensMode === item.id
                      ? 'bg-[#08090D] text-[#F0F2F8]'
                      : 'text-[#08090D]/75 hover:text-[#08090D]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {(lensMode === 'follow' || lensMode === 'drag') && (
              <div className="inline-flex items-center gap-1 border border-[#08090D]/15 p-1">
                {[120, 175, 250].map((r, idx) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setLensRadius(r)}
                    aria-pressed={lensRadius === r}
                    className={`min-h-[36px] px-2.5 text-xs font-mono-tech transition-colors cursor-pointer ${
                      lensRadius === r
                        ? 'bg-[#367BFF] text-[#F0F2F8]'
                        : 'text-[#08090D]/75 hover:text-[#08090D]'
                    }`}
                  >
                    {idx === 0 ? 'S' : idx === 1 ? 'M' : 'L'}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Dual-Layer Reality Shift Stage */}
        <div
          ref={stageRef}
          onPointerMove={(e) => {
            if (lensMode === 'follow' && e.pointerType !== 'touch') {
              updatePosFromClient(e.clientX, e.clientY);
            } else if (lensMode === 'drag' && isDraggingLens) {
              updatePosFromClient(e.clientX, e.clientY);
            }
          }}
          onPointerUp={() => setIsDraggingLens(false)}
          onPointerCancel={() => setIsDraggingLens(false)}
          className="relative min-h-[420px] sm:min-h-[460px] border border-[#08090D]/15 overflow-hidden bg-[#FFFFFF] select-none"
        >
          {/* BASE LAYER: Clean Editorial Monograph */}
          <div className="relative z-10 p-6 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center min-h-[420px] sm:min-h-[460px]">
            <div className="lg:col-span-6 space-y-5">
              <span className="font-mono-tech text-xs text-[#367BFF] block">
                Surface Layer · Editorial Clarity
              </span>
              <h3 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#08090D] [text-wrap:balance]">
                Calm typography on the surface. Engineered structure underneath.
              </h3>
              <p className="text-sm sm:text-base text-[#08090D]/75 leading-relaxed max-w-xl">
                Move the lens across this frame—or toggle Full Blueprint above—to inspect the
                underlying architectural grid, Japanese editorial annotations, and motion system
                driving BYTEPROWLER V3.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t lg:border-t-0 lg:border-l border-[#08090D]/15 pt-8 lg:pt-0 lg:pl-10">
              <div className="space-y-2">
                <span className="font-mono-tech text-xs text-[#08090D]/55">01</span>
                <h4 className="font-display text-lg font-bold text-[#08090D]">Scroll Scrub</h4>
                <p className="text-xs text-[#08090D]/70 leading-relaxed">
                  GSAP ScrollTrigger transforms hero typography directly into the exhibition stage.
                </p>
              </div>
              <div className="space-y-2">
                <span className="font-mono-tech text-xs text-[#08090D]/55">02</span>
                <h4 className="font-display text-lg font-bold text-[#08090D]">Vector Masks</h4>
                <p className="text-xs text-[#08090D]/70 leading-relaxed">
                  Dynamic CSS clip-paths isolate transitions strictly to GPU compositor layers.
                </p>
              </div>
              <div className="space-y-2">
                <span className="font-mono-tech text-xs text-[#08090D]/55">03</span>
                <h4 className="font-display text-lg font-bold text-[#08090D]">Zero Lock-In</h4>
                <p className="text-xs text-[#08090D]/70 leading-relaxed">
                  Every lens interaction includes keyboard positioning and one-click blueprint view.
                </p>
              </div>
            </div>
          </div>

          {/* ALTERNATE REALITY LAYER: Blueprint & Japanese Architecture (Revealed by Clip-Path Lens) */}
          <div
            aria-hidden={lensMode === 'off'}
            style={{
              clipPath: clipPathValue,
              transition:
                isDraggingLens || lensMode === 'follow' || reducedMotion
                  ? 'none'
                  : 'clip-path 420ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="pointer-events-none absolute inset-0 z-20 bg-[#08090D] text-[#F0F2F8] blueprint-grid p-6 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            <div className="lg:col-span-6 space-y-5">
              <span className="font-mono-tech text-xs text-[#367BFF] block">
                {PROFILE_INFO.katakana} // 裏面設計図 · BLUEPRINT X-RAY
              </span>
              <h3 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F0F2F8] [text-wrap:balance]">
                Compositor masks, optical math, and tactile physics.
              </h3>
              <p className="font-mono-tech text-xs sm:text-sm text-[#C5CAD6] leading-relaxed max-w-xl">
                [CLIP-MASK]: circle({lensRadius}px at {lensPos.x.toFixed(0)}% {lensPos.y.toFixed(0)}
                %) · [ENGINE]: React 19 + GSAP ScrollTrigger + Motion · [A11Y]: Reduced-motion &amp;
                keyboard safe.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t lg:border-t-0 lg:border-l border-[#367BFF]/35 pt-8 lg:pt-0 lg:pl-10">
              <div className="space-y-2 border border-[#367BFF]/30 bg-[#101827]/75 p-4">
                <span className="font-mono-tech text-xs text-[#367BFF]">軸 01</span>
                <h4 className="font-display text-lg font-bold text-[#F0F2F8]">
                  スクロール連動
                </h4>
                <p className="font-mono-tech text-xs text-[#C5CAD6] leading-relaxed">
                  Native scroll preserved; transforms scrub cleanly across section boundaries.
                </p>
              </div>
              <div className="space-y-2 border border-[#7547D8]/40 bg-[#101827]/75 p-4">
                <span className="font-mono-tech text-xs text-[#7547D8]">軸 02</span>
                <h4 className="font-display text-lg font-bold text-[#F0F2F8]">
                  光学マスク層
                </h4>
                <p className="font-mono-tech text-xs text-[#C5CAD6] leading-relaxed">
                  Sub-pixel clip-path reveals alternate Japanese editorial specs in real time.
                </p>
              </div>
              <div className="space-y-2 border border-[#367BFF]/30 bg-[#101827]/75 p-4">
                <span className="font-mono-tech text-xs text-[#367BFF]">軸 03</span>
                <h4 className="font-display text-lg font-bold text-[#F0F2F8]">
                  電力効率設計
                </h4>
                <p className="font-mono-tech text-xs text-[#C5CAD6] leading-relaxed">
                  Off-screen Canvas &amp; video observers pause automatically out of view.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Draggable / Keyboard-Accessible Lens Reticle Ring */}
          {(lensMode === 'follow' || lensMode === 'drag') && (
            <button
              type="button"
              aria-label={`Reality Shift optical lens at ${Math.round(lensPos.x)}% horizontal, ${Math.round(
                lensPos.y
              )}% vertical. Use arrow keys or drag to inspect blueprint.`}
              onPointerDown={(e) => {
                setLensMode('drag');
                setIsDraggingLens(true);
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (!isDraggingLens) return;
                updatePosFromClient(e.clientX, e.clientY);
              }}
              onPointerUp={() => setIsDraggingLens(false)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  setLensMode('drag');
                  setLensPos((p) => ({ ...p, x: Math.max(5, p.x - 6) }));
                } else if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  setLensMode('drag');
                  setLensPos((p) => ({ ...p, x: Math.min(95, p.x + 6) }));
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setLensMode('drag');
                  setLensPos((p) => ({ ...p, y: Math.max(8, p.y - 6) }));
                } else if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setLensMode('drag');
                  setLensPos((p) => ({ ...p, y: Math.min(92, p.y + 6) }));
                }
              }}
              style={{
                left: `${lensPos.x}%`,
                top: `${lensPos.y}%`,
                width: `${lensRadius * 2}px`,
                height: `${lensRadius * 2}px`,
                transform: 'translate(-50%, -50%)',
              }}
              className="absolute z-30 rounded-full border-2 border-[#367BFF] shadow-[0_0_0_1px_rgba(240,242,248,0.35)] cursor-grab active:cursor-grabbing touch-none focus-visible:outline-dashed focus-visible:outline-2 focus-visible:outline-[#367BFF]"
            >
              <span className="sr-only">Move Reality Shift lens</span>
              <span
                aria-hidden="true"
                className="absolute top-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 bg-[#08090D] text-[#F0F2F8] px-2 py-0.5 text-[10px] font-mono-tech uppercase tracking-wider"
              >
                <Scan className="w-3 h-3 text-[#367BFF]" />
                <span>{lensMode === 'drag' ? 'Drag / Keys' : 'Lens'}</span>
              </span>
            </button>
          )}
        </div>

        {/* Accessible Keyboard & Touch Nudge Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono-tech text-[#08090D]/70">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-[#367BFF]" aria-hidden="true" />
            <span>
              Lens Coordinate: ({Math.round(lensPos.x)}%, {Math.round(lensPos.y)}%)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span>Move Lens:</span>
            <button
              type="button"
              onClick={() => {
                setLensMode('drag');
                setLensPos((p) => ({ ...p, x: Math.max(6, p.x - 10) }));
              }}
              className="min-h-[36px] min-w-[36px] border border-[#08090D]/20 hover:border-[#08090D] cursor-pointer"
              aria-label="Move blueprint lens left"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => {
                setLensMode('drag');
                setLensPos((p) => ({ ...p, y: Math.max(10, p.y - 10) }));
              }}
              className="min-h-[36px] min-w-[36px] border border-[#08090D]/20 hover:border-[#08090D] cursor-pointer"
              aria-label="Move blueprint lens up"
            >
              ↑
            </button>
            <button
              type="button"
              onClick={() => {
                setLensMode('drag');
                setLensPos((p) => ({ ...p, y: Math.min(90, p.y + 10) }));
              }}
              className="min-h-[36px] min-w-[36px] border border-[#08090D]/20 hover:border-[#08090D] cursor-pointer"
              aria-label="Move blueprint lens down"
            >
              ↓
            </button>
            <button
              type="button"
              onClick={() => {
                setLensMode('drag');
                setLensPos((p) => ({ ...p, x: Math.min(94, p.x + 10) }));
              }}
              className="min-h-[36px] min-w-[36px] border border-[#08090D]/20 hover:border-[#08090D] cursor-pointer"
              aria-label="Move blueprint lens right"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

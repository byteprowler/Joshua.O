import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

interface ExperimentsSectionProps {
  reducedMotion: boolean;
}

export function ExperimentsSection({ reducedMotion }: ExperimentsSectionProps) {
  // Experiment 01: Interactive Chromatic Vector Lattice Canvas
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });
  const rippleRef = useRef<{ x: number; y: number; radius: number; strength: number } | null>(null);
  const [latticeTension, setLatticeTension] = useState<number>(42);
  const [isVisible, setIsVisible] = useState<boolean>(true);

  // Experiment 02: Kinetic Type Workbench
  const [sampleText, setSampleText] = useState<string>(PROFILE_INFO.alias);
  const [tracking, setTracking] = useState<number>(0.12);
  const [chromaticSplit, setChromaticSplit] = useState<number>(3);
  const [opticalSlant, setOpticalSlant] = useState<number>(0);

  // Suspend Canvas rAF when off-screen
  useEffect(() => {
    const el = canvasWrapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawFrame = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      ctx.clearRect(0, 0, width, height);

      const cols = 16;
      const rows = 9;
      const cellW = width / (cols + 1);
      const cellH = height / (rows + 1);

      const px = pointerRef.current.x * width;
      const py = pointerRef.current.y * height;

      if (rippleRef.current) {
        rippleRef.current.radius += 6;
        rippleRef.current.strength *= 0.94;
        if (rippleRef.current.strength < 0.03) {
          rippleRef.current = null;
        }
      }

      for (let r = 1; r <= rows; r++) {
        for (let c = 1; c <= cols; c++) {
          const baseX = c * cellW;
          const baseY = r * cellH;
          const dx = px - baseX;
          const dy = py - baseY;
          const dist = Math.hypot(dx, dy) || 1;
          const influence = Math.max(0, 1 - dist / (180 + latticeTension * 2.2));
          const angle = Math.atan2(dy, dx);

          let rippleOffset = 0;
          if (rippleRef.current) {
            const rDist = Math.hypot(rippleRef.current.x - baseX, rippleRef.current.y - baseY);
            const band = Math.exp(-Math.pow((rDist - rippleRef.current.radius) / 38, 2));
            rippleOffset = band * rippleRef.current.strength * 18;
          }

          const len = 10 + influence * 14 + rippleOffset * 0.4;
          const endX = baseX + Math.cos(angle) * len;
          const endY = baseY + Math.sin(angle) * len;

          // Subtle chromatic split when pointer is close
          if (influence > 0.25 && !reducedMotion) {
            ctx.strokeStyle = `rgba(54, 123, 255, ${0.45 + influence * 0.5})`;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(baseX - 1.5, baseY);
            ctx.lineTo(endX - 1.5, endY);
            ctx.stroke();

            ctx.strokeStyle = `rgba(117, 71, 216, ${0.4 + influence * 0.45})`;
            ctx.beginPath();
            ctx.moveTo(baseX + 1.5, baseY);
            ctx.lineTo(endX + 1.5, endY);
            ctx.stroke();
          }

          ctx.strokeStyle =
            influence > 0.2
              ? `rgba(240, 242, 248, ${0.35 + influence * 0.65})`
              : 'rgba(197, 202, 214, 0.26)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(baseX, baseY);
          ctx.lineTo(endX, endY);
          ctx.stroke();
        }
      }

      if (!reducedMotion && isVisible) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [latticeTension, reducedMotion, isVisible]);

  const triggerRipple = (clientX?: number, clientY?: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX !== undefined ? clientX - rect.left : rect.width / 2;
    const y = clientY !== undefined ? clientY - rect.top : rect.height / 2;
    rippleRef.current = { x, y, radius: 4, strength: 1.4 };
  };

  return (
    <section
      id="experiments"
      aria-labelledby="experiments-heading"
      className="relative bg-[#101827] text-[#F0F2F8] py-20 sm:py-28 lg:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-white/10 pb-8">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono-tech text-[#C5CAD6]/80">
              <span>05</span>
              <span aria-hidden="true">/</span>
              <span>Experiments</span>
              <span aria-hidden="true">·</span>
              <span>実験室</span>
            </div>
            <h2
              id="experiments-heading"
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F0F2F8] [text-wrap:balance]"
            >
              Interactive Playground
            </h2>
          </div>

          <p className="lg:col-span-5 text-sm sm:text-base text-[#C5CAD6] leading-relaxed">
            Two live browser instruments demonstrating vector geometry and real-time typographic
            modulation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Experiment 01: Chromatic Vector Field */}
          <article
            ref={canvasWrapRef}
            className="lg:col-span-6 bg-[#08090D] border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono-tech text-xs text-[#367BFF]">Experiment 01</span>
                <h3 className="font-display text-2xl font-bold text-[#F0F2F8]">
                  Chromatic Vector Field
                </h3>
              </div>
              <button
                type="button"
                onClick={() => triggerRipple()}
                className="min-h-[40px] px-3.5 py-2 border border-white/15 hover:border-[#367BFF] text-xs font-mono-tech text-[#F0F2F8] transition-colors cursor-pointer"
              >
                Emit Ripple
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full border border-white/10 bg-[#08090D] overflow-hidden">
              <canvas
                ref={canvasRef}
                onPointerMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  pointerRef.current = {
                    x: (e.clientX - rect.left) / rect.width,
                    y: (e.clientY - rect.top) / rect.height,
                    active: true,
                  };
                }}
                onPointerLeave={() => {
                  pointerRef.current.active = false;
                }}
                onClick={(e) => triggerRipple(e.clientX, e.clientY)}
                className="h-full w-full cursor-crosshair block"
                aria-label="Interactive chromatic vector lattice canvas. Click to emit a wave ripple."
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
              <label className="flex items-center gap-3 text-xs font-mono-tech text-[#C5CAD6] flex-1 min-w-[200px]">
                <span>Field Radius</span>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={latticeTension}
                  onChange={(e) => setLatticeTension(Number(e.target.value))}
                  className="flex-1 accent-[#367BFF] cursor-pointer"
                />
                <span className="tabular-nums w-8 text-right text-[#F0F2F8]">{latticeTension}</span>
              </label>

              <p className="text-xs text-[#C5CAD6]/75">
                {reducedMotion ? 'Static render (Reduced Motion active)' : 'Move pointer or click canvas'}
              </p>
            </div>
          </article>

          {/* Experiment 02: Kinetic Type Workbench */}
          <article className="lg:col-span-6 bg-[#08090D] border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono-tech text-xs text-[#7547D8]">Experiment 02</span>
                <h3 className="font-display text-2xl font-bold text-[#F0F2F8]">
                  Kinetic Type Workbench
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSampleText(PROFILE_INFO.alias);
                  setTracking(0.12);
                  setChromaticSplit(3);
                  setOpticalSlant(0);
                }}
                aria-label="Reset typography parameters"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 border border-white/15 hover:border-white/40 text-xs font-mono-tech text-[#C5CAD6] hover:text-[#F0F2F8] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            {/* Live Typographic Stage */}
            <div className="relative aspect-[16/10] w-full border border-white/10 bg-[#050609] flex items-center justify-center p-6 overflow-hidden">
              <span
                aria-hidden="true"
                className="absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-[#F0F2F8]/80"
              />
              <span
                aria-hidden="true"
                className="absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-[#F0F2F8]/80"
              />

              <p
                className="font-display text-3xl sm:text-5xl font-extrabold text-center text-[#F0F2F8] break-words max-w-full select-none"
                style={{
                  letterSpacing: `${tracking}em`,
                  transform: `skewX(${opticalSlant}deg)`,
                  textShadow:
                    chromaticSplit > 0
                      ? `${-chromaticSplit}px 0 rgba(54,123,255,0.8), ${chromaticSplit}px 0 rgba(225,29,72,0.75)`
                      : 'none',
                }}
              >
                {sampleText || PROFILE_INFO.alias}
              </p>
            </div>

            {/* Real-Time Typographic Controls */}
            <div className="space-y-4 pt-2 border-t border-white/10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1 text-xs font-mono-tech text-[#C5CAD6]">
                  <span>Specimen Text</span>
                  <input
                    type="text"
                    maxLength={24}
                    value={sampleText}
                    onChange={(e) => setSampleText(e.target.value)}
                    placeholder="Type wordmark..."
                    className="w-full min-h-[40px] bg-[#101827] border border-white/15 px-3 py-1.5 text-sm text-[#F0F2F8] focus:border-[#367BFF]"
                  />
                </label>

                <div className="flex items-end gap-2">
                  <button
                    type="button"
                    onClick={() => setSampleText(PROFILE_INFO.alias)}
                    className="flex-1 min-h-[40px] border border-white/15 hover:border-white/40 text-xs font-mono-tech text-[#F0F2F8] cursor-pointer"
                  >
                    Latin
                  </button>
                  <button
                    type="button"
                    onClick={() => setSampleText(PROFILE_INFO.katakana)}
                    className="flex-1 min-h-[40px] border border-white/15 hover:border-white/40 text-xs font-mono-tech text-[#F0F2F8] cursor-pointer"
                  >
                    Katakana
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono-tech text-[#C5CAD6]">
                <label className="space-y-1">
                  <span className="flex justify-between">
                    <span>Tracking</span>
                    <span className="tabular-nums text-[#F0F2F8]">{tracking.toFixed(2)}em</span>
                  </span>
                  <input
                    type="range"
                    min={-0.06}
                    max={0.35}
                    step={0.01}
                    value={tracking}
                    onChange={(e) => setTracking(Number(e.target.value))}
                    className="w-full accent-[#367BFF] cursor-pointer"
                  />
                </label>

                <label className="space-y-1">
                  <span className="flex justify-between">
                    <span>Chromatic</span>
                    <span className="tabular-nums text-[#F0F2F8]">{chromaticSplit}px</span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={10}
                    step={1}
                    value={chromaticSplit}
                    onChange={(e) => setChromaticSplit(Number(e.target.value))}
                    className="w-full accent-[#7547D8] cursor-pointer"
                  />
                </label>

                <label className="space-y-1">
                  <span className="flex justify-between">
                    <span>Slant</span>
                    <span className="tabular-nums text-[#F0F2F8]">{opticalSlant}°</span>
                  </span>
                  <input
                    type="range"
                    min={-18}
                    max={18}
                    step={1}
                    value={opticalSlant}
                    onChange={(e) => setOpticalSlant(Number(e.target.value))}
                    className="w-full accent-[#367BFF] cursor-pointer"
                  />
                </label>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

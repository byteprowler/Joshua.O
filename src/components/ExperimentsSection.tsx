import { useEffect, useRef, useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';

interface ExperimentsSectionProps {
  reducedMotion: boolean;
}

interface PhysicsToken {
  id: number;
  glyph: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

const TOKEN_GLYPHS = ['B', 'Y', 'T', 'E', 'O', 'バ', 'イ', 'ト', '[ ]'];
const TOKEN_COLORS = ['#367BFF', '#F0F2F8', '#7547D8', '#C5CAD6'];

function createInitialTokens(width: number, height: number): PhysicsToken[] {
  const safeW = Math.max(width, 320);
  const safeH = Math.max(height, 220);
  return TOKEN_GLYPHS.slice(0, 7).map((glyph, idx) => ({
    id: idx + 1,
    glyph,
    x: 60 + ((idx * 68) % (safeW - 120)),
    y: 45 + (idx % 3) * 44,
    vx: (idx % 2 === 0 ? 1 : -1) * (1.2 + idx * 0.25),
    vy: 0.4 * idx,
    radius: 22,
    color: TOKEN_COLORS[idx % TOKEN_COLORS.length],
  }));
}

export function ExperimentsSection({ reducedMotion }: ExperimentsSectionProps) {
  // Experiment 01: 2D Physics Glyph Collider Canvas
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const tokensRef = useRef<PhysicsToken[]>(createInitialTokens(520, 320));
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 260,
    y: 160,
    active: false,
  });
  const nextIdRef = useRef<number>(100);

  const [gravityOn, setGravityOn] = useState<boolean>(true);
  const [tokenCount, setTokenCount] = useState<number>(7);
  const [isVisible, setIsVisible] = useState<boolean>(true);

  // Experiment 02: Kinetic Type & Optical Slit Lab
  const [sampleText, setSampleText] = useState<string>(PROFILE_INFO.alias);
  const [tracking, setTracking] = useState<number>(0.12);
  const [chromaticSplit, setChromaticSplit] = useState<number>(3);
  const [opticalSlant, setOpticalSlant] = useState<number>(0);
  const [slitClip, setSlitClip] = useState<number>(0);

  // Suspend off-screen Canvas rAF automatically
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

    const stepAndDraw = () => {
      const width = canvas.clientWidth || 520;
      const height = canvas.clientHeight || 320;
      const tokens = tokensRef.current;

      ctx.clearRect(0, 0, width, height);

      // Subtle calibration background lines
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 1;
      for (let x = 40; x < width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      if (!reducedMotion) {
        // Physics integration + elastic collisions
        for (let i = 0; i < tokens.length; i++) {
          const t = tokens[i];
          if (gravityOn) {
            t.vy += 0.28;
          }

          // Pointer repulsion
          if (pointerRef.current.active) {
            const dx = t.x - pointerRef.current.x;
            const dy = t.y - pointerRef.current.y;
            const dist = Math.hypot(dx, dy) || 1;
            if (dist < 110) {
              const force = ((110 - dist) / 110) * 1.45;
              t.vx += (dx / dist) * force;
              t.vy += (dy / dist) * force;
            }
          }

          t.vx *= 0.992;
          t.vy *= 0.992;
          t.x += t.vx;
          t.y += t.vy;

          // Wall collisions
          if (t.x - t.radius < 0) {
            t.x = t.radius;
            t.vx = Math.abs(t.vx) * 0.84;
          } else if (t.x + t.radius > width) {
            t.x = width - t.radius;
            t.vx = -Math.abs(t.vx) * 0.84;
          }

          if (t.y - t.radius < 0) {
            t.y = t.radius;
            t.vy = Math.abs(t.vy) * 0.84;
          } else if (t.y + t.radius > height) {
            t.y = height - t.radius;
            t.vy = -Math.abs(t.vy) * 0.78;
            t.vx *= 0.96;
          }
        }

        // Pairwise elastic circle collisions
        for (let i = 0; i < tokens.length; i++) {
          for (let j = i + 1; j < tokens.length; j++) {
            const a = tokens[i];
            const b = tokens[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy) || 0.01;
            const minDist = a.radius + b.radius;
            if (dist < minDist) {
              const overlap = (minDist - dist) * 0.5;
              const nx = dx / dist;
              const ny = dy / dist;
              a.x -= nx * overlap;
              a.y -= ny * overlap;
              b.x += nx * overlap;
              b.y += ny * overlap;

              const dvx = a.vx - b.vx;
              const dvy = a.vy - b.vy;
              const impulse = dvx * nx + dvy * ny;
              if (impulse > 0) {
                a.vx -= impulse * nx * 0.88;
                a.vy -= impulse * ny * 0.88;
                b.vx += impulse * nx * 0.88;
                b.vy += impulse * ny * 0.88;
              }
            }
          }
        }
      }

      // Render glyph tokens
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '700 16px "Bricolage Grotesque", sans-serif';

      for (const t of tokens) {
        ctx.beginPath();
        ctx.arc(t.x, t.y, t.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#101827';
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = t.color;
        ctx.stroke();

        ctx.fillStyle = t.color;
        ctx.fillText(t.glyph, t.x, t.y + 1);
      }

      if (!reducedMotion && isVisible) {
        animId = window.requestAnimationFrame(stepAndDraw);
      }
    };

    stepAndDraw();

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [gravityOn, reducedMotion, isVisible, tokenCount]);

  const spawnToken = (clientX?: number, clientY?: number) => {
    const canvas = canvasRef.current;
    const width = canvas?.clientWidth || 520;
    const rect = canvas?.getBoundingClientRect();
    const x =
      clientX !== undefined && rect ? clientX - rect.left : 60 + Math.random() * (width - 120);
    const y = clientY !== undefined && rect ? clientY - rect.top : 45;
    const idx = nextIdRef.current++;

    const nextTokens = [
      ...tokensRef.current.slice(-17),
      {
        id: idx,
        glyph: TOKEN_GLYPHS[idx % TOKEN_GLYPHS.length],
        x,
        y,
        vx: (Math.random() - 0.5) * 6,
        vy: -2.5,
        radius: 22,
        color: TOKEN_COLORS[idx % TOKEN_COLORS.length],
      },
    ];
    tokensRef.current = nextTokens;
    setTokenCount(nextTokens.length);
  };

  const resetPhysics = () => {
    const canvas = canvasRef.current;
    const width = canvas?.clientWidth || 520;
    const height = canvas?.clientHeight || 320;
    tokensRef.current = createInitialTokens(width, height);
    setTokenCount(tokensRef.current.length);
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
            Real-time 2D glyph collision physics and kinetic optical typography modulators built
            directly in browser Canvas and CSS.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Experiment 01: 2D Physics Glyph Collider */}
          <article
            ref={canvasWrapRef}
            className="lg:col-span-6 bg-[#08090D] border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono-tech text-xs text-[#367BFF]">Experiment 01</span>
                <h3 className="font-display text-2xl font-bold text-[#F0F2F8]">
                  2D Glyph Physics Sandbox
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => spawnToken()}
                  className="inline-flex items-center gap-1.5 min-h-[38px] bg-[#367BFF] hover:bg-[#2A66DB] px-3 py-1.5 text-xs font-mono-tech text-[#F0F2F8] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Spawn</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGravityOn((g) => !g)}
                  aria-pressed={gravityOn}
                  className="min-h-[38px] border border-white/15 hover:border-white/40 px-3 py-1.5 text-xs font-mono-tech text-[#C5CAD6] hover:text-[#F0F2F8] transition-colors cursor-pointer"
                >
                  Gravity: {gravityOn ? 'On' : 'Zero-G'}
                </button>
                <button
                  type="button"
                  onClick={resetPhysics}
                  aria-label="Reset glyph physics sandbox"
                  className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center border border-white/15 hover:border-white/40 text-[#C5CAD6] hover:text-[#F0F2F8] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full border border-white/10 bg-[#050609] overflow-hidden">
              <canvas
                ref={canvasRef}
                onPointerMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  pointerRef.current = {
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top,
                    active: true,
                  };
                }}
                onPointerLeave={() => {
                  pointerRef.current.active = false;
                }}
                onClick={(e) => spawnToken(e.clientX, e.clientY)}
                className="h-full w-full cursor-crosshair block"
                aria-label="Interactive 2D physics sandbox. Move pointer to repel glyph tokens or click to spawn new glyphs."
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10 text-xs font-mono-tech text-[#C5CAD6]/80">
              <span>Active Bodies: {tokenCount}</span>
              <span>
                {reducedMotion
                  ? 'Static snapshot (Reduced Motion)'
                  : 'Click canvas to spawn · Move pointer to scatter'}
              </span>
            </div>
          </article>

          {/* Experiment 02: Kinetic Type & Slit Mask Workbench */}
          <article className="lg:col-span-6 bg-[#08090D] border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="font-mono-tech text-xs text-[#7547D8]">Experiment 02</span>
                <h3 className="font-display text-2xl font-bold text-[#F0F2F8]">
                  Kinetic Type &amp; Mask Lab
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSampleText(PROFILE_INFO.alias);
                  setTracking(0.12);
                  setChromaticSplit(3);
                  setOpticalSlant(0);
                  setSlitClip(0);
                }}
                aria-label="Reset typography parameters"
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 border border-white/15 hover:border-white/40 text-xs font-mono-tech text-[#C5CAD6] hover:text-[#F0F2F8] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            {/* Live Masked Typographic Stage */}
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
                  clipPath: `inset(${slitClip}% 0 ${slitClip}% 0)`,
                  textShadow:
                    chromaticSplit > 0
                      ? `${-chromaticSplit}px 0 rgba(54,123,255,0.85), ${chromaticSplit}px 0 rgba(225,29,72,0.8)`
                      : 'none',
                }}
              >
                {sampleText || PROFILE_INFO.alias}
              </p>
            </div>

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

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono-tech text-[#C5CAD6]">
                <label className="space-y-1">
                  <span className="flex justify-between">
                    <span>Track</span>
                    <span className="tabular-nums text-[#F0F2F8]">{tracking.toFixed(2)}</span>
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
                    <span>Split</span>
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

                <label className="space-y-1">
                  <span className="flex justify-between">
                    <span>Slit</span>
                    <span className="tabular-nums text-[#F0F2F8]">{slitClip}%</span>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={36}
                    step={1}
                    value={slitClip}
                    onChange={(e) => setSlitClip(Number(e.target.value))}
                    className="w-full accent-[#7547D8] cursor-pointer"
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

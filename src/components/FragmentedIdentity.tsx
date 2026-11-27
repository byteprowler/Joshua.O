import { useEffect, useRef, useState } from 'react';
import { Layers, RotateCcw, Sparkles } from 'lucide-react';

interface FragmentedIdentityProps {
  reducedMotion: boolean;
}

interface GlyphFragmentSpec {
  id: string;
  label: string;
  /** SVG path(s) in a local 48x64 glyph coordinate box */
  paths: string[];
  circle?: { cx: number; cy: number; r: number };
  /** Resting offset inside the coherent wordmark (in stage percentage from center) */
  homeX: number;
  homeY: number;
  /** Scattered offset when fragmented */
  scatterX: number;
  scatterY: number;
  scatterRotate: number;
  noteTitle: string;
  noteBody: string;
  isBracket?: boolean;
}

const FRAGMENTS: GlyphFragmentSpec[] = [
  {
    id: 'bracket-bl',
    label: 'Bottom-left viewfinder bracket',
    paths: ['M 8 10 V 54 H 52'],
    homeX: -43,
    homeY: 16,
    scatterX: -40,
    scatterY: 32,
    scatterRotate: -14,
    noteTitle: 'Viewfinder Frame',
    noteBody: 'Signature corner brackets from the original ByteProwler emblem.',
    isBracket: true,
  },
  {
    id: 'glyph-b',
    label: 'Letter B',
    paths: [
      'M 10 10 H 28 C 35 10 38 14 38 20 C 38 25 35 29 29 30 C 36 31 39 36 39 43 C 39 50 35 54 27 54 H 10 Z',
      'M 16 17 V 27 H 26 C 30 27 32 25 32 22 C 32 19 30 17 26 17 Z',
      'M 16 34 V 47 H 27 C 31 47 33 45 33 41 C 33 36 31 34 27 34 Z',
    ],
    homeX: -34,
    homeY: 0,
    scatterX: -33,
    scatterY: -24,
    scatterRotate: -18,
    noteTitle: 'BYTEPROWLER',
    noteBody: 'Independent creative frontend practice by Joshua Ogo.',
  },
  {
    id: 'glyph-y',
    label: 'Letter Y',
    paths: ['M 8 10 L 22 33 V 54 H 28 V 33 L 42 10 H 35 L 25 26 L 15 10 Z'],
    homeX: -27,
    homeY: 0,
    scatterX: -22,
    scatterY: 26,
    scatterRotate: 15,
    noteTitle: 'バイトプロウラー',
    noteBody: 'Japanese katakana identity integrated across motion & print layers.',
  },
  {
    id: 'glyph-t',
    label: 'Letter T',
    paths: ['M 6 10 H 42 V 17 H 27 V 54 H 21 V 17 H 6 Z'],
    homeX: -20,
    homeY: 0,
    scatterX: -14,
    scatterY: -30,
    scatterRotate: 9,
    noteTitle: 'Lagos, Nigeria',
    noteBody: 'Building fast, mobile-resilient web software with global reach.',
  },
  {
    id: 'glyph-e1',
    label: 'Letter E',
    paths: ['M 10 10 H 38 V 17 H 16 V 28 H 34 V 35 H 16 V 47 H 38 V 54 H 10 Z'],
    homeX: -13,
    homeY: 0,
    scatterX: -6,
    scatterY: 18,
    scatterRotate: -11,
    noteTitle: 'Editorial Poise',
    noteBody: 'Asymmetric broadsheet pacing paired with disciplined negative space.',
  },
  {
    id: 'glyph-p',
    label: 'Letter P',
    paths: [
      'M 10 10 H 29 C 36 10 40 15 40 23 C 40 31 36 36 29 36 H 16 V 54 H 10 Z',
      'M 16 17 V 29 H 28 C 32 29 34 27 34 23 C 34 19 32 17 28 17 Z',
    ],
    homeX: -6,
    homeY: 0,
    scatterX: 2,
    scatterY: -22,
    scatterRotate: 14,
    noteTitle: 'Interface Craft',
    noteBody: 'Semantic HTML, WCAG 2.2 AA contrast, and compositor-only motion.',
  },
  {
    id: 'glyph-r1',
    label: 'Letter R',
    paths: [
      'M 10 10 H 29 C 36 10 40 15 40 23 C 40 30 36 34 30 35 L 41 54 H 34 L 24 36 H 16 V 54 H 10 Z',
      'M 16 17 V 29 H 28 C 32 29 34 27 34 23 C 34 19 32 17 28 17 Z',
    ],
    homeX: 1,
    homeY: 0,
    scatterX: 10,
    scatterY: 28,
    scatterRotate: -16,
    noteTitle: 'Full-Stack Trajectory',
    noteBody: 'Transitioning from specialized UI craft into end-to-end systems.',
  },
  {
    id: 'glyph-o',
    label: 'Letter O with optical center dot',
    paths: [
      'M 24 10 C 35 10 42 19 42 32 C 42 45 35 54 24 54 C 13 54 6 45 6 32 C 6 19 13 10 24 10 Z',
      'M 24 17 C 17 17 13 23 13 32 C 13 41 17 47 24 47 C 31 47 35 41 35 32 C 35 23 31 17 24 17 Z',
    ],
    circle: { cx: 24, cy: 32, r: 4.5 },
    homeX: 8.5,
    homeY: 0,
    scatterX: 16,
    scatterY: -12,
    scatterRotate: 0,
    noteTitle: 'Optical Core',
    noteBody: 'The dotted O anchors the ByteProwler aperture and Reality Shift lens.',
  },
  {
    id: 'glyph-w',
    label: 'Letter W',
    paths: ['M 4 10 H 11 L 17 42 L 24 16 L 31 42 L 37 10 H 44 L 34 54 H 28 L 24 30 L 20 54 H 14 Z'],
    homeX: 16.5,
    homeY: 0,
    scatterX: 24,
    scatterY: 24,
    scatterRotate: 12,
    noteTitle: 'J & L Powertools LTD',
    noteBody: 'Verified industrial web platform deployed at jlpowertools.biz.',
  },
  {
    id: 'glyph-l',
    label: 'Letter L',
    paths: ['M 12 10 H 18 V 47 H 38 V 54 H 12 Z'],
    homeX: 24,
    homeY: 0,
    scatterX: 30,
    scatterY: -28,
    scatterRotate: -12,
    noteTitle: 'TGN — TechGamer Nexus',
    noteBody: 'Multi-column dark editorial publication prototype.',
  },
  {
    id: 'glyph-e2',
    label: 'Second Letter E',
    paths: ['M 10 10 H 38 V 17 H 16 V 28 H 34 V 35 H 16 V 47 H 38 V 54 H 10 Z'],
    homeX: 30.5,
    homeY: 0,
    scatterX: 37,
    scatterY: 16,
    scatterRotate: 19,
    noteTitle: 'De-Clothing',
    noteBody: 'Clean retail storefront architecture focused on rapid discovery.',
  },
  {
    id: 'glyph-r2',
    label: 'Second Letter R',
    paths: [
      'M 10 10 H 29 C 36 10 40 15 40 23 C 40 30 36 34 30 35 L 41 54 H 34 L 24 36 H 16 V 54 H 10 Z',
      'M 16 17 V 29 H 28 C 32 29 34 27 34 23 C 34 19 32 17 28 17 Z',
    ],
    homeX: 37.5,
    homeY: 0,
    scatterX: 42,
    scatterY: -18,
    scatterRotate: -20,
    noteTitle: 'V2 → V3 Evolution',
    noteBody: 'Evolving from byteprowler.vercel.app into an interactive exhibition.',
  },
  {
    id: 'bracket-tr',
    label: 'Top-right viewfinder bracket',
    paths: ['M 0 10 H 44 V 54'],
    homeX: 44.5,
    homeY: -16,
    scatterX: 41,
    scatterY: -34,
    scatterRotate: 16,
    noteTitle: 'Beyond the Interface',
    noteBody: 'Interactive engineering built without decorative bloat.',
    isBracket: true,
  },
];

interface FragmentState {
  x: number; // % from center (-46 to +46)
  y: number; // % from center (-38 to +38)
  rotate: number;
}

export function FragmentedIdentity({ reducedMotion }: FragmentedIdentityProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [isFragmented, setIsFragmented] = useState(false);
  const [activeId, setActiveId] = useState<string>('glyph-o');
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [pointerPercent, setPointerPercent] = useState<{ x: number; y: number } | null>(null);

  const [positions, setPositions] = useState<Record<string, FragmentState>>(() => {
    const initial: Record<string, FragmentState> = {};
    for (const frag of FRAGMENTS) {
      initial[frag.id] = { x: frag.homeX, y: frag.homeY, rotate: 0 };
    }
    return initial;
  });

  const scatterAll = () => {
    setIsFragmented(true);
    const next: Record<string, FragmentState> = {};
    for (const frag of FRAGMENTS) {
      next[frag.id] = {
        x: frag.scatterX,
        y: frag.scatterY,
        rotate: reducedMotion ? 0 : frag.scatterRotate,
      };
    }
    setPositions(next);
  };

  const reassembleAll = () => {
    setIsFragmented(false);
    setDraggingId(null);
    const next: Record<string, FragmentState> = {};
    for (const frag of FRAGMENTS) {
      next[frag.id] = { x: frag.homeX, y: frag.homeY, rotate: 0 };
    }
    setPositions(next);
  };

  // Keyboard shortcut 'R' inside the interactive stage to reassemble
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'r' || e.key === 'R') {
        reassembleAll();
      }
    };
    el.addEventListener('keydown', onKey);
    return () => el.removeEventListener('keydown', onKey);
  }, []);

  const handlePointerMoveStage = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = ((e.clientX - rect.left) / rect.width - 0.5) * 100;
    const relY = ((e.clientY - rect.top) / rect.height - 0.5) * 100;

    if (draggingId) {
      const clampedX = Math.max(-44, Math.min(44, relX));
      const clampedY = Math.max(-36, Math.min(36, relY));
      setPositions((prev) => ({
        ...prev,
        [draggingId]: {
          x: clampedX,
          y: clampedY,
          rotate: prev[draggingId]?.rotate ?? 0,
        },
      }));
      return;
    }

    if (isFragmented && !reducedMotion) {
      setPointerPercent({ x: relX, y: relY });
    }
  };

  const nudgeFragment = (id: string, dx: number, dy: number) => {
    if (!isFragmented) {
      scatterAll();
    }
    setActiveId(id);
    setPositions((prev) => {
      const curr = prev[id] ?? { x: 0, y: 0, rotate: 0 };
      return {
        ...prev,
        [id]: {
          ...curr,
          x: Math.max(-44, Math.min(44, curr.x + dx)),
          y: Math.max(-36, Math.min(36, curr.y + dy)),
        },
      };
    });
  };

  const activeFragment = FRAGMENTS.find((f) => f.id === activeId) ?? FRAGMENTS[7];

  return (
    <div className="border border-white/15 bg-[#050609] p-5 sm:p-8 space-y-6">
      {/* Header & Explicit Interactive Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <span className="font-mono-tech text-xs text-[#367BFF] block">
            Signature Interaction · Fragmented Identity
          </span>
          <p className="text-sm text-[#C5CAD6]">
            {isFragmented
              ? 'Drag any glyph fragment, hover to repel, or click a letter to inspect.'
              : 'Click Fragment or any letter in the BYTEPROWLER emblem to separate its components.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={isFragmented ? reassembleAll : scatterAll}
            className="inline-flex items-center gap-2 min-h-[42px] bg-[#367BFF] hover:bg-[#2A66DB] text-[#F0F2F8] px-4 py-2 text-xs font-mono-tech uppercase tracking-wider transition-colors cursor-pointer"
          >
            {isFragmented ? (
              <>
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reassemble</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Fragment Wordmark</span>
              </>
            )}
          </button>

          {isFragmented && (
            <button
              type="button"
              onClick={scatterAll}
              className="inline-flex items-center gap-2 min-h-[42px] border border-white/15 hover:border-white/40 text-[#C5CAD6] hover:text-[#F0F2F8] px-3.5 py-2 text-xs font-mono-tech uppercase tracking-wider transition-colors cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Scatter</span>
            </button>
          )}
        </div>
      </div>

      {/* Interactive Fragment Stage */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMoveStage}
        onPointerLeave={() => {
          setPointerPercent(null);
          setDraggingId(null);
        }}
        onPointerUp={() => setDraggingId(null)}
        className="relative h-[260px] sm:h-[340px] w-full overflow-hidden border border-white/10 bg-[#08090D] select-none touch-none"
      >
        {/* Subtle coordinate crosshairs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20"
        >
          <div className="h-px w-full bg-white/25" />
          <div className="w-px h-full bg-white/25 absolute" />
        </div>

        {FRAGMENTS.map((frag) => {
          const pos = positions[frag.id] ?? { x: frag.homeX, y: frag.homeY, rotate: 0 };
          const isSelected = activeId === frag.id;
          const isDragging = draggingId === frag.id;

          // Subtle pointer repulsion when fragmented
          let repelX = 0;
          let repelY = 0;
          if (isFragmented && pointerPercent && !isDragging && !reducedMotion) {
            const dx = pos.x - pointerPercent.x;
            const dy = pos.y - pointerPercent.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0.5 && dist < 24) {
              const force = ((24 - dist) / 24) * 5.5;
              repelX = (dx / dist) * force;
              repelY = (dy / dist) * force;
            }
          }

          return (
            <button
              key={frag.id}
              type="button"
              aria-label={`${frag.label}: ${frag.noteTitle}. ${
                isFragmented ? 'Use arrow keys to move or R to reassemble.' : 'Click to fragment.'
              }`}
              onPointerDown={(e) => {
                e.stopPropagation();
                setActiveId(frag.id);
                if (!isFragmented) {
                  scatterAll();
                  return;
                }
                setDraggingId(frag.id);
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              }}
              onClick={() => {
                setActiveId(frag.id);
                if (!isFragmented) scatterAll();
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  nudgeFragment(frag.id, -4, 0);
                } else if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  nudgeFragment(frag.id, 4, 0);
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  nudgeFragment(frag.id, 0, -4);
                } else if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  nudgeFragment(frag.id, 0, 4);
                }
              }}
              style={{
                left: `calc(50% + ${pos.x + repelX}%)`,
                top: `calc(50% + ${pos.y + repelY}%)`,
                transform: `translate(-50%, -50%) rotate(${pos.rotate}deg) scale(${
                  isDragging ? 1.18 : isSelected && isFragmented ? 1.08 : 1
                })`,
                transition: isDragging
                  ? 'none'
                  : reducedMotion
                    ? 'none'
                    : 'left 560ms cubic-bezier(0.16, 1, 0.3, 1), top 560ms cubic-bezier(0.16, 1, 0.3, 1), transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className={`absolute p-1 cursor-grab active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-[#367BFF] ${
                isSelected && isFragmented ? 'z-20' : 'z-10'
              }`}
            >
              <svg
                viewBox="0 0 48 64"
                className={`overflow-visible ${
                  frag.isBracket ? 'w-7 h-9 sm:w-10 sm:h-12' : 'w-6 h-8 sm:w-9 sm:h-12'
                }`}
                aria-hidden="true"
              >
                {frag.paths.map((d, idx) => (
                  <path
                    key={idx}
                    d={d}
                    fill={frag.isBracket ? 'none' : isSelected && isFragmented ? '#367BFF' : '#F0F2F8'}
                    fillRule="evenodd"
                    stroke={
                      frag.isBracket
                        ? isSelected && isFragmented
                          ? '#367BFF'
                          : '#F0F2F8'
                        : 'none'
                    }
                    strokeWidth={frag.isBracket ? 5.5 : 0}
                    className="transition-colors duration-200"
                  />
                ))}
                {frag.circle && (
                  <circle
                    cx={frag.circle.cx}
                    cy={frag.circle.cy}
                    r={frag.circle.r}
                    fill={isSelected && isFragmented ? '#F0F2F8' : '#367BFF'}
                  />
                )}
              </svg>
            </button>
          );
        })}
      </div>

      {/* Fragment Annotation Readout + Keyboard Nudge Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
        <div className="space-y-1 max-w-xl">
          <p className="font-mono-tech text-xs text-[#367BFF]">
            Selected Fragment · {activeFragment.noteTitle}
          </p>
          <p className="text-sm text-[#F0F2F8]">{activeFragment.noteBody}</p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono-tech text-[#C5CAD6]">
          <button
            type="button"
            onClick={() => nudgeFragment(activeId, -5, 0)}
            className="min-h-[38px] min-w-[38px] border border-white/15 hover:border-white/40 px-2.5 cursor-pointer"
            aria-label="Nudge selected fragment left"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => nudgeFragment(activeId, 0, -5)}
            className="min-h-[38px] min-w-[38px] border border-white/15 hover:border-white/40 px-2.5 cursor-pointer"
            aria-label="Nudge selected fragment up"
          >
            ↑
          </button>
          <button
            type="button"
            onClick={() => nudgeFragment(activeId, 0, 5)}
            className="min-h-[38px] min-w-[38px] border border-white/15 hover:border-white/40 px-2.5 cursor-pointer"
            aria-label="Nudge selected fragment down"
          >
            ↓
          </button>
          <button
            type="button"
            onClick={() => nudgeFragment(activeId, 5, 0)}
            className="min-h-[38px] min-w-[38px] border border-white/15 hover:border-white/40 px-2.5 cursor-pointer"
            aria-label="Nudge selected fragment right"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}

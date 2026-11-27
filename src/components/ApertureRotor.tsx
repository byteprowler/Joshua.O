import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ExhibitionLens } from '../types/portfolio';

interface ApertureRotorProps {
  lens: ExhibitionLens;
  onChangeLens: (lens: ExhibitionLens) => void;
  reducedMotion: boolean;
}

const LENSES: Array<{
  id: ExhibitionLens;
  code: string;
  label: string;
  angle: number;
  note: string;
}> = [
  {
    id: 'midnight',
    code: '01',
    label: 'Midnight',
    angle: 0,
    note: 'Obsidian Exhibition Contrast',
  },
  {
    id: 'editorial',
    code: '02',
    label: 'Editorial',
    angle: 120,
    note: 'Asymmetric Broadsheet Axis',
  },
  {
    id: 'kinetic',
    code: '03',
    label: 'Kinetic',
    angle: 240,
    note: 'Chromatic Signal Field',
  },
];

export function ApertureRotor({ lens, onChangeLens, reducedMotion }: ApertureRotorProps) {
  const rotorRef = useRef<HTMLDivElement>(null);
  const [angle, setAngle] = useState<number>(() => {
    const initial = LENSES.find((l) => l.id === lens);
    return initial ? initial.angle : 0;
  });
  const [isDragging, setIsDragging] = useState(false);

  const snapToLens = (targetAngle: number) => {
    const normalized = ((targetAngle % 360) + 360) % 360;
    let closest = LENSES[0];
    let minDiff = 360;
    for (const item of LENSES) {
      const diff = Math.min(
        Math.abs(normalized - item.angle),
        360 - Math.abs(normalized - item.angle)
      );
      if (diff < minDiff) {
        minDiff = diff;
        closest = item;
      }
    }
    onChangeLens(closest.id);
  };

  const updateAngleFromPointer = (clientX: number, clientY: number) => {
    const rect = rotorRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const rad = Math.atan2(clientY - cy, clientX - cx);
    const deg = Math.round((rad * 180) / Math.PI + 90);
    const normalized = ((deg % 360) + 360) % 360;
    setAngle(normalized);
    snapToLens(normalized);
  };

  const stepAngle = (delta: number) => {
    const next = ((angle + delta) % 360 + 360) % 360;
    setAngle(next);
    snapToLens(next);
  };

  const selectPreset = (preset: (typeof LENSES)[number]) => {
    setAngle(preset.angle);
    onChangeLens(preset.id);
  };

  const currentLensInfo = LENSES.find((l) => l.id === lens) ?? LENSES[0];

  return (
    <div className="flex flex-col items-start gap-4 select-none">
      <div className="flex items-center justify-between w-full text-xs font-mono-tech text-[#C5CAD6]">
        <span>Viewfinder Aperture</span>
        <span className="tabular-nums text-[#367BFF]">
          {String(Math.round(angle)).padStart(3, '0')}°
        </span>
      </div>

      {/* Interactive Mechanical SVG Rotor */}
      <div
        ref={rotorRef}
        role="slider"
        tabIndex={0}
        aria-label="Exhibition viewfinder aperture angle"
        aria-valuemin={0}
        aria-valuemax={360}
        aria-valuenow={Math.round(angle)}
        aria-valuetext={`${currentLensInfo.label} lens at ${Math.round(angle)} degrees`}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
            e.preventDefault();
            stepAngle(30);
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
            e.preventDefault();
            stepAngle(-30);
          }
        }}
        onPointerDown={(e) => {
          setIsDragging(true);
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          updateAngleFromPointer(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (!isDragging) return;
          updateAngleFromPointer(e.clientX, e.clientY);
        }}
        onPointerUp={() => setIsDragging(false)}
        onPointerCancel={() => setIsDragging(false)}
        className={`relative w-52 h-52 sm:w-60 sm:h-60 flex items-center justify-center border border-white/15 bg-[#101827]/55 cursor-grab active:cursor-grabbing touch-none ${
          isDragging ? 'border-[#367BFF]' : 'hover:border-white/30'
        } transition-colors`}
      >
        {/* Corner Viewfinder Brackets Echoing Brand Logo */}
        <span
          aria-hidden="true"
          className="absolute top-2.5 right-2.5 w-4 h-4 border-t-2 border-r-2 border-[#F0F2F8]"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 left-2.5 w-4 h-4 border-b-2 border-l-2 border-[#F0F2F8]"
        />

        <svg
          viewBox="0 0 200 200"
          className="w-44 h-44 sm:w-48 sm:h-48 overflow-visible"
          aria-hidden="true"
        >
          {/* Outer Calibration Ring */}
          <circle
            cx="100"
            cy="100"
            r="84"
            fill="none"
            stroke="rgba(197, 202, 214, 0.18)"
            strokeWidth="1"
            strokeDasharray="3 6"
          />

          {/* Rotating Optical Dial */}
          <g
            style={{
              transform: `rotate(${angle}deg)`,
              transformOrigin: '100px 100px',
              transition: isDragging || reducedMotion ? 'none' : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle
              cx="100"
              cy="100"
              r="64"
              fill="none"
              stroke="rgba(240, 242, 248, 0.45)"
              strokeWidth="1.25"
            />
            {/* Three Detent Markers */}
            <line x1="100" y1="28" x2="100" y2="42" stroke="#367BFF" strokeWidth="2.5" />
            <line
              x1="162"
              y1="136"
              x2="150"
              y2="129"
              stroke="rgba(240,242,248,0.5)"
              strokeWidth="1.5"
            />
            <line
              x1="38"
              y1="136"
              x2="50"
              y2="129"
              stroke="rgba(240,242,248,0.5)"
              strokeWidth="1.5"
            />

            {/* Viewfinder Cutout Blades */}
            <path
              d="M72 86 V72 H86 M128 114 V128 H114"
              fill="none"
              stroke="#F0F2F8"
              strokeWidth="2.4"
            />
          </g>

          {/* Counter-Rotating Inner O-Ring from ByteProwler Wordmark */}
          <g
            style={{
              transform: `rotate(${-angle * 0.6}deg)`,
              transformOrigin: '100px 100px',
              transition: isDragging || reducedMotion ? 'none' : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <circle
              cx="100"
              cy="100"
              r="22"
              fill="none"
              stroke={lens === 'kinetic' ? '#7547D8' : '#367BFF'}
              strokeWidth="2.2"
              strokeDasharray="110 24"
            />
          </g>

          {/* Fixed Center Aperture Core */}
          <circle cx="100" cy="100" r="4.5" fill="#F0F2F8" />
        </svg>

        <span className="sr-only">Drag or use arrow keys to rotate the exhibition viewfinder</span>
      </div>

      {/* Accessible Non-Drag Controls + Preset Lens Selector */}
      <div className="flex flex-wrap items-center gap-2 w-full">
        <button
          type="button"
          onClick={() => stepAngle(-30)}
          aria-label="Rotate aperture counter-clockwise"
          className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center border border-white/15 hover:border-white/40 text-[#C5CAD6] hover:text-[#F0F2F8] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => stepAngle(30)}
          aria-label="Rotate aperture clockwise"
          className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center border border-white/15 hover:border-white/40 text-[#C5CAD6] hover:text-[#F0F2F8] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-1 flex-1 justify-end">
          {LENSES.map((item) => {
            const active = item.id === lens;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectPreset(item)}
                aria-pressed={active}
                className={`min-h-[40px] px-2.5 py-1.5 text-xs font-mono-tech transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#367BFF] text-[#F0F2F8]'
                    : 'border border-white/15 text-[#C5CAD6] hover:text-[#F0F2F8] hover:border-white/35'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-xs text-[#C5CAD6]/80">
        Active lens: <span className="text-[#F0F2F8] font-medium">{currentLensInfo.note}</span>
      </p>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Pause, Play, VolumeX } from 'lucide-react';
import { PreviewVideoConfig } from '../types/portfolio';

interface ProjectPreviewMediaProps {
  slug: string;
  title: string;
  thumbnail: string;
  thumbnailAlt: string;
  previewVideo?: PreviewVideoConfig;
  reducedMotion: boolean;
  activePreviewSlug: string | null;
  onActivatePreview: (slug: string | null) => void;
  aspectClass?: string;
}

export function ProjectPreviewMedia({
  slug,
  title,
  thumbnail,
  thumbnailAlt,
  previewVideo,
  reducedMotion,
  activePreviewSlug,
  onActivatePreview,
  aspectClass = 'aspect-[16/10]',
}: ProjectPreviewMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasLoadedVideo, setHasLoadedVideo] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [imageError, setImageError] = useState(false);

  const saveDataEnabled =
    typeof navigator !== 'undefined' &&
    'connection' in navigator &&
    Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

  const canAutoHoverPlay = Boolean(previewVideo) && !reducedMotion && !saveDataEnabled && !videoFailed;
  const isExternallyActive = activePreviewSlug === slug;

  // Pause immediately if another project preview becomes active
  useEffect(() => {
    if (!previewVideo || !videoRef.current) return;
    if (activePreviewSlug !== slug && isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, [activePreviewSlug, slug, isPlaying, previewVideo]);

  // Pause when project leaves viewport
  useEffect(() => {
    if (!previewVideo || !containerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && videoRef.current && !videoRef.current.paused) {
            videoRef.current.pause();
            setIsPlaying(false);
            if (activePreviewSlug === slug) {
              onActivatePreview(null);
            }
          }
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [previewVideo, slug, activePreviewSlug, onActivatePreview]);

  const startPlayback = async () => {
    if (!previewVideo || videoFailed) return;
    setHasLoadedVideo(true);
    onActivatePreview(slug);
    window.requestAnimationFrame(async () => {
      if (!videoRef.current) return;
      try {
        await videoRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    });
  };

  const stopPlayback = () => {
    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
    setIsPlaying(false);
    if (activePreviewSlug === slug) {
      onActivatePreview(null);
    }
  };

  const toggleManualPlayback = () => {
    if (isPlaying) {
      stopPlayback();
    } else {
      void startPlayback();
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        if (canAutoHoverPlay) void startPlayback();
      }}
      onMouseLeave={() => {
        if (previewVideo) stopPlayback();
      }}
      onFocus={() => {
        if (canAutoHoverPlay) void startPlayback();
      }}
      onBlur={(e) => {
        if (previewVideo && !e.currentTarget.contains(e.relatedTarget as Node)) {
          stopPlayback();
        }
      }}
      className={`relative w-full overflow-hidden bg-[#08090D] ${aspectClass}`}
    >
      {/* Verified Static Thumbnail / Poster Layer */}
      {!imageError ? (
        <img
          src={previewVideo?.poster ?? thumbnail}
          alt={thumbnailAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] ${
            isPlaying && isExternallyActive ? 'opacity-0' : 'opacity-100'
          }`}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#101827] p-6 text-center">
          <span className="font-display text-lg font-bold text-[#F0F2F8]">{title}</span>
        </div>
      )}

      {/* Optional On-Demand Screen Recording Layer (rendered ONLY when previewVideo is configured) */}
      {previewVideo && !videoFailed && hasLoadedVideo && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster={previewVideo.poster}
          aria-label={previewVideo.ariaLabel}
          onError={() => {
            setVideoFailed(true);
            setIsPlaying(false);
          }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            isPlaying ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {previewVideo.webm && <source src={previewVideo.webm} type="video/webm" />}
          {previewVideo.mp4 && <source src={previewVideo.mp4} type="video/mp4" />}
          {previewVideo.captions && (
            <track kind="captions" src={previewVideo.captions} label="English captions" default />
          )}
        </video>
      )}

      {/* Accessible Manual Playback Controls (only shown when project supplies a video preview) */}
      {previewVideo && !videoFailed && (
        <div className="absolute bottom-3 right-3 z-20 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 bg-[#08090D]/85 px-2.5 py-1.5 text-[11px] font-mono-tech text-[#C5CAD6]">
            <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Muted</span>
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleManualPlayback();
            }}
            aria-label={isPlaying ? `Pause preview for ${title}` : `Play preview for ${title}`}
            aria-pressed={isPlaying}
            className="inline-flex items-center gap-1.5 min-h-[40px] bg-[#08090D]/90 hover:bg-[#367BFF] text-[#F0F2F8] border border-white/20 px-3 py-1.5 text-xs font-mono-tech transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Preview</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { FILM_CHAPTERS } from '../data/aureliaData';
import { SafeImage } from './SafeImage';

interface FilmShowcaseModalProps {
  open: boolean;
  onClose: () => void;
  reducedMotion: boolean;
  onBookFromFilm: () => void;
}

export function FilmShowcaseModal({
  open,
  onClose,
  reducedMotion,
  onBookFromFilm,
}: FilmShowcaseModalProps) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const chapter = FILM_CHAPTERS[chapterIndex];

  useEffect(() => {
    if (!open) return;
    setIsPlaying(!reducedMotion);
    setProgress(0);
  }, [open, reducedMotion]);

  useEffect(() => {
    if (!open || !isPlaying) return;
    const tickMs = 100;
    const totalMs = chapter.durationSeconds * 1000;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        const next = prev + (tickMs / totalMs) * 100;
        if (next >= 100) {
          setChapterIndex((idx) => (idx + 1) % FILM_CHAPTERS.length);
          return 0;
        }
        return next;
      });
    }, tickMs);
    return () => window.clearInterval(timer);
  }, [open, isPlaying, chapter.durationSeconds]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
      if (e.key === 'ArrowRight') {
        setChapterIndex((i) => (i + 1) % FILM_CHAPTERS.length);
        setProgress(0);
      }
      if (e.key === 'ArrowLeft') {
        setChapterIndex((i) => (i - 1 + FILM_CHAPTERS.length) % FILM_CHAPTERS.length);
        setProgress(0);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && dialogRef.current) {
        await dialogRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      setIsFullscreen(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="film-tour-title"
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-6xl bg-deep text-on-deep border border-white/20 overflow-hidden flex flex-col max-h-[94vh]"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/15">
          <div className="min-w-0">
            <h2
              id="film-tour-title"
              className="font-display text-2xl font-medium text-on-deep truncate"
            >
              Aurelia Care · 4K Guided Film Tour
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline font-mono text-xs text-accent-on-deep px-2 py-1">
              4K UHD Preview · Captioned
            </span>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] border border-white/25 text-on-deep hover:border-accent-on-deep cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close film tour"
              className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] border border-white/25 text-on-deep hover:border-accent-on-deep cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* High-res 16:9 viewport with Ken Burns motion */}
        <div className="relative aspect-video w-full bg-black overflow-hidden shrink-0">
          <SafeImage
            key={chapter.id}
            src={chapter.image}
            alt={chapter.imageAlt}
            className={`w-full h-full object-cover ${
              isPlaying && !reducedMotion ? 'ken-burns-active' : ''
            }`}
          />

          {/* Measured WCAG AAA Scrim */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(to top, rgba(10, 8, 6, 0.92) 0%, rgba(10, 8, 6, 0.45) 42%, rgba(10, 8, 6, 0.08) 100%)',
            }}
          />

          {/* Subtle chapter caption (covers <25% bottom strip) */}
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-mono text-accent-on-deep mb-1.5">
                Chapter {chapter.index} of 0{FILM_CHAPTERS.length} · {chapter.subtitle}
              </p>
              <h3 className="font-display text-2xl sm:text-4xl font-medium text-white leading-tight">
                {chapter.title}
              </h3>
              <p className="text-sm sm:text-base text-[#F2ECE1] mt-2 leading-relaxed">
                {chapter.caption}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookFromFilm();
              }}
              className="self-start sm:self-end shrink-0 min-h-[44px] px-5 py-2.5 text-sm font-semibold bg-accent-gold whitespace-nowrap cursor-pointer"
            >
              Arrange a Private Visit
            </button>
          </div>

          {/* Progress hairline */}
          <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
            <div
              className="h-full bg-[#F0C665] transition-all duration-100 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Controls & Chapters */}
        <div className="p-4 sm:px-6 sm:py-4 bg-[#120F0C] border-t border-white/15 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 overflow-y-auto">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setChapterIndex((i) => (i - 1 + FILM_CHAPTERS.length) % FILM_CHAPTERS.length);
                setProgress(0);
              }}
              aria-label="Previous chapter"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-white/25 text-on-deep hover:border-accent-on-deep cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause guided tour' : 'Play guided tour'}
              className="inline-flex items-center gap-2 min-h-[44px] px-4 bg-accent-gold text-sm font-semibold cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4" aria-hidden="true" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" aria-hidden="true" />
                  Play Tour
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setChapterIndex((i) => (i + 1) % FILM_CHAPTERS.length);
                setProgress(0);
              }}
              aria-label="Next chapter"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-white/25 text-on-deep hover:border-accent-on-deep cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Film chapters"
            className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0"
          >
            {FILM_CHAPTERS.map((item, idx) => {
              const active = idx === chapterIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setChapterIndex(idx);
                    setProgress(0);
                  }}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#F0C665] text-[#F0C665] bg-white/10'
                      : 'border-white/15 text-on-deep-muted hover:text-white'
                  }`}
                >
                  {item.index}. {item.title.split('&')[0].trim()}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

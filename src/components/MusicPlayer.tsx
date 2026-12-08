import { useCallback, useEffect, useRef, useState } from 'react';
import { Music, Pause, Play } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';

const music = PORTFOLIO_CONFIG.music;

const FADE_OUT_MS = 350;

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playerRef = useRef<HTMLDivElement | null>(null);
  const fadeRafRef = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [needsGesture, setNeedsGesture] = useState(false);

  const fadeTo = useCallback(
    (target: number, duration: number, onDone?: () => void) => {
      const audio = audioRef.current;
      if (!audio) return;

      cancelAnimationFrame(fadeRafRef.current);
      const destination = Math.min(1, Math.max(0, target));

      if (duration <= 0) {
        audio.volume = destination;
        onDone?.();
        return;
      }

      const origin = audio.volume;
      const startedAt = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / duration);
        audio.volume = Math.min(
          1,
          Math.max(0, origin + (destination - origin) * progress),
        );
        if (progress < 1) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          onDone?.();
        }
      };

      fadeRafRef.current = requestAnimationFrame(step);
    },
    [],
  );

  const attemptPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return Promise.resolve(false);

    audio.volume = 0;
    const playPromise = audio.play();
    if (!playPromise) return Promise.resolve(false);

    return playPromise
      .then(() => {
        setPlaying(true);
        setNeedsGesture(false);
        fadeTo(music.targetVolume, music.fadeInMs);
        return true;
      })
      .catch(() => false);
  }, [fadeTo]);

  useEffect(() => {
    if (!music.enabled) return;
    const audio = audioRef.current;
    if (!audio) return;

    let disposed = false;
    audio.volume = 0;

    const gestureEvents = [
      'pointerdown',
      'keydown',
      'touchstart',
      'wheel',
    ] as const;

    function removeGestureListeners() {
      gestureEvents.forEach((eventName) =>
        window.removeEventListener(eventName, onGesture),
      );
    }

    function addGestureListeners() {
      gestureEvents.forEach((eventName) =>
        window.addEventListener(eventName, onGesture, { passive: true }),
      );
    }

    function onGesture(event: Event) {
      if (playerRef.current?.contains(event.target as Node)) return;
      removeGestureListeners();
      void attemptPlay().then((started) => {
        if (!started && !disposed) addGestureListeners();
      });
    }

    if (music.autoplay) {
      void attemptPlay().then((started) => {
        if (!started && !disposed) {
          setNeedsGesture(true);
          addGestureListeners();
        }
      });
    } else {
      setNeedsGesture(true);
      addGestureListeners();
    }

    return () => {
      disposed = true;
      removeGestureListeners();
      cancelAnimationFrame(fadeRafRef.current);
    };
  }, [attemptPlay]);

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      setPlaying(false);
      fadeTo(0, FADE_OUT_MS, () => {
        audio.pause();
        audio.volume = 0;
      });
      return;
    }

    setNeedsGesture(false);
    void attemptPlay();
  };

  if (!music.enabled) return null;

  return (
    <>
      <audio ref={audioRef} src={music.src} loop={music.loop} preload="auto" />
      <div
        ref={playerRef}
        className="fixed bottom-2.5 right-2.5 z-40 flex max-w-[calc(100vw-1.25rem)] items-center gap-1.5 rounded-xl border border-white/70 bg-white/85 p-1 pr-1.5 shadow-[0_10px_24px_-14px_rgba(15,23,42,0.4)] backdrop-blur-xl sm:bottom-4 sm:right-4 sm:gap-2 sm:p-1.5 sm:pr-2"
      >
        <div className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-sky-400 to-sky-600 text-white shadow-inner sm:h-8 sm:w-8">
          {playing ? (
            <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
              {[0, 1, 2].map((bar) => (
                <span
                  key={bar}
                  className="animate-music-equalize h-full w-[2px] rounded-full bg-white"
                  style={{ animationDelay: `${bar * 0.15}s` }}
                />
              ))}
            </span>
          ) : (
            <Music className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
          )}
        </div>

        <div className="min-w-0">
          <p
            className="max-w-[78px] truncate text-[11px] font-semibold italic leading-tight text-slate-900 sm:max-w-[130px] sm:text-xs"
            title={music.title}
          >
            {music.title}
          </p>
          <p
            className="max-w-[78px] truncate text-[9px] leading-tight text-slate-500 sm:max-w-[130px] sm:text-[10px]"
            title={music.artist}
          >
            {music.artist}
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggle}
          aria-label={playing ? 'Jeda musik' : 'Putar musik'}
          className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-white transition-colors duration-200 hover:bg-slate-800 sm:h-7 sm:w-7"
        >
          {needsGesture && !playing ? (
            <span
              className="absolute inset-0 animate-ping rounded-full bg-sky-400/40"
              aria-hidden="true"
            />
          ) : null}
          {playing ? (
            <Pause className="h-3 w-3" strokeWidth={2.4} aria-hidden="true" />
          ) : (
            <Play className="ml-0.5 h-3 w-3" strokeWidth={2.4} aria-hidden="true" />
          )}
        </button>
      </div>
    </>
  );
}

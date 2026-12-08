import { useCallback, useEffect, useRef, useState } from 'react';
import { Music, Pause, Play } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';

const music = PORTFOLIO_CONFIG.music;

const FADE_OUT_MS = 350;
const INTRO_STORAGE_KEY = 'portfolio:intro';
const INTRO_DISMISSED_EVENT = 'portfolio:intro-dismissed';

type IntroState = 'asking' | 'music' | 'silent';

function readIntroState(): IntroState {
  if (typeof window === 'undefined') return 'asking';
  const stored = window.sessionStorage.getItem(INTRO_STORAGE_KEY);
  return stored === 'music' || stored === 'silent' ? stored : 'asking';
}

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playerRef = useRef<HTMLDivElement | null>(null);
  const enterButtonRef = useRef<HTMLButtonElement | null>(null);
  const fadeRafRef = useRef(0);
  const startedRef = useRef(false);
  const [introState, setIntroState] = useState<IntroState>(readIntroState);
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
        startedRef.current = true;
        setPlaying(true);
        setNeedsGesture(false);
        fadeTo(music.targetVolume, music.fadeInMs);
        return true;
      })
      .catch(() => false);
  }, [fadeTo]);

  const dismissIntro = useCallback((next: 'music' | 'silent') => {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, next);
    setIntroState(next);
    window.dispatchEvent(new CustomEvent(INTRO_DISMISSED_EVENT));
  }, []);

  useEffect(() => {
    if (!music.enabled || introState !== 'asking') return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [introState]);

  useEffect(() => {
    if (!music.enabled || introState !== 'asking') return;
    enterButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismissIntro('silent');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [introState, dismissIntro]);

  useEffect(() => {
    if (!music.enabled) return;
    if (introState !== 'music') return;

    const audio = audioRef.current;
    if (!audio) return;
    if (startedRef.current || !audio.paused) return;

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
  }, [attemptPlay, introState]);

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

  const handleEnterWithMusic = () => {
    void attemptPlay();
    dismissIntro('music');
  };

  const handleEnterSilent = () => {
    dismissIntro('silent');
  };

  if (!music.enabled) return null;

  return (
    <>
      <audio ref={audioRef} src={music.src} loop={music.loop} preload="auto" />

      {introState === 'asking' ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="intro-title"
        >
          <div className="animate-project-enter w-full max-w-sm rounded-3xl border border-white/70 bg-white/95 p-7 text-center shadow-2xl shadow-slate-950/30">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-sky-600 text-white shadow-lg shadow-sky-500/30">
              <Music className="h-6 w-6" strokeWidth={2.2} aria-hidden="true" />
            </div>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-sky-600">
              Yahya Zarkasi Nur
            </p>
            <h2
              id="intro-title"
              className="mt-2 font-display text-2xl font-semibold text-slate-900"
            >
              Halo, selamat datang
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Aktifkan musik latar untuk pengalaman yang lebih hidup — memutar
              “{music.title}” oleh {music.artist}.
            </p>

            <button
              ref={enterButtonRef}
              type="button"
              onClick={handleEnterWithMusic}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-slate-800"
            >
              <Play
                className="h-4 w-4"
                strokeWidth={2.4}
                aria-hidden="true"
              />
              Masuk dengan Musik
            </button>
            <button
              type="button"
              onClick={handleEnterSilent}
              className="mt-2 w-full rounded-full px-5 py-2.5 text-xs font-medium text-slate-500 transition-colors duration-200 hover:text-slate-900"
            >
              Masuk tanpa musik
            </button>
            <p className="mt-3 text-[10px] leading-relaxed text-slate-400">
              Musik mulai diputar setelah Anda menekan tombol.
            </p>
          </div>
        </div>
      ) : null}

      {introState !== 'asking' ? (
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
              <Music
                className="h-3.5 w-3.5"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            )}
          </div>

          <div className="min-w-0">
            <p
              className="max-w-[78px] truncate text-[11px] font-semibold leading-tight text-slate-900 sm:max-w-[130px] sm:text-xs"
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
              <Play
                className="ml-0.5 h-3 w-3"
                strokeWidth={2.4}
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      ) : null}
    </>
  );
}

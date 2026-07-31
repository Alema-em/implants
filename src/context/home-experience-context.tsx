import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { HERO_AUDIO_SRC } from "@/lib/hero-audio";

type HomeExperienceContextValue = {
  loaderDone: boolean;
  loaderExiting: boolean;
  heroRevealed: boolean;
  completeLoader: () => void;
  beginLoaderExit: () => void;
  unlockHeroAudio: () => void;
  beginLoaderAudio: () => void;
};

const HomeExperienceContext = createContext<HomeExperienceContextValue | null>(null);

const LOADER_KEY = "implants-loader-seen";
const TARGET_VOLUME = 0.58;
const HERO_HOLD_AFTER_REVEAL_MS = 4500;
const FADE_OUT_MS = 2000;
const RETURN_VISIT_HOLD_MS = 3500;

export function HomeExperienceProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const introActive = useRef(false);
  const stopTimer = useRef<number | null>(null);
  const fadeTimer = useRef<number | null>(null);
  const skippedLoader = useRef(false);
  const heroRevealedRef = useRef(false);
  const [loaderDone, setLoaderDone] = useState(false);
  const [loaderExiting, setLoaderExiting] = useState(false);
  const [heroRevealed, setHeroRevealed] = useState(false);

  const clearTimers = useCallback(() => {
    if (fadeTimer.current) {
      window.clearInterval(fadeTimer.current);
      fadeTimer.current = null;
    }
    if (stopTimer.current) {
      window.clearTimeout(stopTimer.current);
      stopTimer.current = null;
    }
  }, []);

  const fadeVolume = useCallback((to: number, ms: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeTimer.current) window.clearInterval(fadeTimer.current);
    const from = audio.volume;
    const start = performance.now();
    fadeTimer.current = window.setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / ms);
      audio.volume = from + (to - from) * t;
      if (t >= 1 && fadeTimer.current) {
        window.clearInterval(fadeTimer.current);
        fadeTimer.current = null;
      }
    }, 16);
  }, []);

  const scheduleHeroFadeOut = useCallback(
    (holdMs: number) => {
      clearTimers();
      stopTimer.current = window.setTimeout(() => {
        fadeVolume(0, FADE_OUT_MS);
        window.setTimeout(() => audioRef.current?.pause(), FADE_OUT_MS + 120);
      }, holdMs);
    },
    [clearTimers, fadeVolume],
  );

  const unlockHeroAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const startAudible = async () => {
      try {
        audio.muted = false;
        const finished = audio.paused && (audio.ended || audio.volume < 0.04);
        const needsRestart = finished;

        if (needsRestart) {
          clearTimers();
          introActive.current = false;
          audio.currentTime = 0;
          audio.volume = 0;
        }

        if (audio.paused) await audio.play();

        if (!introActive.current || needsRestart) {
          introActive.current = true;
          fadeVolume(TARGET_VOLUME, 700);
          if (heroRevealedRef.current) {
            scheduleHeroFadeOut(
              skippedLoader.current ? RETURN_VISIT_HOLD_MS : HERO_HOLD_AFTER_REVEAL_MS,
            );
          }
        } else if (audio.volume < TARGET_VOLUME * 0.5) {
          fadeVolume(TARGET_VOLUME, 450);
        }
      } catch {
        /* blocked until next gesture */
      }
    };

    void startAudible();
  }, [clearTimers, fadeVolume, scheduleHeroFadeOut]);

  const beginLoaderAudio = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || introActive.current) return;

    try {
      audio.muted = true;
      audio.volume = 0;
      audio.currentTime = 0;
      await audio.play();
      introActive.current = true;
    } catch {
      audio.muted = false;
    }
  }, []);

  const tryMutedAutoplay = useCallback(async () => {
    if (skippedLoader.current) return;
    await beginLoaderAudio();
  }, [beginLoaderAudio]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = sessionStorage.getItem(LOADER_KEY);
    if (seen === "1") {
      skippedLoader.current = true;
      setLoaderDone(true);
      setHeroRevealed(true);
    }
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onReady = () => void tryMutedAutoplay();
    if (audio.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) onReady();
    else audio.addEventListener("canplay", onReady, { once: true });

    return () => {
      audio.removeEventListener("canplay", onReady);
      clearTimers();
    };
  }, [clearTimers, tryMutedAutoplay]);

  useEffect(() => {
    const onGesture = () => unlockHeroAudio();
    document.addEventListener("pointerdown", onGesture, { once: true, capture: true });
    return () => document.removeEventListener("pointerdown", onGesture, { capture: true });
  }, [unlockHeroAudio]);

  useEffect(() => {
    heroRevealedRef.current = heroRevealed;
    if (!heroRevealed || !introActive.current) return;
    const hold = skippedLoader.current ? RETURN_VISIT_HOLD_MS : HERO_HOLD_AFTER_REVEAL_MS;
    scheduleHeroFadeOut(hold);
    return clearTimers;
  }, [heroRevealed, scheduleHeroFadeOut, clearTimers]);

  useEffect(() => {
    if (!heroRevealed || !skippedLoader.current) return;
    const onGesture = () => {
      unlockHeroAudio();
      scheduleHeroFadeOut(RETURN_VISIT_HOLD_MS);
    };
    document.addEventListener("pointerdown", onGesture, { once: true, capture: true });
    return () => document.removeEventListener("pointerdown", onGesture, { capture: true });
  }, [heroRevealed, unlockHeroAudio, scheduleHeroFadeOut]);

  const beginLoaderExit = useCallback(() => {
    setLoaderExiting(true);
    unlockHeroAudio();
  }, [unlockHeroAudio]);

  const completeLoader = useCallback(() => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem(LOADER_KEY, "1");
    }
    setLoaderDone(true);
    unlockHeroAudio();
    window.setTimeout(() => setHeroRevealed(true), 60);
  }, [unlockHeroAudio]);

  return (
    <HomeExperienceContext.Provider
      value={{
        loaderDone,
        loaderExiting,
        heroRevealed,
        completeLoader,
        beginLoaderExit,
        unlockHeroAudio,
        beginLoaderAudio,
      }}
    >
      <audio
        ref={audioRef}
        src={HERO_AUDIO_SRC}
        preload="auto"
        className="sr-only"
        aria-hidden
      />
      {children}
    </HomeExperienceContext.Provider>
  );
}

export function useHomeExperience() {
  const ctx = useContext(HomeExperienceContext);
  if (!ctx) throw new Error("useHomeExperience must be used within HomeExperienceProvider");
  return ctx;
}

export function useOptionalHomeExperience() {
  return useContext(HomeExperienceContext);
}

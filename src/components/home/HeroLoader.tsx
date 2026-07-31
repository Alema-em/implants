import { useCallback, useEffect, useRef, useState } from "react";
import { BRAND } from "@/lib/brand";
import { images } from "@/lib/images";
import { useHomeExperience } from "@/context/home-experience-context";
import { cn } from "@/lib/utils";

const TIMELINE_MS = 3200;
const EXIT_MS = 650;

function LoaderAudioBars() {
  return (
    <div className="loader-audio" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className="loader-audio__bar"
          style={{ animationDelay: `${i * 0.12}s` }}
        />
      ))}
    </div>
  );
}

export function HeroLoader() {
  const { loaderDone, completeLoader, beginLoaderExit, unlockHeroAudio, beginLoaderAudio } =
    useHomeExperience();
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [ready, setReady] = useState(false);
  const exitStarted = useRef(false);

  const triggerExit = useCallback(() => {
    if (exitStarted.current || loaderDone) return;
    exitStarted.current = true;
    setExiting(true);
    beginLoaderExit();
    window.setTimeout(completeLoader, EXIT_MS);
  }, [beginLoaderExit, completeLoader, loaderDone]);

  useEffect(() => {
    if (loaderDone) return;
    void beginLoaderAudio();
  }, [beginLoaderAudio, loaderDone]);

  useEffect(() => {
    if (loaderDone) return;
    const img = new Image();
    img.src = images.hero;
    img.onload = () => setReady(true);
    img.onerror = () => setReady(true);
    const t = window.setTimeout(() => setReady(true), 400);
    return () => window.clearTimeout(t);
  }, [loaderDone]);

  useEffect(() => {
    if (loaderDone) return;
    const start = performance.now();
    const tick = window.setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / TIMELINE_MS);
      setProgress((1 - Math.pow(1 - t, 1.7)) * 100);
    }, 32);
    const finish = window.setTimeout(triggerExit, TIMELINE_MS);
    return () => {
      window.clearInterval(tick);
      window.clearTimeout(finish);
    };
  }, [loaderDone, triggerExit]);

  if (loaderDone) return null;

  return (
    <div
      className={cn(
        "loader-shell",
        ready && "loader-shell--ready",
        exiting && "loader-shell--exit",
      )}
      role="status"
      aria-live="polite"
      aria-label="Loading"
      onPointerDownCapture={() => unlockHeroAudio()}
    >
      <div className="loader-bg-wrap" aria-hidden>
        <img src={images.hero} alt="" className="loader-bg" />
      </div>
      <div className="loader-overlay" aria-hidden />
      <div className="loader-grain" aria-hidden />
      <div className="loader-sweep" aria-hidden />

      <div className="loader-frame loader-frame--tl" aria-hidden />
      <div className="loader-frame loader-frame--tr" aria-hidden />
      <div className="loader-frame loader-frame--bl" aria-hidden />
      <div className="loader-frame loader-frame--br" aria-hidden />

      <p className="loader-edition" aria-hidden>
        Launch · 2026
      </p>
      <p className="loader-coords drift-stamp drift-stamp--slow" aria-hidden>
        28.37° N · {BRAND.city}
      </p>

      <LoaderAudioBars />

      <div className="loader-split">
        <div className="loader-split__main">
          <div className="loader-meta">
            <p className="loader-eyebrow">Volume 01</p>
            <span className="loader-meta__rule" />
            <p className="loader-meta__idx">01 / 03</p>
          </div>
          <h1 className="loader-wordmark" aria-label={BRAND.name}>
            {BRAND.name.split("").map((char, i) => (
              <span
                key={i}
                className="loader-wordmark__char"
                style={{ animationDelay: `${0.35 + i * 0.045}s` }}
              >
                {char}
              </span>
            ))}
          </h1>
          <p className="loader-tagline">{BRAND.tagline}</p>
          <div className="loader-draw">
            <div
              className="loader-draw__bar"
              style={{ width: `${Math.min(100, progress * 1.15)}%` }}
            />
          </div>
          <p className="loader-origin">Implants Nursery · {BRAND.city}</p>
        </div>

        <div className="loader-split__aside">
          <p className="loader-aside-text">
            Ceramic planters curated for considered Indian homes. Each piece is inspected, packed,
            and shipped from {BRAND.fullLocation}.
          </p>
          <button type="button" className="loader-enter loader-enter--pulse" onClick={triggerExit}>
            Enter the collection
            <span className="loader-enter__arrow" aria-hidden>
              →
            </span>
          </button>
        </div>
      </div>

      <div className="loader-progress" aria-hidden>
        <div className="loader-progress__bar" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}

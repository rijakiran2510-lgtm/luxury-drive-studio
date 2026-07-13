import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import loaderVideo from "@/assets/loader.mp4.asset.json";

const WORDS = ["Luxury", "Performance", "Precision", "Trust"];
const DURATION = 4200; // how long the loader runs, in ms

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [hidden, setHidden] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const doneCalled = useRef(false);

  useEffect(() => {
    const finish = () => {
      if (doneCalled.current) return;
      doneCalled.current = true;
      setProgress(100);
      setHidden(true);
      setTimeout(onDone, 700);
    };

    const wordTimer = setInterval(
      () => setWordIndex((i) => (i + 1) % WORDS.length),
      800,
    );

    // Self-driving progress so the loader always animates smoothly,
    // even while the background video is still buffering.
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / DURATION) * 100));
      setProgress(pct);
      if (pct >= 100) {
        finish();
      } else {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);

    // Best-effort playback of the decorative background video.
    videoRef.current?.play().catch(() => {
      /* autoplay may be blocked — progress timer still drives the loader */
    });

    return () => {
      clearInterval(wordTimer);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-background"
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          {/* Cinematic background video */}
          <video
            ref={videoRef}
            src={loaderVideo.url}
            muted
            autoPlay
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/70" />

          <div className="relative z-10 flex w-full max-w-xl flex-col items-center gap-5 px-6 text-center sm:gap-6">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-accent animate-glow-pulse" />
              <span className="text-xs font-semibold uppercase tracking-[0.4em] text-muted-foreground sm:text-sm sm:tracking-[0.5em]">
                Car Home
              </span>
            </div>

            <h1 className="font-serif-italic text-5xl leading-none sm:text-6xl">
              <span className="text-gradient">
                {String(progress).padStart(3, "0")}
              </span>
            </h1>

            <div className="h-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={WORDS[wordIndex]}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="text-xs uppercase tracking-[0.35em] text-foreground/80 sm:text-sm sm:tracking-[0.4em]"
                >
                  {WORDS[wordIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Progress track */}
            <div className="relative h-px w-72 max-w-[80vw] overflow-hidden bg-border">
              <div
                className="h-full bg-gradient-accent transition-[width] duration-100 ease-out"
                style={{ width: `${progress}%` }}
              />
              <span
                className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_12px_2px_var(--primary)]"
                style={{ left: `calc(${progress}% - 3px)` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

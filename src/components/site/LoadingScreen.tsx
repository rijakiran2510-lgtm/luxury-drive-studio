import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import jeepImage from "@/assets/jeep-loader.png.asset.json";

const WORDS = ["Luxury", "Performance", "Precision", "Trust"];
const DURATION = 2600; // total loading time in ms

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [hidden, setHidden] = useState(false);
  const doneCalled = useRef(false);

  const finish = () => {
    if (doneCalled.current) return;
    doneCalled.current = true;
    setProgress(100);
    setHidden(true);
    setTimeout(onDone, 800);
  };

  useEffect(() => {
    const wordTimer = setInterval(
      () => setWordIndex((i) => (i + 1) % WORDS.length),
      700,
    );

    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / DURATION) * 100));
      setProgress(pct);
      if (pct >= 100) {
        finish();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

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
          {/* Ambient glow */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 h-[60vh] w-[60vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
          </div>

          <div className="relative z-10 flex w-full max-w-xl flex-col items-center gap-6 px-6 text-center">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-accent animate-glow-pulse" />
              <span className="text-sm font-semibold uppercase tracking-[0.5em] text-muted-foreground">
                Car Home
              </span>
            </div>

            {/* Animated Jeep driving in */}
            <div className="relative w-full">
              <motion.img
                src={jeepImage.url}
                alt="Car Home loading"
                width={620}
                height={620}
                initial={{ x: -40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto w-full max-w-[420px] select-none"
              />
              <motion.div
                aria-hidden
                className="absolute left-0 right-0 top-[62%] mx-auto h-8 bg-gradient-to-r from-transparent via-primary/25 to-transparent blur-md"
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
            </div>

            <h1 className="font-serif-italic text-4xl leading-none sm:text-6xl">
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
                  className="text-sm uppercase tracking-[0.4em] text-foreground/80"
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

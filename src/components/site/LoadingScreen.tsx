import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import jeepVideo from "@/assets/jeep-loader.mp4.asset.json";

const WORDS = ["Luxury", "Performance", "Precision", "Innovation"];

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [hidden, setHidden] = useState(false);
  const doneCalled = useRef(false);

  const finish = () => {
    if (doneCalled.current) return;
    doneCalled.current = true;
    setHidden(true);
    // allow exit animation to play
    setTimeout(onDone, 800);
  };

  useEffect(() => {
    // Rotating words
    const wordTimer = setInterval(
      () => setWordIndex((i) => (i + 1) % WORDS.length),
      900,
    );

    // Smooth progress that eases toward 100 and completes on window load
    let raf = 0;
    let current = 0;
    let loaded = false;

    const onLoad = () => {
      loaded = true;
    };
    if (document.readyState === "complete") loaded = true;
    else window.addEventListener("load", onLoad);

    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      // Target grows to ~92% over time, jumps to 100 once assets are loaded.
      const target = loaded ? 100 : Math.min(92, (elapsed / 2600) * 100);
      current += (target - current) * 0.08;
      const shown = Math.min(100, Math.round(current));
      setProgress(shown);
      if (shown >= 100) {
        finish();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Hard safety timeout — never hang.
    const safety = setTimeout(finish, 6000);

    return () => {
      clearInterval(wordTimer);
      cancelAnimationFrame(raf);
      clearTimeout(safety);
      window.removeEventListener("load", onLoad);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {!hidden && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background overflow-hidden"
          exit={{ opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          {/* Video backdrop */}
          <video
            className="absolute inset-0 h-full w-full object-cover opacity-40"
            src={jeepVideo.url}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />

          <div className="relative z-10 flex flex-col items-center gap-8 px-6 text-center">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-accent animate-glow-pulse" />
              <span className="text-sm font-semibold tracking-[0.5em] text-muted-foreground uppercase">
                Car Home
              </span>
            </div>

            <h1 className="font-serif-italic text-5xl sm:text-7xl leading-none">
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
                  transition={{ duration: 0.4 }}
                  className="text-sm tracking-[0.4em] uppercase text-foreground/80"
                >
                  {WORDS[wordIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="h-px w-64 max-w-[80vw] overflow-hidden bg-border">
              <div
                className="h-full bg-gradient-accent transition-[width] duration-200 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

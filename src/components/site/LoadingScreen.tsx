import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import loaderVideo from "@/assets/loader.mp4.asset.json";

const WORDS = ["Luxury", "Performance", "Precision", "Trust"];
const MAX_DURATION = 9000; // safety fallback in ms if the video never fires "ended"

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [hidden, setHidden] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const doneCalled = useRef(false);

  const finish = () => {
    if (doneCalled.current) return;
    doneCalled.current = true;
    setProgress(100);
    setHidden(true);
    setTimeout(onDone, 700);
  };

  useEffect(() => {
    const wordTimer = setInterval(
      () => setWordIndex((i) => (i + 1) % WORDS.length),
      800,
    );

    const video = videoRef.current;
    const onTime = () => {
      if (!video || !video.duration) return;
      setProgress(Math.min(100, Math.round((video.currentTime / video.duration) * 100)));
    };
    video?.addEventListener("timeupdate", onTime);
    video?.addEventListener("ended", finish);
    video?.play().catch(() => {
      /* autoplay may be blocked — fallback timer handles it */
    });

    const fallback = setTimeout(finish, MAX_DURATION);

    return () => {
      clearInterval(wordTimer);
      clearTimeout(fallback);
      video?.removeEventListener("timeupdate", onTime);
      video?.removeEventListener("ended", finish);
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
          {/* Cinematic video */}
          <video
            ref={videoRef}
            src={loaderVideo.url}
            muted
            autoPlay
            playsInline
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/40 to-background/70" />

          <div className="relative z-10 flex w-full max-w-xl flex-col items-center gap-6 px-6 text-center">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-accent animate-glow-pulse" />
              <span className="text-sm font-semibold uppercase tracking-[0.5em] text-muted-foreground">
                Car Home
              </span>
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

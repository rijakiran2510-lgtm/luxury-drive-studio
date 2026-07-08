import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import jeepVideo from "@/assets/jeep-loader.mp4.asset.json";

const WORDS = ["Luxury", "Performance", "Precision", "Innovation"];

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
    // allow the cinematic exit animation to play
    setTimeout(onDone, 900);
  };

  useEffect(() => {
    // Rotating words
    const wordTimer = setInterval(
      () => setWordIndex((i) => (i + 1) % WORDS.length),
      900,
    );

    const video = videoRef.current;

    // Drive progress from the loader video's own timeline so the reveal
    // lands exactly on the ending frame of the animation.
    const onTime = () => {
      if (!video || !video.duration) return;
      const pct = Math.min(
        100,
        Math.round((video.currentTime / video.duration) * 100),
      );
      setProgress(pct);
    };
    // When the animation reaches its end, hand off to the home page.
    const onEnded = () => finish();

    if (video) {
      video.addEventListener("timeupdate", onTime);
      video.addEventListener("ended", onEnded);
      video.play().catch(() => {});
    }

    // Hard safety timeout — never hang if the video can't play.
    const safety = setTimeout(finish, 11000);

    return () => {
      clearInterval(wordTimer);
      clearTimeout(safety);
      if (video) {
        video.removeEventListener("timeupdate", onTime);
        video.removeEventListener("ended", onEnded);
      }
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
          {/* Video backdrop — plays once and reveals the site on its ending */}
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover opacity-60"
            src={jeepVideo.url}
            autoPlay
            muted
            playsInline
            preload="auto"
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

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, ChevronRight } from "lucide-react";
import suvVideo from "@/assets/suv-hero.mp4.asset.json";

const ROTATING = ["Luxury", "Performance", "Electric", "Sports", "SUV", "Executive"];

export function Hero() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % ROTATING.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden">
      {/* Video background */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={suvVideo.url}
        autoPlay
        muted
        loop
        playsInline
        poster=""
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 pt-28 pb-40">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-5 inline-flex w-fit items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium tracking-[0.3em] uppercase text-muted-foreground"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gradient-accent" />
          Premium Automobiles
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl"
        >
          Drive Beyond{" "}
          <span className="font-serif-italic text-gradient">Luxury</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-4 flex items-center gap-3 text-2xl text-muted-foreground sm:text-3xl"
        >
          <span>Curated</span>
          <span className="relative inline-block h-9 min-w-[7rem] overflow-hidden">
            {ROTATING.map((word, i) => (
              <motion.span
                key={word}
                className="absolute left-0 font-serif-italic text-foreground"
                animate={{
                  y: idx === i ? 0 : idx > i ? -40 : 40,
                  opacity: idx === i ? 1 : 0,
                }}
                transition={{ duration: 0.4 }}
              >
                {word}
              </motion.span>
            ))}
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground"
        >
          Explore an exclusive collection of the world's finest automobiles —
          inspected, verified, and delivered with white-glove care across
          Pakistan.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.75 }}
          className="mt-9 flex flex-wrap gap-4"
        >
          <a
            href="#inventory"
            className="group flex items-center gap-2 rounded-full bg-gradient-accent px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
          >
            Browse Inventory
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border bg-secondary/40 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-primary"
          >
            Book Test Drive
          </a>
        </motion.div>
      </div>

      {/* Floating search panel */}
      <SearchPanel />
    </section>
  );
}

function SearchPanel() {
  return (
    <motion.form
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.9 }}
      onSubmit={(e) => {
        e.preventDefault();
        document.getElementById("inventory")?.scrollIntoView({ behavior: "smooth" });
      }}
      className="absolute inset-x-4 bottom-6 z-20 mx-auto grid max-w-5xl grid-cols-2 gap-3 rounded-2xl glass-strong p-4 shadow-luxury sm:grid-cols-3 lg:bottom-10 lg:grid-cols-5"
    >
      <Field label="Brand" options={["Any Brand", "Aurelia", "Voltaire", "Meridian", "Strada"]} />
      <Field label="Type" options={["Any Type", "Sports", "Sedan", "SUV", "Electric", "Supercar"]} />
      <Field label="Fuel" options={["Any Fuel", "Petrol", "Electric", "Hybrid", "Diesel"]} />
      <Field label="Budget" options={["Any Budget", "Under 40 Lac", "40 Lac - 1 Cr", "Above 1 Cr"]} />
      <button
        type="submit"
        className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-accent py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] sm:col-span-1 lg:col-span-1"
      >
        <Search className="h-4 w-4" /> Search
      </button>
    </motion.form>
  );
}

function Field({ label, options }: { label: string; options: string[] }) {
  return (
    <label className="flex flex-col gap-1 rounded-xl border border-border/60 bg-background/40 px-3 py-2 text-left">
      <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      <select className="bg-transparent text-sm text-foreground outline-none">
        {options.map((o) => (
          <option key={o} value={o} className="bg-surface text-foreground">
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

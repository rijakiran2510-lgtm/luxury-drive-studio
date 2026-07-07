import { motion } from "framer-motion";
import { ArrowRight, Zap, Timer, Gauge } from "lucide-react";
import car5 from "@/assets/cars/car-5.jpg";
import { formatPrice } from "@/services/vehicleApi";

export function Featured() {
  return (
    <section id="featured" className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-accent/20 blur-[140px]" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-accent" /> Featured This Month
          </span>
          <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            The <span className="font-serif-italic text-gradient">Fenix</span> Track Edition
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
            A limited-run hypercar with a naturally aspirated V12 heart and a
            carbon monocoque chassis — engineered for those who refuse to
            compromise.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4">
            <Metric icon={<Gauge className="h-5 w-5" />} value="819" label="Horsepower" />
            <Metric icon={<Timer className="h-5 w-5" />} value="2.6s" label="0-100 km/h" />
            <Metric icon={<Zap className="h-5 w-5" />} value="355" label="Top km/h" />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#inventory"
              className="group flex items-center gap-2 rounded-full bg-gradient-accent px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
            >
              View Details
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <p className="text-sm text-muted-foreground">
              From <span className="text-lg font-semibold text-gradient">{formatPrice(98500000)}</span>
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-3xl gradient-border shadow-luxury">
            <img
              src={car5}
              alt="Fenix Track Edition supercar"
              loading="lazy"
              width={1280}
              height={800}
              className="w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-6 rounded-2xl glass-strong px-5 py-3 shadow-luxury">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Limited</p>
            <p className="text-sm font-semibold">Only 12 units worldwide</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Metric({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-border bg-surface/60 p-4">
      <span className="text-primary">{icon}</span>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
      <p className="text-[11px] uppercase tracking-widest text-muted-foreground">{label}</p>
    </div>
  );
}

import { motion } from "framer-motion";
import {
  Landmark,
  ShieldCheck,
  Repeat,
  ClipboardCheck,
  LifeBuoy,
  Wrench,
  Sparkles,
  Truck,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const SERVICES = [
  { icon: Landmark, title: "Luxury Financing" },
  { icon: ShieldCheck, title: "Insurance Assistance" },
  { icon: Repeat, title: "Trade-In Program" },
  { icon: ClipboardCheck, title: "Vehicle Inspection" },
  { icon: LifeBuoy, title: "Roadside Assistance" },
  { icon: Wrench, title: "Maintenance" },
  { icon: Sparkles, title: "Customization" },
  { icon: Truck, title: "Concierge Delivery" },
];

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="Services"
        title="Beyond the"
        highlight="Purchase"
        description="A complete ownership ecosystem — so the experience never ends at the sale."
      />
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-surface/60 p-6 transition-all hover:-translate-y-1 hover:border-primary/50"
          >
            <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-accent/10 blur-2xl transition-opacity group-hover:opacity-100" />
            <s.icon className="h-7 w-7 text-primary" />
            <h3 className="mt-5 text-base font-semibold">{s.title}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

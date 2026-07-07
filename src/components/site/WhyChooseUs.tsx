import { motion } from "framer-motion";
import {
  BadgeCheck,
  ShieldCheck,
  Wallet,
  Truck,
  Search,
  Headphones,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const ITEMS = [
  { icon: BadgeCheck, title: "Certified Luxury Vehicles", desc: "Every car authenticated and verified for provenance and condition." },
  { icon: ShieldCheck, title: "Warranty Included", desc: "Comprehensive coverage and extended protection on every purchase." },
  { icon: Wallet, title: "Flexible Financing", desc: "Tailored EMI plans and bank partnerships with instant pre-approval." },
  { icon: Truck, title: "Nationwide Delivery", desc: "White-glove doorstep delivery to any city across Pakistan." },
  { icon: Search, title: "200+ Point Inspection", desc: "Professional multi-point inspection with a transparent report." },
  { icon: Headphones, title: "Premium Support", desc: "Dedicated concierge available around the clock for every client." },
];

export function WhyChooseUs() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        center
        eyebrow="Why Car Home"
        title="A Standard"
        highlight="Above"
        description="We reimagined the luxury car experience — transparent, effortless, and unmistakably premium."
      />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="group rounded-2xl glass p-6 transition-colors hover:border-primary/40"
          >
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-accent text-primary-foreground transition-transform group-hover:scale-110">
              <item.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

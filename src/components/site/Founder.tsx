import { motion } from "framer-motion";
import { BadgeCheck, Building2, Car, HeartHandshake, Quote } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { CountUp } from "./CountUp";
import founderPhoto from "@/assets/founder-shabbir.png.asset.json";

const INDUSTRIES = [
  { icon: Building2, label: "Real Estate & Builders" },
  { icon: Car, label: "Car Showrooms" },
  { icon: HeartHandshake, label: "Public Welfare & Community" },
];

const TRUST = [
  { value: "1990", label: "Serving Since" },
  { end: 35, label: "Years of Experience", suffix: "+" },
  { end: 100, label: "Transparency Commitment", suffix: "%" },
  { end: 24, label: "Dedicated Support", suffix: "/7" },
] as { value?: string; end?: number; suffix?: string; label: string }[];


export function Founder() {
  return (
    <section id="founder" className="relative mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        center
        eyebrow="Leadership"
        title="About the"
        highlight="Founder"
        description="A legacy of integrity, transparency, and customer-first values — brought to Pakistan's automotive industry."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
        {/* Founder card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl gradient-border shadow-luxury"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <img
              src={founderPhoto.url}
              alt="Shabbir Hussain Mughal, Founder of Mughal Enterprises"
              width={820}
              height={1025}
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent" />

            <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full glass-strong px-3 py-1.5 text-[11px] font-semibold text-foreground">
              <BadgeCheck className="h-3.5 w-3.5 text-primary" /> Founder · Since 1990
            </span>

            <div className="absolute bottom-0 left-0 w-full p-6">
              <h3 className="text-2xl font-semibold tracking-tight">
                Shabbir Hussain Mughal
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Founder — Mughal Enterprises
              </p>
              {/* Signature */}
              <p className="mt-3 font-serif-italic text-2xl text-gradient">
                Shabbir H. Mughal
              </p>
              <div className="mt-1 h-px w-40 bg-gradient-accent" />
            </div>
          </div>
        </motion.div>

        {/* Bio + trust */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col gap-6"
        >
          <div className="rounded-3xl glass p-6 sm:p-8">
            <Quote className="h-8 w-8 text-primary/70" />
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Shabbir Hussain Mughal is the Founder of{" "}
              <span className="text-foreground">Mughal Enterprises</span>, a trusted
              business established in <span className="text-foreground">1990</span>.
              With decades of experience in real estate development, construction,
              automotive trading, and public service, he has built a reputation for
              integrity, transparency, and customer satisfaction. His vision is to
              leverage technology to make buying, selling, and renting vehicles in
              Pakistan more secure, transparent, and convenient.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {INDUSTRIES.map((it) => (
                <span
                  key={it.label}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background/40 px-3.5 py-2 text-xs font-medium"
                >
                  <it.icon className="h-3.5 w-3.5 text-primary" />
                  {it.label}
                </span>
              ))}
            </div>
          </div>

          {/* Trust counters */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {TRUST.map((t) => (
              <div
                key={t.label}
                className="rounded-2xl border border-border bg-surface/50 p-4 text-center"
              >
                {t.value !== undefined ? (
                  <span className="text-2xl font-semibold text-gradient sm:text-3xl">
                    {t.value}
                  </span>
                ) : (
                  <CountUp
                    end={t.end ?? 0}
                    suffix={t.suffix ?? ""}
                    className="text-2xl font-semibold text-gradient sm:text-3xl"
                  />
                )}

                <p className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground">
                  {t.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

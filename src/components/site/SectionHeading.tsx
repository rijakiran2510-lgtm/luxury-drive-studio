import { motion } from "framer-motion";

interface Props {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  center?: boolean;
}

export function SectionHeading({ eyebrow, title, highlight, description, center }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}
    >
      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-accent" />
        {eyebrow}
      </span>
      <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
        {title} {highlight && <span className="font-serif-italic text-gradient">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">{description}</p>
      )}
    </motion.div>
  );
}

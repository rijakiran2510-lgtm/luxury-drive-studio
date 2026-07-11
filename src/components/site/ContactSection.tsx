import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import suvVideo from "@/assets/suv-hero.mp4.asset.json";

const schema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name").max(80),
  phone: z.string().trim().min(7, "Enter a valid phone number").max(20),
  email: z.string().trim().email("Enter a valid email").max(120),
  city: z.string().trim().min(2, "Please enter your city").max(60),
  vehicle: z.string().trim().max(80).optional(),
  budget: z.string().trim().max(40).optional(),
  contactTime: z.string().max(40).optional(),
  message: z.string().trim().max(600).optional(),
});

type FormValues = z.infer<typeof schema>;

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    try {
      // Simulated submit — swap for a real endpoint (VITE_FORM_ENDPOINT).
      await new Promise((r) => setTimeout(r, 1200));
      void values;
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-20"
        src={suvVideo.url}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
      />
      <div className="absolute inset-0 bg-background/80" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Find Your Dream"
            highlight="Car Today"
            description="Share a few details and our concierge will reach out to arrange a private viewing or test drive."
          />

          <div className="mt-10 space-y-4">
            <Info icon={<MapPin className="h-5 w-5" />} title="Our Location" text="Main Peshawar Road, Rawalpindi" />
            <Info icon={<Clock className="h-5 w-5" />} title="Working Hours" text="Mon – Sat · 10:00 AM – 9:00 PM" />
            <Info icon={<Phone className="h-5 w-5" />} title="Call Us" text="0325-5603355" href="tel:+923255603355" />
            <Info
              icon={<MessageCircle className="h-5 w-5" />}
              title="WhatsApp"
              text="0325-5603355"
              href="https://wa.me/923255603355"
            />
            <Info icon={<Mail className="h-5 w-5" />} title="Email" text="carhubb2026@gmail.com" href="mailto:carhubb2026@gmail.com" />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl glass-strong p-6 shadow-luxury sm:p-8"
        >
          {status === "success" ? (
            <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
              <CheckCircle2 className="h-14 w-14 text-primary" />
              <h3 className="text-xl font-semibold">Inquiry Received</h3>
              <p className="max-w-xs text-sm text-muted-foreground">
                Thank you — our concierge will contact you shortly to confirm the details.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:border-primary"
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label="Full Name" error={errors.fullName?.message}>
                  <input {...register("fullName")} className="field" placeholder="John Doe" />
                </FormField>
                <FormField label="Phone Number" error={errors.phone?.message}>
                  <input {...register("phone")} className="field" placeholder="+92 300 0000000" />
                </FormField>
                <FormField label="Email" error={errors.email?.message}>
                  <input {...register("email")} className="field" placeholder="you@email.com" />
                </FormField>
                <FormField label="City" error={errors.city?.message}>
                  <input {...register("city")} className="field" placeholder="Lahore" />
                </FormField>
                <FormField label="Interested Vehicle">
                  <input {...register("vehicle")} className="field" placeholder="e.g. Obsidian GT" />
                </FormField>
                <FormField label="Budget">
                  <input {...register("budget")} className="field" placeholder="e.g. 4 - 5 Cr" />
                </FormField>
              </div>
              <FormField label="Preferred Contact Time">
                <input {...register("contactTime")} className="field" placeholder="e.g. Evenings" />
              </FormField>
              <FormField label="Message">
                <textarea {...register("message")} rows={3} className="field resize-none" placeholder="Tell us what you're looking for..." />
              </FormField>

              {status === "error" && (
                <p className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-2 text-sm text-destructive">
                  Something went wrong. Please try again.
                </p>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-accent py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-60"
                >
                  {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  {isSubmitting ? "Sending..." : "Send Inquiry"}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 rounded-xl border border-border py-3.5 text-sm font-semibold hover:border-primary disabled:opacity-60"
                >
                  Book Appointment
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>

      <style>{`
        .field {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid var(--border);
          background: rgba(9,9,9,0.6);
          padding: 0.7rem 0.9rem;
          font-size: 0.875rem;
          color: var(--foreground);
          outline: none;
          transition: border-color .2s;
        }
        .field:focus { border-color: var(--ring); }
        .field::placeholder { color: var(--muted-foreground); }
      `}</style>
    </section>
  );
}

function Info({
  icon,
  title,
  text,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
  href?: string;
}) {
  const content = (
    <>
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-accent text-primary-foreground">
        {icon}
      </span>
      <div>
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-sm text-muted-foreground">{text}</p>
      </div>
    </>
  );
  const className =
    "flex items-center gap-4 rounded-2xl border border-border bg-surface/60 p-4 transition-colors hover:border-primary";
  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noreferrer" : undefined}
        className={className}
      >
        {content}
      </a>
    );
  }
  return <div className={className}>{content}</div>;
}

function FormField({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}

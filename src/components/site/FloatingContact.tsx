import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, Phone, Mail, Plus, X } from "lucide-react";

const ACTIONS = [
  {
    label: "WhatsApp",
    href: "https://wa.me/923255603355",
    icon: MessageCircle,
  },
  { label: "Call", href: "tel:+923255603355", icon: Phone },
  { label: "Email", href: "mailto:carhubb2026@gmail.com", icon: Mail },
];

export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open &&
          ACTIONS.map((a, i) => (
            <motion.a
              key={a.label}
              href={a.href}
              target={a.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.8 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-3 rounded-full glass-strong py-2 pl-4 pr-2 shadow-luxury"
            >
              <span className="text-sm font-medium">{a.label}</span>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-accent text-primary-foreground">
                <a.icon className="h-4 w-4" />
              </span>
            </motion.a>
          ))}
      </AnimatePresence>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Contact options"
        className="grid h-14 w-14 place-items-center rounded-full bg-gradient-accent text-primary-foreground shadow-glow transition-transform hover:scale-110"
      >
        {open ? <X className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
      </button>
    </div>
  );
}

import { Instagram, Facebook, Youtube, Linkedin, Send } from "lucide-react";

const MARQUEE = ["DRIVE LUXURY", "PERFORMANCE", "ELEGANCE", "PRECISION"];

export function Footer() {
  const row = [...MARQUEE, ...MARQUEE, ...MARQUEE];
  return (
    <footer className="border-t border-border">
      <div className="overflow-hidden border-b border-border py-8 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-8" style={{ ["--marquee-duration" as string]: "30s" }}>
          {row.map((t, i) => (
            <span key={i} className="flex items-center gap-8 text-3xl font-semibold tracking-tight text-muted-foreground/40 sm:text-5xl">
              {t} <span className="text-primary">•</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <span className="text-xl font-semibold">
            Car<span className="text-gradient">Home</span>
          </span>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Pakistan's most premium automotive marketplace — where luxury meets trust.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Youtube, Linkedin].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="grid h-10 w-10 place-items-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Explore</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {["Inventory", "Brands", "Financing", "Services", "About", "Contact"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="text-foreground/80 transition-colors hover:text-primary">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Contact</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>Main Peshawar Road, Rawalpindi</li>
            <li>
              <a href="tel:+923255603355" className="transition-colors hover:text-primary">
                0325-5603355
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/923255603355"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-primary"
              >
                WhatsApp: 0325-5603355
              </a>
            </li>
            <li>
              <a href="mailto:carhubb2026@gmail.com" className="transition-colors hover:text-primary">
                carhubb2026@gmail.com
              </a>
            </li>
            <li>Mon – Sat · 10AM – 9PM</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Newsletter</h4>
          <p className="mt-4 text-sm text-muted-foreground">
            New arrivals and private previews, straight to your inbox.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-4 flex items-center gap-2 rounded-full border border-border bg-surface/60 p-1.5 pl-4"
          >
            <input
              type="email"
              required
              placeholder="Email address"
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-accent text-primary-foreground"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Car Home. Crafted for the extraordinary.
      </div>
    </footer>
  );
}

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";

const LOGO_TOKEN = import.meta.env.VITE_LOVABLE_CONNECTOR_LOGO_DEV_API_KEY as
  | string
  | undefined;

interface Brand {
  name: string;
  domain: string;
  /** accent color used for the hover glow */
  accent: string;
}

// Brands popular in the Pakistani market. Logos are served live from Logo.dev.
const BRANDS: Brand[] = [
  { name: "Toyota", domain: "toyota.com", accent: "#eb0a1e" },
  { name: "Honda", domain: "honda.com", accent: "#e40521" },
  { name: "Suzuki", domain: "suzuki.com", accent: "#e30613" },
  { name: "Kia", domain: "kia.com", accent: "#05141f" },
  { name: "Hyundai", domain: "hyundai.com", accent: "#002c5f" },
  { name: "MG", domain: "mgmotor.com", accent: "#d50032" },
  { name: "BMW", domain: "bmw.com", accent: "#1c69d4" },
  { name: "Mercedes-Benz", domain: "mercedes-benz.com", accent: "#00adef" },
  { name: "Audi", domain: "audi.com", accent: "#bb0a30" },
  { name: "Lexus", domain: "lexus.com", accent: "#1a1a1a" },
  { name: "Land Rover", domain: "landrover.com", accent: "#005a2b" },
  { name: "Porsche", domain: "porsche.com", accent: "#c9a24b" },
  { name: "Nissan", domain: "nissan-global.com", accent: "#c3002f" },
  { name: "Mitsubishi", domain: "mitsubishi-motors.com", accent: "#e60012" },
  { name: "Ford", domain: "ford.com", accent: "#00274e" },
  { name: "Tesla", domain: "tesla.com", accent: "#e82127" },
  { name: "Peugeot", domain: "peugeot.com", accent: "#00234b" },
  { name: "Changan", domain: "globalchangan.com", accent: "#0a3b8c" },
  { name: "Haval", domain: "haval-global.com", accent: "#c8102e" },
  { name: "Isuzu", domain: "isuzu.com", accent: "#d81f26" },
  { name: "FAW", domain: "faw.com", accent: "#e30613" },
  { name: "Proton", domain: "proton.com", accent: "#0033a0" },
  { name: "Ferrari", domain: "ferrari.com", accent: "#ff2800" },
  { name: "Lamborghini", domain: "lamborghini.com", accent: "#ddb321" },
  { name: "Maserati", domain: "maserati.com", accent: "#0c2340" },
  { name: "Bentley", domain: "bentleymotors.com", accent: "#4a5c3d" },
  { name: "Rolls-Royce", domain: "rolls-roycemotorcars.com", accent: "#680021" },
  { name: "Aston Martin", domain: "astonmartin.com", accent: "#00594f" },
  { name: "Jaguar", domain: "jaguar.com", accent: "#9e1b32" },
  { name: "Jeep", domain: "jeep.com", accent: "#3d4b2f" },
  { name: "Volkswagen", domain: "vw.com", accent: "#001e50" },
  { name: "Volvo", domain: "volvocars.com", accent: "#003057" },
  { name: "Mazda", domain: "mazda.com", accent: "#101010" },
  { name: "Mini", domain: "mini.com", accent: "#161616" },
  { name: "Abarth", domain: "abarth.com", accent: "#c8102e" },
  { name: "Alfa Romeo", domain: "alfaromeo.com", accent: "#8a1b2f" },
  { name: "Fiat", domain: "fiat.com", accent: "#8f1b3a" },
  { name: "Chevrolet", domain: "chevrolet.com", accent: "#d1a349" },
  { name: "Renault", domain: "renault.com", accent: "#ffcc00" },
  { name: "Subaru", domain: "subaru.com", accent: "#013c74" },
  { name: "Daihatsu", domain: "daihatsu.com", accent: "#e60012" },
  { name: "Chery", domain: "cheryinternational.com", accent: "#c8102e" },
  { name: "BYD", domain: "byd.com", accent: "#e21f26" },
];

function logoUrl(domain: string) {
  const base = `https://img.logo.dev/${domain}?format=png&size=128&retina=true`;
  return LOGO_TOKEN ? `${base}&token=${LOGO_TOKEN}` : base;
}

export function BrandsMarquee() {
  return (
    <section id="brands" className="relative mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="Marques"
        title="Browse by"
        highlight="Brand"
        description="Explore Pakistan's most sought-after manufacturers — from everyday reliability to the pinnacle of luxury performance."
        center
      />

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {BRANDS.map((brand, i) => (
          <motion.button
            key={brand.name}
            type="button"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
            onClick={() =>
              document
                .getElementById("inventory")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="group relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-border bg-surface/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-transparent"
            style={{ ["--brand" as string]: brand.accent }}
            aria-label={`Browse ${brand.name} vehicles`}
          >
            {/* Brand-colored glow on hover */}
            <span
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(120% 120% at 50% 0%, color-mix(in oklab, var(--brand) 22%, transparent), transparent 70%)",
              }}
            />
            <span
              className="pointer-events-none absolute inset-x-6 -bottom-px h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{ background: "var(--brand)" }}
            />

            <div className="relative grid h-14 w-14 place-items-center">
              <img
                src={logoUrl(brand.domain)}
                alt={`${brand.name} logo`}
                width={56}
                height={56}
                loading="lazy"
                className="max-h-14 max-w-14 object-contain grayscale transition-all duration-300 group-hover:grayscale-0 group-hover:scale-110"
              />
            </div>
            <span className="relative text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
              {brand.name}
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}

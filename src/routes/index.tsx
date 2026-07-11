import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ErrorBoundary } from "@/components/site/ErrorBoundary";
import { LoadingScreen } from "@/components/site/LoadingScreen";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { BrandsMarquee } from "@/components/site/BrandsMarquee";
import { Inventory } from "@/components/site/Inventory";
import { Stats } from "@/components/site/Stats";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { Services } from "@/components/site/Services";
import { Reviews } from "@/components/site/Reviews";
import { Founder } from "@/components/site/Founder";
import { ContactSection } from "@/components/site/ContactSection";
import { Footer } from "@/components/site/Footer";
import { FloatingContact } from "@/components/site/FloatingContact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Car Home — Pakistan's Premium Automotive Marketplace" },
      {
        name: "description",
        content:
          "Discover, inspect and buy the world's finest luxury automobiles at Car Home — Pakistan's most premium car marketplace. Certified vehicles, flexible financing, nationwide delivery.",
      },
      { property: "og:title", content: "Car Home — Pakistan's Premium Automotive Marketplace" },
      {
        property: "og:description",
        content:
          "Discover, inspect and buy the world's finest luxury automobiles at Car Home — Pakistan's most premium car marketplace. Certified vehicles, flexible financing, nationwide delivery.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  // Start false so SSR and first client render match (avoids hydration
  // mismatch); enable the loader after mount, only once per session.
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!window.sessionStorage.getItem("ch-loaded")) {
      setLoading(true);
    }
  }, []);

  const handleDone = () => {
    try {
      window.sessionStorage.setItem("ch-loaded", "1");
    } catch {
      /* ignore */
    }
    setLoading(false);
  };

  return (
    <ErrorBoundary>
      {loading && <LoadingScreen onDone={handleDone} />}
      <div className="relative">
        <Navbar />
        <main>
          <Hero />
          <BrandsMarquee />
          <Inventory />
          <Stats />
          <WhyChooseUs />
          <Services />
          <Reviews />
          <Founder />
          <ContactSection />
        </main>
        <Footer />
        <FloatingContact />
      </div>
    </ErrorBoundary>
  );
}

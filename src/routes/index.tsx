import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ErrorBoundary } from "@/components/site/ErrorBoundary";
import { LoadingScreen } from "@/components/site/LoadingScreen";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { BrandsMarquee } from "@/components/site/BrandsMarquee";
import { Inventory } from "@/components/site/Inventory";
import { Featured } from "@/components/site/Featured";
import { Stats } from "@/components/site/Stats";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";
import { Services } from "@/components/site/Services";
import { Gallery } from "@/components/site/Gallery";
import { Testimonials } from "@/components/site/Testimonials";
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
  const [loading, setLoading] = useState(true);

  return (
    <ErrorBoundary>
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      <div className="relative">
        <Navbar />
        <main>
          <Hero />
          <BrandsMarquee />
          <Inventory />
          <Featured />
          <Stats />
          <WhyChooseUs />
          <Services />
          <Gallery />
          <Testimonials />
          <Founder />
          <ContactSection />
        </main>
        <Footer />
        <FloatingContact />
      </div>
    </ErrorBoundary>
  );
}

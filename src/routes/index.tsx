import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Trust from "@/components/site/Trust";
import Services from "@/components/site/Services";
import FeatureSplits from "@/components/site/FeatureSplits";
import Faq from "@/components/site/Faq";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Engaging Security — Reliable Security Services for Businesses & Events" },
      { name: "description", content: "Licensed, insured security officers for concierge, events, construction, concerts, sites, and fire watch. 25+ years protecting businesses." },
      { property: "og:title", content: "Engaging Security — Reliable Security Services" },
      { property: "og:description", content: "Reliable, professional security for businesses and events. Available 24/7." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=Inter:wght@400;500;600&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Trust />
      <Services />
      <FeatureSplits />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}

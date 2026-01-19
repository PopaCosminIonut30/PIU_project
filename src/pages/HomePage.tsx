import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { Features } from "../components/Features";
import { Spaces } from "../components/Spaces";
import { QuickLinks } from "../components/QuickLinks";
import { Testimonials } from "../components/Testimonials";
import { CTA } from "../components/CTA";
import { Footer } from "../components/Footer";

export function HomePage() {
  return (
    <div className="min-h-screen pb-24">
      <Header />
      <main>
        <Hero />
        <QuickLinks />
        <Features />
        <Spaces />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
import { CaseStudies } from "@/components/CaseStudies";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { SplashIntro } from "@/components/SplashIntro";
import { TechTicker } from "@/components/TechTicker";

export default function HomePage() {
  return (
    <div className="bg-engineering-grid flex min-h-screen flex-col bg-canvas text-ink">
      <SplashIntro />
      <Navbar />
      <main id="contenido-principal" className="flex-1">
        <Hero />
        <TechTicker />
        <Services />
        <CaseStudies />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

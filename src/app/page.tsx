import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { AboutSection } from "@/components/sections/about-section";
import { AchievementsAndExperienceSection } from "@/components/sections/achievements-section";
import { CollaborationAndContactSection } from "@/components/sections/collaboration-contact-section";
import { HeroSection } from "@/components/sections/hero-section";
import { PortfolioSection } from "@/components/sections/portfolio-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ServicesSection } from "@/components/sections/services-section";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <AchievementsAndExperienceSection />
        <PortfolioSection />
        <CollaborationAndContactSection />
      </main>
      <Footer />
    </div>
  );
}

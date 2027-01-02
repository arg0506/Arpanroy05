import { Navbar } from "@/components/Navbar";
import { NameTraceLoader } from "@/components/ui/NameTraceLoader";
import { HeroSection } from "@/components/HeroSection";
import { ScrollMarquee } from "@/components/ui/ScrollMarquee";
import { AboutSection } from "@/components/AboutSection";
import { WorkSection } from "@/components/WorkSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ResumeSection } from "@/components/ResumeSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <NameTraceLoader />
      <Navbar />
      <main>
        <HeroSection />
        <ScrollMarquee />
        <AboutSection />
        <WorkSection />
        <ExperienceSection />
        <SkillsSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

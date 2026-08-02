import React from "react";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { AiDevOpsSection } from "../components/AiDevOpsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { TimelineSection } from "../components/TimelineSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen font-sans transition-colors duration-300 selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <AiDevOpsSection />
        <ProjectsSection />
        <TimelineSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

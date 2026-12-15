"use client";

import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { TechnicalExpertise } from "@/components/TechnicalExpertise";
import { ProfessionalExperience } from "@/components/ProfessionalExperience";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { EngineeringApproach } from "@/components/EngineeringApproach";
import { EducationCertification } from "@/components/EducationCertification";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { CardAnimations } from "@/components/CardAnimations";

export default function Home() {
  return (
    <>
      <CardAnimations />
      <Header />
      <main id="main">
        <HeroSection />
        <AboutSection />
        <TechnicalExpertise />
        <ProfessionalExperience />
        <FeaturedProjects />
        <EngineeringApproach />
        <EducationCertification />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

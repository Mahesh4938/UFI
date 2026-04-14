import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HeroSection from "../components/home/HeroSection";
import StatsSection from "../components/home/StatsSection";
import AboutSection from "../components/home/AboutSection";
import ServicesSection from "../components/home/ServicesSection";
import StrengthsSection from "../components/home/StrengthsSection";
import ProcessSection from "../components/home/ProcessSection";
import CTASection from "../components/home/CTASection";

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <ServicesSection />
      <StrengthsSection />
      <ProcessSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default HomePage;

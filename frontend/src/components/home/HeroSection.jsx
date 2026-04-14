import React from "react";
import { ArrowDown } from "lucide-react";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1680268496444-1c51968fadb2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwzfHx1cmJhbiUyMGluZnJhc3RydWN0dXJlfGVufDB8fHx8MTc3NjE1ODA1N3ww&ixlib=rb-4.1.0&q=85')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 via-gray-900/70 to-gray-900/80"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-400/30 bg-blue-500/10 backdrop-blur-sm mb-8">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
          <span className="text-blue-300 text-sm font-medium uppercase tracking-wider">
            India's Emerging Infrastructure Partner
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="text-white">Building Tomorrow's</span>
          <br />
          <span className="text-blue-400">Infrastructure</span>{" "}
          <span className="text-white">Today</span>
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-gray-300 mb-12 uppercase tracking-widest font-light">
          Reliable. Scalable. Sustainable.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Link to="/contact">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-lg shadow-lg shadow-blue-600/30 transition-all hover:shadow-blue-600/50 hover:scale-105">
              Get Free Quote →
            </Button>
          </Link>
          <Link to="/contact">
            <Button
              variant="outline"
              className="border-2 border-gray-300 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-lg backdrop-blur-sm transition-all hover:scale-105"
            >
              Contact Us
            </Button>
          </Link>
        </div>

        {/* Scroll Indicator */}
        <div className="flex flex-col items-center animate-bounce">
          <span className="text-gray-400 text-sm mb-2">Scroll</span>
          <ArrowDown className="h-5 w-5 text-gray-400" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

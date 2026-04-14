import React from "react";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";

const AboutSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1680281692422-d0bada763b9f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGluZnJhc3RydWN0dXJlfGVufDB8fHx8MTc3NjE1ODA1N3ww&ixlib=rb-4.1.0&q=85"
                alt="Urban Forge Infra construction site"
                className="w-full h-[500px] object-cover"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute bottom-8 left-8 bg-blue-600 text-white p-6 rounded-xl shadow-2xl">
              <h4 className="text-4xl font-bold mb-1">100+</h4>
              <p className="text-sm">Projects Planned</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
              About Urban Forge Infra
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6 leading-tight">
              A New Standard in <br />
              <span className="text-blue-600">Construction Excellence</span>
            </h2>
            <p className="text-gray-600 text-lg mb-4 leading-relaxed">
              Urban Forge Infra PVT Ltd is a fast-growing startup construction and infrastructure company with a bold vision: to become India's most trusted infrastructure partner. We deliver quality, innovation, and satisfaction across residential, commercial, and civil development projects.
            </p>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Founded on the principles of transparency, modern construction methods, and customer-first values, we are building a legacy of excellence — one structure at a time.
            </p>
            <Link to="/about">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-lg shadow-lg transition-all hover:scale-105">
                Learn More About Us →
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

import React from "react";
import { Card } from "../ui/card";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";
import {
  HardHat,
  Building2,
  Home,
  Route,
  Wrench,
  ArrowRight,
} from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: HardHat,
      title: "Civil Construction",
      description:
        "Robust foundations, structural work, and large-scale civil projects executed with precision.",
    },
    {
      icon: Building2,
      title: "Commercial Projects",
      description:
        "Office complexes, retail spaces, and commercial infrastructure built to global standards.",
    },
    {
      icon: Home,
      title: "Residential Development",
      description:
        "Modern homes and housing developments crafted for comfort, safety, and longevity.",
    },
    {
      icon: Route,
      title: "Infrastructure & Roads",
      description:
        "Highway, road, and utility infrastructure projects connecting communities.",
    },
    {
      icon: Wrench,
      title: "Renovation & Maintenance",
      description:
        "Expert renovation, retrofitting, and ongoing maintenance for existing structures.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            What We Build
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
            Our Core Services
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            From foundations to finishing, we handle every aspect of construction with precision and professionalism.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4 border-blue-600 group"
              >
                <div className="w-14 h-14 rounded-lg bg-blue-100 flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                  <Icon className="h-7 w-7 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </Card>
            );
          })}

          {/* See All Services Card */}
          <Card className="p-8 bg-gradient-to-br from-blue-600 to-blue-700 text-white hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col justify-center items-center text-center group cursor-pointer">
            <ArrowRight className="h-12 w-12 mb-4 group-hover:translate-x-2 transition-transform" />
            <h3 className="text-2xl font-bold mb-2">See All Services</h3>
            <p className="text-blue-100">
              Explore our full range of construction and infrastructure services.
            </p>
            <Link to="/services" className="mt-6">
              <Button
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-blue-600 transition-all"
              >
                View All
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

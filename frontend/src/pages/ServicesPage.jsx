import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Card } from "../components/ui/card";
import {
  HardHat,
  Building2,
  Home,
  Route,
  Wrench,
  CheckCircle,
} from "lucide-react";

const ServicesPage = () => {
  const services = [
    {
      icon: HardHat,
      title: "Civil Construction",
      description:
        "Robust foundations, structural work, and large-scale civil projects executed with precision.",
      features: [
        "Foundation and structural work",
        "Large-scale civil engineering",
        "Site preparation and excavation",
        "Concrete and masonry work",
      ],
    },
    {
      icon: Building2,
      title: "Commercial Projects",
      description:
        "Office complexes, retail spaces, and commercial infrastructure built to global standards.",
      features: [
        "Office complexes and towers",
        "Retail and shopping centers",
        "Industrial facilities",
        "Mixed-use developments",
      ],
    },
    {
      icon: Home,
      title: "Residential Development",
      description:
        "Modern homes and housing developments crafted for comfort, safety, and longevity.",
      features: [
        "Individual home construction",
        "Housing societies and townships",
        "Luxury villas and apartments",
        "Affordable housing projects",
      ],
    },
    {
      icon: Route,
      title: "Infrastructure & Roads",
      description:
        "Highway, road, and utility infrastructure projects connecting communities.",
      features: [
        "Highway and road construction",
        "Bridges and flyovers",
        "Drainage and sewage systems",
        "Urban infrastructure development",
      ],
    },
    {
      icon: Wrench,
      title: "Renovation & Maintenance",
      description:
        "Expert renovation, retrofitting, and ongoing maintenance for existing structures.",
      features: [
        "Building renovation and upgrades",
        "Structural retrofitting",
        "Preventive maintenance",
        "Modernization services",
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive construction and infrastructure solutions for every need.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card
                  key={index}
                  className="p-10 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {service.description}
                      </p>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-2 text-gray-700"
                          >
                            <CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;

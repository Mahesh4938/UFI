import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Card } from "../components/ui/card";
import { Award, Target, Eye, Users } from "lucide-react";

const AboutPage = () => {
  const values = [
    {
      icon: Award,
      title: "Quality First",
      description:
        "We never compromise on quality. Every project is built to last.",
    },
    {
      icon: Target,
      title: "Client-Focused",
      description:
        "Your vision drives our work. We listen, adapt, and deliver.",
    },
    {
      icon: Eye,
      title: "Transparency",
      description:
        "Clear communication and honest pricing at every step.",
    },
    {
      icon: Users,
      title: "Innovation",
      description:
        "Modern methods and cutting-edge technology in construction.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About Us</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Building India's infrastructure, one project at a time.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">
            Our Story
          </h2>
          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
            <p className="mb-4">
              Urban Forge Infra PVT Ltd is a fast-growing startup construction and infrastructure company with a bold vision: to become India's most trusted infrastructure partner. We deliver quality, innovation, and satisfaction across residential, commercial, and civil development projects.
            </p>
            <p className="mb-4">
              Founded on the principles of transparency, modern construction methods, and customer-first values, we are building a legacy of excellence — one structure at a time.
            </p>
            <p>
              Our team comprises experienced engineers, architects, and project managers who are passionate about transforming India's infrastructure landscape. With a focus on sustainable practices and modern construction technology, we're ready to take on projects of any scale.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Core Values
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              The principles that guide every decision we make.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card
                  key={index}
                  className="p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.description}</p>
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

export default AboutPage;

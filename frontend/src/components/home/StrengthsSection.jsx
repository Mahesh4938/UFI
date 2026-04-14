import React from "react";
import { Card } from "../ui/card";
import { Award, Users, Zap, Heart, DollarSign } from "lucide-react";

const StrengthsSection = () => {
  const strengths = [
    {
      icon: Award,
      title: "Commitment to Quality",
      description:
        "Every project meets rigorous quality standards with zero compromise.",
    },
    {
      icon: Users,
      title: "Skilled Professionals",
      description:
        "A team of experienced engineers, architects, and project managers.",
    },
    {
      icon: Zap,
      title: "Modern Methods",
      description:
        "We leverage the latest construction technology and materials.",
    },
    {
      icon: Heart,
      title: "Customer-Centric",
      description:
        "Client satisfaction is at the heart of every decision we make.",
    },
    {
      icon: DollarSign,
      title: "Transparent Pricing",
      description:
        "No hidden costs. Clear, upfront estimates you can trust.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            Our Strengths
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
            Why Choose Urban Forge Infra?
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            We combine deep expertise with modern values to deliver construction solutions you can rely on.
          </p>
        </div>

        {/* Strengths Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {strengths.map((strength, index) => {
            const Icon = strength.icon;
            return (
              <Card
                key={index}
                className="p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:scale-110 transition-all">
                  <Icon className="h-8 w-8 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {strength.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {strength.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StrengthsSection;

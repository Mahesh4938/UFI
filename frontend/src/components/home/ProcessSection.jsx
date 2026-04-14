import React from "react";
import { Card } from "../ui/card";

const ProcessSection = () => {
  const steps = [
    {
      number: "01",
      title: "Requirement Analysis",
      description:
        "We listen, assess your needs, and understand project scope in detail.",
    },
    {
      number: "02",
      title: "Planning & Design",
      description:
        "Expert planning, blueprints, and feasibility assessment for your project.",
    },
    {
      number: "03",
      title: "Execution",
      description:
        "On-ground construction with skilled teams, on time and on budget.",
    },
    {
      number: "04",
      title: "Delivery",
      description:
        "Thorough quality checks and a seamless handover to you.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
            How We Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6">
            Our Process
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            A streamlined, transparent process from concept to completion — keeping you informed at every step.
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="p-8 h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
                <div className="text-7xl font-bold text-blue-100 mb-4 group-hover:text-blue-200 transition-colors">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </Card>
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-blue-200 z-10"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;

import React from "react";
import { Card } from "../ui/card";

const StatsSection = () => {
  const stats = [
    { number: "100%", label: "Client Satisfaction Goal" },
    { number: "5+", label: "Service Verticals" },
    { number: "Pan India", label: "Project Reach" },
    { number: "24/7", label: "Project Support" },
  ];

  return (
    <section className="relative -mt-24 z-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="bg-white p-6 text-center shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-blue-600"
            >
              <h3 className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">
                {stat.number}
              </h3>
              <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;

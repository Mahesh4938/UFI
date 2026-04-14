import React from "react";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-700 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Let's Build Your Vision Together
        </h2>
        <p className="text-xl text-blue-100 mb-10 leading-relaxed">
          Ready to bring your construction project to life? Our team is here to guide you from concept to completion.
        </p>
        <Link to="/contact">
          <Button className="bg-white text-blue-600 hover:bg-blue-50 px-10 py-6 text-lg rounded-lg shadow-2xl transition-all hover:scale-105 font-semibold">
            Get a Free Consultation →
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default CTASection;

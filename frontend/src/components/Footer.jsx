import React from "react";
import { Link } from "react-router-dom";
import { Building2, Globe, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 p-2 rounded">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-bold text-white">Urban Forge</span>
                <span className="text-xs text-blue-400 font-semibold tracking-wide">
                  Infra PVT Ltd
                </span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 mb-4">
              Building tomorrow's infrastructure today. Reliable, scalable, and sustainable construction solutions for a growing India.
            </p>
            <div className="flex gap-3">
              <button className="w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors">
                <Globe className="h-5 w-5" />
              </button>
              <button className="w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors">
                <Mail className="h-5 w-5" />
              </button>
              <button className="w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors">
                <Phone className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm hover:text-blue-400 transition-colors">
                  → Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm hover:text-blue-400 transition-colors">
                  → About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm hover:text-blue-400 transition-colors">
                  → Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm hover:text-blue-400 transition-colors">
                  → Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Our Services
            </h3>
            <ul className="space-y-2">
              <li className="text-sm hover:text-blue-400 transition-colors cursor-pointer">
                → Civil Construction
              </li>
              <li className="text-sm hover:text-blue-400 transition-colors cursor-pointer">
                → Commercial Projects
              </li>
              <li className="text-sm hover:text-blue-400 transition-colors cursor-pointer">
                → Residential Development
              </li>
              <li className="text-sm hover:text-blue-400 transition-colors cursor-pointer">
                → Infrastructure & Roads
              </li>
              <li className="text-sm hover:text-blue-400 transition-colors cursor-pointer">
                → Renovation & Maintenance
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <span className="text-blue-400">📍</span>
                <span>
                  Cyber Crown-702, Sec-II, Village, HUDA Techno Enclave, Madhapur, Hyderabad, Telangana 500081
                </span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-blue-400" />
                <span>+91 90001 38244</span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-blue-400" />
                <span>info@urbanforgeinfra.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500">
            © 2026 Urban Forge Infra PVT Ltd. All rights reserved.
          </p>
          <p className="text-sm text-gray-500">
            Designed for <span className="text-blue-400">urbanforgeinfra.com</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

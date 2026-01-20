
import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldPlus, Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand and Description */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <img src="/C_logo/logonvogue.jpg" alt="nvogue" className="h-10 w-auto object-contain invert grayscale brightness-200" />
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Empowering healthcare brands with strategic advertising and ethical communication.
              We blend creative excellence with medical domain expertise.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-teal-500 transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-teal-500 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-teal-500 transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-xs">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-teal-500 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-teal-500 transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-teal-500 transition-colors">Our Services</Link></li>
              <li><Link to="/work" className="hover:text-teal-500 transition-colors">Our Work</Link></li>
              <li><Link to="/ethics" className="hover:text-teal-500 transition-colors">Medical Ethics</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-xs">Our Focus</h3>
            <ul className="space-y-3 text-sm">
              <li className="hover:text-teal-500 cursor-pointer transition-colors">Hospital Branding</li>
              <li className="hover:text-teal-500 cursor-pointer transition-colors">Pharma Campaigns</li>
              <li className="hover:text-teal-500 cursor-pointer transition-colors">Doctor Digital Marketing</li>
              <li className="hover:text-teal-500 cursor-pointer transition-colors">Health Awareness</li>
              <li className="hover:text-teal-500 cursor-pointer transition-colors">Medical Content</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-xs">Get in Touch</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-teal-500 mt-0.5 shrink-0" />
                <span>123 Medical Plaza, Health District,<br />Boston, MA 02108</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-teal-500 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-teal-500 shrink-0" />
                <span>contact@nvogue.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 mt-12 text-xs text-slate-500">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} nvogue Advertising Agency. All rights reserved.</p>
            <div className="flex space-x-6">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <span className="text-slate-700">|</span>
              <span className="italic">Note: We adhere to HIPAA and healthcare advertising regulations.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

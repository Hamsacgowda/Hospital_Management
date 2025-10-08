import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Hospital Info */}
          <div>
            <div className="flex items-center mb-4">
              <div className="bg-blue-600 text-white rounded-lg p-2 mr-3">
                <div className="text-lg font-bold">MC</div>
              </div>
              <div>
                <h3 className="text-xl font-bold">MedCenter</h3>
                <p className="text-sm text-gray-400">Excellence in Healthcare</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Providing comprehensive healthcare services with compassion and excellence for over 50 years.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/doctors" className="text-gray-400 hover:text-white transition-colors">Our Doctors</Link></li>
              <li><Link to="/appointments" className="text-gray-400 hover:text-white transition-colors">Appointments</Link></li>
              <li><Link to="/resources" className="text-gray-400 hover:text-white transition-colors">Patient Resources</Link></li>
              <li><Link to="/emergency" className="text-gray-400 hover:text-white transition-colors">Emergency</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Medical Services</h4>
            <ul className="space-y-2">
              <li><span className="text-gray-400">Cardiology</span></li>
              <li><span className="text-gray-400">Orthopedics</span></li>
              <li><span className="text-gray-400">Pediatrics</span></li>
              <li><span className="text-gray-400">Neurology</span></li>
              <li><span className="text-gray-400">Emergency Medicine</span></li>
              <li><span className="text-gray-400">Surgery</span></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-blue-400 mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-400">123 Medical Center Drive<br />City, ST 12345</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-blue-400 mr-2" />
                <span className="text-gray-400">(555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-blue-400 mr-2" />
                <span className="text-gray-400">info@medcenter.com</span>
              </div>
              <div className="flex items-start">
                <Clock className="h-5 w-5 text-blue-400 mr-2 mt-0.5" />
                <div className="text-gray-400">
                  <div>Mon-Fri: 6AM-10PM</div>
                  <div>Sat-Sun: 8AM-8PM</div>
                  <div className="text-red-400 font-medium">Emergency: 24/7</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 MedCenter Hospital. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">HIPAA Compliance</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Car } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    // Here you would typically send the data to your backend
    alert('Thank you for your message. We\'ll get back to you soon!');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: <Phone className="h-8 w-8 text-blue-500" />,
      title: "Phone Numbers",
      details: [
        { label: "Main Hospital", value: "(555) 123-4567" },
        { label: "Emergency", value: "(555) 911-HELP" },
        { label: "Appointments", value: "(555) 234-5678" }
      ]
    },
    {
      icon: <Mail className="h-8 w-8 text-green-500" />,
      title: "Email Addresses",
      details: [
        { label: "General Information", value: "info@medcenter.com" },
        { label: "Appointments", value: "appointments@medcenter.com" },
        { label: "Patient Services", value: "patients@medcenter.com" }
      ]
    },
    {
      icon: <MapPin className="h-8 w-8 text-red-500" />,
      title: "Location",
      details: [
        { label: "Address", value: "123 Medical Center Drive" },
        { label: "City", value: "Healthcare City, ST 12345" },
        { label: "Parking", value: "Free patient parking available" }
      ]
    },
    {
      icon: <Clock className="h-8 w-8 text-purple-500" />,
      title: "Operating Hours",
      details: [
        { label: "Monday - Friday", value: "6:00 AM - 10:00 PM" },
        { label: "Saturday - Sunday", value: "8:00 AM - 8:00 PM" },
        { label: "Emergency", value: "24/7 - Always Open" }
      ]
    }
  ];

  const departments = [
    "General Information",
    "Appointments",
    "Patient Services",
    "Billing & Insurance",
    "Medical Records",
    "Emergency Services"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              We're here to help. Get in touch with us for appointments, questions, or any assistance you need with your healthcare.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Contact Cards */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center mb-4">
                  {info.icon}
                  <h3 className="text-lg font-semibold text-gray-900 ml-3">{info.title}</h3>
                </div>
                <div className="space-y-2">
                  {info.details.map((detail, detailIndex) => (
                    <div key={detailIndex}>
                      <p className="text-sm font-medium text-gray-600">{detail.label}:</p>
                      <p className="text-gray-900 font-medium">{detail.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="flex items-center mb-6">
                <MessageCircle className="h-6 w-6 text-blue-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Send Us a Message</h2>
              </div>
              <p className="text-gray-600 mb-8">
                Have a question or need assistance? Fill out the form below and we'll get back to you as soon as possible.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject *</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => handleInputChange('subject', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    <option value="">Select Subject</option>
                    {departments.map((dept) => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Please provide details about your inquiry..."
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Send Message
                </button>
              </form>
            </div>

            {/* Map & Location Info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Visit Our Hospital</h2>
              
              {/* Map Placeholder */}
              <div className="bg-gray-200 rounded-lg h-64 mb-6 flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <MapPin className="h-12 w-12 mx-auto mb-2" />
                  <p className="font-medium">Interactive Map</p>
                  <p className="text-sm">123 Medical Center Drive</p>
                  <p className="text-sm">Healthcare City, ST 12345</p>
                </div>
              </div>

              {/* Location Details */}
              <div className="space-y-6">
                <div className="bg-blue-50 rounded-lg p-6">
                  <div className="flex items-center mb-3">
                    <Car className="h-5 w-5 text-blue-600 mr-2" />
                    <h3 className="font-semibold text-gray-900">Parking Information</h3>
                  </div>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Free parking available in main lot</li>
                    <li>• Valet parking for patients and visitors</li>
                    <li>• Accessible parking spaces near entrances</li>
                    <li>• Electric vehicle charging stations</li>
                  </ul>
                </div>

                <div className="bg-green-50 rounded-lg p-6">
                  <div className="flex items-center mb-3">
                    <MapPin className="h-5 w-5 text-green-600 mr-2" />
                    <h3 className="font-semibold text-gray-900">Directions</h3>
                  </div>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• From I-95: Take Exit 42, follow signs</li>
                    <li>• Public transit: Bus routes 15, 27, 33</li>
                    <li>• Metro station: Medical Center (Blue Line)</li>
                    <li>• GPS coordinates: 40.7128, -74.0060</li>
                  </ul>
                </div>

                <div className="bg-purple-50 rounded-lg p-6">
                  <div className="flex items-center mb-3">
                    <Clock className="h-5 w-5 text-purple-600 mr-2" />
                    <h3 className="font-semibold text-gray-900">Campus Hours</h3>
                  </div>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Main entrance: 24/7</li>
                    <li>• Visitor hours: 8:00 AM - 8:00 PM</li>
                    <li>• Cafeteria: 6:00 AM - 9:00 PM</li>
                    <li>• Gift shop: 9:00 AM - 6:00 PM</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact Section */}
      <section className="py-16 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Medical Emergency?</h2>
            <p className="text-xl mb-8 text-red-100">
              If you're experiencing a medical emergency, don't wait. Call our emergency line or visit our ER immediately.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:555911HELP"
                className="bg-white text-red-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors duration-200"
              >
                Call Emergency: (555) 911-HELP
              </a>
              <a
                href="/emergency"
                className="bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-800 transition-colors duration-200 border-2 border-red-300"
              >
                Emergency Services Info
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
import React from 'react';
import { Award, Users, Heart, Shield, Target, Eye } from 'lucide-react';

const AboutPage: React.FC = () => {
  const stats = [
    { number: "50+", label: "Years of Excellence" },
    { number: "200+", label: "Medical Professionals" },
    { number: "100,000+", label: "Patients Served Annually" },
    { number: "24/7", label: "Emergency Services" }
  ];

  const values = [
    {
      icon: <Heart className="h-8 w-8 text-red-500" />,
      title: "Compassion",
      description: "We treat every patient with empathy, respect, and understanding."
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-500" />,
      title: "Excellence",
      description: "We strive for the highest standards in medical care and patient safety."
    },
    {
      icon: <Users className="h-8 w-8 text-green-500" />,
      title: "Collaboration",
      description: "We work together as a team to provide comprehensive patient care."
    },
    {
      icon: <Award className="h-8 w-8 text-purple-500" />,
      title: "Innovation",
      description: "We embrace new technologies and treatments to improve patient outcomes."
    }
  ];

  const milestones = [
    { year: "1975", event: "MedCenter Hospital founded with 50 beds" },
    { year: "1985", event: "Opened first cardiac catheterization lab" },
    { year: "1995", event: "Became a Level I Trauma Center" },
    { year: "2005", event: "Launched robotic surgery program" },
    { year: "2015", event: "Opened new cancer treatment center" },
    { year: "2025", event: "Celebrating 50 years of excellence" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About MedCenter</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              For over five decades, we've been committed to providing exceptional healthcare services to our community with compassion, innovation, and excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <Target className="h-8 w-8 text-blue-500 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To provide exceptional, compassionate healthcare services to our community by delivering personalized medical care through advanced technology, skilled professionals, and a commitment to continuous improvement. We strive to promote health, prevent illness, and enhance the quality of life for all those we serve.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <Eye className="h-8 w-8 text-green-500 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To be the leading healthcare provider in our region, recognized for clinical excellence, innovation, and patient satisfaction. We envision a healthier community where every individual has access to comprehensive, high-quality medical care that addresses their unique needs with dignity and respect.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group hover:scale-105 transition-transform duration-200">
                <div className="bg-gray-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-50 transition-colors">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600">50 years of medical excellence and community service</p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-blue-300"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                  <div className={`bg-white p-6 rounded-lg shadow-md max-w-md ${index % 2 === 0 ? 'mr-auto pr-8' : 'ml-auto pl-8'}`}>
                    <div className="text-blue-600 font-bold text-lg mb-2">{milestone.year}</div>
                    <p className="text-gray-700">{milestone.event}</p>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Awards & Recognition</h2>
            <p className="text-xl text-gray-600">Our commitment to excellence has been recognized nationally</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Joint Commission Accreditation",
              "Magnet Recognition for Nursing Excellence",
              "Patient Safety Excellence Award",
              "Top 100 Hospitals in America",
              "Best Places to Work in Healthcare",
              "Quality Care Recognition"
            ].map((award, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-md transition-shadow">
                <Award className="h-8 w-8 text-yellow-500 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900">{award}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
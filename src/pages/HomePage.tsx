import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Shield, Users, Award, Phone, Calendar, MapPin } from 'lucide-react';

const HomePage: React.FC = () => {
  const features = [
    {
      icon: <Heart className="h-8 w-8 text-red-500" />,
      title: "Compassionate Care",
      description: "Patient-centered care with a personal touch from our dedicated medical team."
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-500" />,
      title: "Advanced Technology",
      description: "State-of-the-art medical equipment and cutting-edge treatment methods."
    },
    {
      icon: <Users className="h-8 w-8 text-green-500" />,
      title: "Expert Team",
      description: "Board-certified physicians and specialists with years of experience."
    },
    {
      icon: <Award className="h-8 w-8 text-purple-500" />,
      title: "Quality Excellence",
      description: "Nationally recognized for patient safety and clinical outcomes."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      text: "The care I received at MedCenter was exceptional. The staff was professional and caring throughout my entire treatment.",
      rating: 5
    },
    {
      name: "Michael Chen",
      text: "From emergency care to follow-up appointments, MedCenter exceeded my expectations. Highly recommend!",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      text: "The doctors took time to explain everything and made sure I was comfortable. Outstanding service!",
      rating: 5
    }
  ];

  const quickActions = [
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Emergency",
      description: "24/7 Emergency Care",
      link: "/emergency",
      bgColor: "bg-red-600 hover:bg-red-700"
    },
    {
      icon: <Calendar className="h-6 w-6" />,
      title: "Book Appointment",
      description: "Schedule Your Visit",
      link: "/appointments",
      bgColor: "bg-blue-600 hover:bg-blue-700"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Find Us",
      description: "Location & Directions",
      link: "/contact",
      bgColor: "bg-green-600 hover:bg-green-700"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Excellence in Healthcare
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Providing compassionate, comprehensive medical care with advanced technology and expert physicians dedicated to your health and well-being.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/appointments"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 text-center"
              >
                Schedule Appointment
              </Link>
              <Link
                to="/emergency"
                className="bg-red-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-200 text-center"
              >
                Emergency Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                className={`${action.bgColor} text-white p-6 rounded-lg transition-colors duration-200 group`}
              >
                <div className="flex items-center mb-3">
                  {action.icon}
                  <h3 className="text-lg font-semibold ml-3">{action.title}</h3>
                </div>
                <p className="text-sm opacity-90">{action.description}</p>
                <ArrowRight className="h-5 w-5 mt-3 group-hover:translate-x-1 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose MedCenter?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We are committed to providing the highest quality healthcare services with compassion and expertise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group hover:scale-105 transition-transform duration-200">
                <div className="bg-gray-50 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-50 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Medical Services
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive healthcare services across multiple specialties
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {['Cardiology', 'Orthopedics', 'Pediatrics', 'Neurology', 'Emergency Medicine', 'Surgery'].map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{service}</h3>
                <p className="text-gray-600 text-sm">Expert care and treatment in {service.toLowerCase()} with state-of-the-art facilities.</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/services"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 inline-flex items-center"
            >
              View All Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Patients Say
            </h2>
            <p className="text-xl text-gray-600">
              Real stories from patients who trust us with their care
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-gray-900">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Experience Quality Healthcare?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Schedule your appointment today and join thousands of satisfied patients.
          </p>
          <Link
            to="/appointments"
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 inline-flex items-center"
          >
            Book Your Appointment
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
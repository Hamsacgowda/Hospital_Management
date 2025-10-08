import React, { useState } from 'react';
import { Heart, Bone, Baby, Brain, Stethoscope, Scissors, Eye, Pill, Shield, Users } from 'lucide-react';

const ServicesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const services = [
    {
      id: 1,
      name: "Cardiology",
      icon: <Heart className="h-12 w-12 text-red-500" />,
      category: "specialty",
      description: "Comprehensive heart and cardiovascular care including diagnosis, treatment, and prevention of heart diseases.",
      features: ["Cardiac Catheterization", "Heart Surgery", "Pacemaker Implantation", "Preventive Cardiology"],
      image: "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      id: 2,
      name: "Orthopedics",
      icon: <Bone className="h-12 w-12 text-blue-500" />,
      category: "specialty",
      description: "Expert care for bones, joints, muscles, and connective tissues with both surgical and non-surgical treatments.",
      features: ["Joint Replacement", "Sports Medicine", "Spine Surgery", "Fracture Care"],
      image: "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      id: 3,
      name: "Pediatrics",
      icon: <Baby className="h-12 w-12 text-pink-500" />,
      category: "specialty",
      description: "Specialized medical care for infants, children, and adolescents in a child-friendly environment.",
      features: ["Well-Child Visits", "Immunizations", "Developmental Assessment", "Pediatric Emergency Care"],
      image: "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      id: 4,
      name: "Neurology",
      icon: <Brain className="h-12 w-12 text-purple-500" />,
      category: "specialty",
      description: "Advanced diagnosis and treatment of disorders affecting the brain, spinal cord, and nervous system.",
      features: ["Stroke Care", "Epilepsy Treatment", "Multiple Sclerosis Care", "Neurosurgery"],
      image: "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      id: 5,
      name: "Emergency Medicine",
      icon: <Stethoscope className="h-12 w-12 text-red-600" />,
      category: "emergency",
      description: "24/7 emergency care with rapid response teams and state-of-the-art trauma facilities.",
      features: ["Trauma Care", "Critical Care", "Emergency Surgery", "Ambulance Services"],
      image: "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      id: 6,
      name: "General Surgery",
      icon: <Scissors className="h-12 w-12 text-green-500" />,
      category: "surgical",
      description: "Comprehensive surgical services using minimally invasive techniques and robotic-assisted procedures.",
      features: ["Laparoscopic Surgery", "Robotic Surgery", "General Surgery", "Outpatient Procedures"],
      image: "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      id: 7,
      name: "Ophthalmology",
      icon: <Eye className="h-12 w-12 text-indigo-500" />,
      category: "specialty",
      description: "Complete eye care services from routine exams to complex surgical procedures.",
      features: ["Cataract Surgery", "Retinal Care", "Glaucoma Treatment", "LASIK Surgery"],
      image: "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
    {
      id: 8,
      name: "Pharmacy Services",
      icon: <Pill className="h-12 w-12 text-orange-500" />,
      category: "support",
      description: "Full-service pharmacy with medication management and clinical pharmacy services.",
      features: ["Prescription Services", "Medication Counseling", "Clinical Pharmacy", "Specialty Medications"],
      image: "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=600"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Services', icon: <Shield className="h-5 w-5" /> },
    { id: 'specialty', name: 'Specialty Care', icon: <Users className="h-5 w-5" /> },
    { id: 'emergency', name: 'Emergency', icon: <Stethoscope className="h-5 w-5" /> },
    { id: 'surgical', name: 'Surgical', icon: <Scissors className="h-5 w-5" /> },
    { id: 'support', name: 'Support Services', icon: <Shield className="h-5 w-5" /> }
  ];

  const filteredServices = selectedCategory === 'all' 
    ? services 
    : services.filter(service => service.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Medical Services</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Comprehensive healthcare services delivered by expert medical professionals using advanced technology and compassionate care.
            </p>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                {category.icon}
                <span className="ml-2">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <div key={service.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
                <div className="relative h-48 bg-gradient-to-br from-blue-100 to-blue-200">
                  <div className="absolute inset-0 flex items-center justify-center">
                    {service.icon}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.name}</h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900">Key Services:</h4>
                    <ul className="space-y-1">
                      {service.features.map((feature, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-center">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-6">
                    <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Our Services?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're committed to providing the highest quality healthcare services with cutting-edge technology and compassionate care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Advanced Technology</h3>
              <p className="text-gray-600">State-of-the-art medical equipment and innovative treatment methods for the best patient outcomes.</p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Expert Team</h3>
              <p className="text-gray-600">Board-certified physicians and specialists with years of experience and ongoing education.</p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Compassionate Care</h3>
              <p className="text-gray-600">Patient-centered approach with personalized treatment plans and emotional support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Need Medical Care?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Schedule an appointment with one of our specialists today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
              Schedule Appointment
            </button>
            <button className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors duration-200">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
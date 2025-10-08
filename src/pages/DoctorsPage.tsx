import React, { useState } from 'react';
import { Search, MapPin, Phone, Mail, Award } from 'lucide-react';

const DoctorsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');

  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Cardiology",
      title: "Chief of Cardiology",
      education: "MD, Harvard Medical School",
      experience: "15+ years",
      certifications: ["American Board of Internal Medicine", "American Board of Cardiovascular Disease"],
      languages: ["English", "Spanish"],
      phone: "(555) 123-4567",
      email: "s.johnson@medcenter.com",
      bio: "Dr. Johnson is a renowned cardiologist with expertise in interventional cardiology and heart failure management.",
      image: "C:\WB\Task1\project\src\doc1.jpg"
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Orthopedics",
      title: "Orthopedic Surgeon",
      education: "MD, Johns Hopkins University",
      experience: "12+ years",
      certifications: ["American Board of Orthopedic Surgery"],
      languages: ["English", "Mandarin"],
      phone: "(555) 234-5678",
      email: "m.chen@medcenter.com",
      bio: "Specializing in joint replacement and sports medicine with minimally invasive techniques.",
      image: "doc2.jpg"
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialty: "Pediatrics",
      title: "Pediatrician",
      education: "MD, Stanford University",
      experience: "10+ years",
      certifications: ["American Board of Pediatrics"],
      languages: ["English", "Spanish", "Portuguese"],
      phone: "(555) 345-6789",
      email: "e.rodriguez@medcenter.com",
      bio: "Dedicated to providing comprehensive care for children from infancy through adolescence.",
      image: "https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=300&h=400"
    },
    {
      id: 4,
      name: "Dr. James Wilson",
      specialty: "Neurology",
      title: "Neurologist",
      education: "MD, Mayo Medical School",
      experience: "18+ years",
      certifications: ["American Board of Neurology"],
      languages: ["English"],
      phone: "(555) 456-7890",
      email: "j.wilson@medcenter.com",
      bio: "Expert in stroke care, epilepsy, and neurodegenerative diseases with advanced training.",
      image: "https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=300&h=400"
    },
    {
      id: 5,
      name: "Dr. Lisa Thompson",
      specialty: "Emergency Medicine",
      title: "Emergency Medicine Physician",
      education: "MD, University of Pennsylvania",
      experience: "8+ years",
      certifications: ["American Board of Emergency Medicine"],
      languages: ["English", "French"],
      phone: "(555) 567-8901",
      email: "l.thompson@medcenter.com",
      bio: "Experienced in trauma care and critical care medicine with rapid response expertise.",
      image: "https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=300&h=400"
    },
    {
      id: 6,
      name: "Dr. Robert Davis",
      specialty: "Surgery",
      title: "General Surgeon",
      education: "MD, Duke University",
      experience: "20+ years",
      certifications: ["American Board of Surgery"],
      languages: ["English"],
      phone: "(555) 678-9012",
      email: "r.davis@medcenter.com",
      bio: "Specialist in minimally invasive and robotic surgery with extensive experience.",
      image: "https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=300&h=400"
    }
  ];

  const specialties = ['all', ...new Set(doctors.map(doctor => doctor.specialty))];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'all' || doctor.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Medical Team</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Meet our team of board-certified physicians and specialists dedicated to providing exceptional healthcare with compassion and expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search doctors by name or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {specialties.map(specialty => (
                <option key={specialty} value={specialty}>
                  {specialty === 'all' ? 'All Specialties' : specialty}
                </option>
              ))}
            </select>
          </div>

          <div className="text-center text-gray-600">
            Showing {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''}
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDoctors.map((doctor) => (
              <div key={doctor.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
                <div className="relative h-64 bg-gradient-to-br from-blue-100 to-blue-200">
                  <div className="absolute inset-0 bg-blue-600 opacity-10"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center text-4xl font-bold text-blue-600">
                      {doctor.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{doctor.name}</h3>
                    <p className="text-blue-600 font-semibold">{doctor.title}</p>
                    <p className="text-gray-600 text-sm">{doctor.specialty}</p>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Award className="h-4 w-4 mr-2 text-blue-500" />
                      <span>{doctor.education}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-2 text-blue-500" />
                      <span>{doctor.experience} experience</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      <strong>Languages:</strong> {doctor.languages.join(', ')}
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{doctor.bio}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm">
                      <Phone className="h-4 w-4 mr-2 text-green-500" />
                      <a href={`tel:${doctor.phone}`} className="text-blue-600 hover:underline">
                        {doctor.phone}
                      </a>
                    </div>
                    <div className="flex items-center text-sm">
                      <Mail className="h-4 w-4 mr-2 text-blue-500" />
                      <a href={`mailto:${doctor.email}`} className="text-blue-600 hover:underline">
                        {doctor.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm font-medium">
                      Book Appointment
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-medium">
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredDoctors.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No doctors found matching your search criteria.</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedSpecialty('all');
                }}
                className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Schedule an Appointment?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Connect with one of our expert physicians and start your journey to better health.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
              Book Appointment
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

export default DoctorsPage;
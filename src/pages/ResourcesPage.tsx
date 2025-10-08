import React, { useState } from 'react';
import { Download, FileText, Video, BookOpen, Search, ExternalLink, Heart, Pill, Baby, Brain } from 'lucide-react';

const ResourcesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const resourceCategories = [
    { id: 'all', name: 'All Resources', icon: <BookOpen className="h-5 w-5" /> },
    { id: 'forms', name: 'Patient Forms', icon: <FileText className="h-5 w-5" /> },
    { id: 'guides', name: 'Health Guides', icon: <BookOpen className="h-5 w-5" /> },
    { id: 'videos', name: 'Educational Videos', icon: <Video className="h-5 w-5" /> },
    { id: 'wellness', name: 'Wellness Tips', icon: <Heart className="h-5 w-5" /> }
  ];

  const resources = [
    // Patient Forms
    {
      id: 1,
      title: "New Patient Registration Form",
      category: "forms",
      type: "PDF",
      description: "Complete patient information and medical history form for first-time patients.",
      icon: <FileText className="h-6 w-6 text-blue-500" />,
      size: "2.3 MB",
      downloads: 1250
    },
    {
      id: 2,
      title: "Insurance Information Form",
      category: "forms",
      type: "PDF",
      description: "Insurance verification and authorization form for all medical services.",
      icon: <FileText className="h-6 w-6 text-green-500" />,
      size: "1.8 MB",
      downloads: 890
    },
    {
      id: 3,
      title: "Consent for Treatment Form",
      category: "forms",
      type: "PDF",
      description: "General consent form for medical treatment and procedures.",
      icon: <FileText className="h-6 w-6 text-purple-500" />,
      size: "1.2 MB",
      downloads: 2100
    },

    // Health Guides
    {
      id: 4,
      title: "Heart Health Guide",
      category: "guides",
      type: "Guide",
      description: "Comprehensive guide to maintaining cardiovascular health and preventing heart disease.",
      icon: <Heart className="h-6 w-6 text-red-500" />,
      size: "4.5 MB",
      downloads: 3200
    },
    {
      id: 5,
      title: "Diabetes Management Handbook",
      category: "guides",
      type: "Guide",
      description: "Complete guide to managing diabetes with diet, exercise, and medication tips.",
      icon: <Pill className="h-6 w-6 text-orange-500" />,
      size: "6.2 MB",
      downloads: 1800
    },
    {
      id: 6,
      title: "Pregnancy & Childbirth Guide",
      category: "guides",
      type: "Guide",
      description: "Essential information for expecting mothers from pregnancy through delivery.",
      icon: <Baby className="h-6 w-6 text-pink-500" />,
      size: "8.1 MB",
      downloads: 950
    },

    // Educational Videos
    {
      id: 7,
      title: "CPR Training Video",
      category: "videos",
      type: "Video",
      description: "Step-by-step CPR training for adults, children, and infants.",
      icon: <Video className="h-6 w-6 text-red-500" />,
      size: "125 MB",
      downloads: 4500
    },
    {
      id: 8,
      title: "Understanding Your MRI Results",
      category: "videos",
      type: "Video",
      description: "Educational video explaining how to read and understand MRI scan results.",
      icon: <Video className="h-6 w-6 text-blue-500" />,
      size: "89 MB",
      downloads: 2300
    },

    // Wellness Tips
    {
      id: 9,
      title: "10 Tips for Better Sleep",
      category: "wellness",
      type: "Article",
      description: "Evidence-based strategies for improving sleep quality and duration.",
      icon: <Brain className="h-6 w-6 text-indigo-500" />,
      size: "850 KB",
      downloads: 1600
    },
    {
      id: 10,
      title: "Nutrition Guide for Seniors",
      category: "wellness",
      type: "Article",
      description: "Nutritional recommendations and meal planning for older adults.",
      icon: <Heart className="h-6 w-6 text-green-500" />,
      size: "2.1 MB",
      downloads: 780
    }
  ];

  const faqs = [
    {
      question: "How do I access my medical records?",
      answer: "You can access your medical records through our patient portal. Register online with your patient ID and contact information, or visit the Health Information Management department with valid ID."
    },
    {
      question: "What insurance plans do you accept?",
      answer: "We accept most major insurance plans including Blue Cross Blue Shield, Aetna, Cigna, UnitedHealthcare, and Medicare. Please contact our billing department to verify coverage for your specific plan."
    },
    {
      question: "How do I prepare for my appointment?",
      answer: "Arrive 15 minutes early, bring valid ID and insurance cards, list of current medications, and any relevant medical records. Fast for 8-12 hours if blood work is required."
    },
    {
      question: "Can I get my prescriptions filled at the hospital?",
      answer: "Yes, we have a full-service pharmacy on-site. You can also have prescriptions sent to your preferred external pharmacy."
    },
    {
      question: "What are your visiting hours?",
      answer: "General visiting hours are 8:00 AM to 8:00 PM daily. ICU and specialized units may have different hours. Please check with the nursing station for specific unit policies."
    }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Patient Resources</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Access helpful forms, educational materials, and health information to support your healthcare journey.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {resourceCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                  }`}
                >
                  {category.icon}
                  <span className="ml-2 hidden sm:inline">{category.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((resource) => (
              <div key={resource.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    {resource.icon}
                    <div className="ml-3">
                      <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                        {resource.type}
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{resource.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{resource.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <span>Size: {resource.size}</span>
                    <span>{resource.downloads} downloads</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center text-sm font-medium">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-sm font-medium">
                      <ExternalLink className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredResources.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No resources found matching your criteria.</p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
                className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Find quick answers to common questions about our services and policies.
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Portal CTA */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Need More Information?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Access your medical records, test results, and communicate with your care team through our patient portal.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
              Access Patient Portal
            </button>
            <button className="bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors duration-200">
              Contact Patient Services
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResourcesPage;
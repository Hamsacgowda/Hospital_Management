import React from 'react';
import { Phone, MapPin, Clock, AlertTriangle, Ambulance, Heart, Brain, Bone } from 'lucide-react';

const EmergencyPage: React.FC = () => {
  const emergencyServices = [
    {
      icon: <Heart className="h-8 w-8 text-red-500" />,
      title: "Cardiac Emergency",
      description: "24/7 cardiac catheterization lab and specialized heart care team",
      response: "< 90 minutes door-to-balloon time"
    },
    {
      icon: <Brain className="h-8 w-8 text-purple-500" />,
      title: "Stroke Care",
      description: "Comprehensive stroke center with advanced neurological care",
      response: "< 60 minutes door-to-treatment"
    },
    {
      icon: <Bone className="h-8 w-8 text-blue-500" />,
      title: "Trauma Center",
      description: "Level I trauma center equipped for the most critical injuries",
      response: "< 15 minutes to trauma team activation"
    },
    {
      icon: <AlertTriangle className="h-8 w-8 text-orange-500" />,
      title: "General Emergency",
      description: "Full-service emergency department for all urgent medical needs",
      response: "Immediate triage assessment"
    }
  ];

  const whenToVisit = [
    {
      category: "Call 911 Immediately",
      color: "bg-red-100 border-red-500 text-red-800",
      symptoms: [
        "Chest pain or pressure",
        "Difficulty breathing or shortness of breath",
        "Signs of stroke (FAST: Face, Arms, Speech, Time)",
        "Severe bleeding or trauma",
        "Loss of consciousness",
        "Severe allergic reaction",
        "Poisoning or overdose"
      ]
    },
    {
      category: "Visit Emergency Room",
      color: "bg-orange-100 border-orange-500 text-orange-800",
      symptoms: [
        "High fever with severe symptoms",
        "Severe abdominal pain",
        "Head injury with confusion",
        "Broken bones or dislocations",
        "Severe burns",
        "Eye injuries",
        "Severe mental health crisis"
      ]
    },
    {
      category: "Consider Urgent Care",
      color: "bg-yellow-100 border-yellow-500 text-yellow-800",
      symptoms: [
        "Minor cuts requiring stitches",
        "Sprains and minor fractures",
        "Fever without severe symptoms",
        "Ear infections",
        "Minor burns",
        "Skin rashes or infections",
        "Urinary tract infections"
      ]
    }
  ];

  const preparationTips = [
    {
      title: "Important Documents",
      items: [
        "Photo identification (driver's license, passport)",
        "Insurance cards and information",
        "List of current medications",
        "Emergency contact information",
        "Medical history summary",
        "Advance directives if applicable"
      ]
    },
    {
      title: "What to Bring",
      items: [
        "Comfortable clothing and shoes",
        "Cell phone and charger",
        "Small amount of cash",
        "Comfort items (book, tablet)",
        "Any medications you're currently taking",
        "List of allergies"
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Emergency Header */}
      <section className="bg-red-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white text-red-600 rounded-full p-4">
                <AlertTriangle className="h-12 w-12" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Emergency Services</h1>
            <p className="text-xl md:text-2xl text-red-100 mb-8">
              24/7 Emergency Care When You Need It Most
            </p>
            <div className="bg-white text-red-600 rounded-lg p-6 max-w-2xl mx-auto">
              <div className="flex items-center justify-center mb-2">
                <Phone className="h-6 w-6 mr-2" />
                <span className="text-lg font-semibold">Emergency Hotline</span>
              </div>
              <p className="text-3xl font-bold">(555) 911-HELP</p>
              <p className="text-sm text-red-500 mt-2">For life-threatening emergencies, call 911</p>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Emergency Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive emergency care with specialized teams and advanced technology available 24/7.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {emergencyServices.map((service, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200">
                <div className="flex justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center">{service.title}</h3>
                <p className="text-gray-600 text-sm mb-3 text-center">{service.description}</p>
                <div className="bg-blue-50 rounded-lg p-3 text-center">
                  <p className="text-blue-800 text-xs font-medium">Response Time</p>
                  <p className="text-blue-900 font-semibold text-sm">{service.response}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* When to Visit */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">When to Seek Emergency Care</h2>
            <p className="text-xl text-gray-600">
              Understanding when to seek emergency care can save valuable time and potentially save lives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whenToVisit.map((category, index) => (
              <div key={index} className={`border-l-4 rounded-lg p-6 ${category.color}`}>
                <h3 className="text-lg font-bold mb-4">{category.category}</h3>
                <ul className="space-y-2">
                  {category.symptoms.map((symptom, symptomIndex) => (
                    <li key={symptomIndex} className="flex items-start text-sm">
                      <div className="w-2 h-2 rounded-full bg-current mt-2 mr-3 flex-shrink-0"></div>
                      <span>{symptom}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Contact Info */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Location Info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Emergency Department Location</h2>
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="space-y-4">
                  <div className="flex items-start">
                    <MapPin className="h-6 w-6 text-red-500 mr-3 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Address</h3>
                      <p className="text-gray-600">123 Medical Center Drive<br />Healthcare City, ST 12345</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Clock className="h-6 w-6 text-blue-500 mr-3 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Hours</h3>
                      <p className="text-gray-600">24 hours a day, 7 days a week<br />365 days a year</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Ambulance className="h-6 w-6 text-green-500 mr-3 mt-1" />
                    <div>
                      <h3 className="font-semibold text-gray-900">Emergency Entrance</h3>
                      <p className="text-gray-600">Follow red emergency signs<br />Ambulance bay at rear entrance</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* What to Expect */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">What to Expect</h2>
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 mt-1">1</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Triage Assessment</h3>
                      <p className="text-gray-600 text-sm">Immediate evaluation to determine urgency of care needed</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 mt-1">2</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Registration</h3>
                      <p className="text-gray-600 text-sm">Provide identification, insurance, and contact information</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 mt-1">3</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Medical Evaluation</h3>
                      <p className="text-gray-600 text-sm">Comprehensive assessment by emergency medicine physician</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 mt-1">4</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Treatment & Care</h3>
                      <p className="text-gray-600 text-sm">Appropriate treatment, discharge, or admission as needed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Preparation Tips */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Be Prepared</h2>
            <p className="text-xl text-gray-600">
              Having these items ready can help speed up your emergency room visit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {preparationTips.map((tip, index) => (
              <div key={index} className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{tip.title}</h3>
                <ul className="space-y-2">
                  {tip.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start text-gray-700">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="py-16 bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">In a Life-Threatening Emergency</h2>
          <p className="text-xl mb-8 text-red-100">
            Don't hesitate. Every second counts in an emergency situation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:911"
              className="bg-white text-red-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors duration-200"
            >
              Call 911
            </a>
            <a
              href="tel:555911HELP"
              className="bg-red-700 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-800 transition-colors duration-200 border-2 border-red-300"
            >
              Call Our Emergency Line
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EmergencyPage;
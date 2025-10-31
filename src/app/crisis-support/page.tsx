'use client'


import { Shield, Phone, MessageCircle, Heart, ExternalLink } from 'lucide-react'



export default function CrisisSupport() {
  const crisisResources = [
    {
      name: "National Suicide Prevention Lifeline",
      description: "24/7 free and confidential support",
      contact: "988",
      url: "tel:988",
      icon: <Phone className="w-6 h-6" />
    },
    {
      name: "Crisis Text Line",
      description: "Text HOME to 741741",
      contact: "Text 741741",
      url: "sms:741741?body=HOME",
      icon: <MessageCircle className="w-6 h-6" />
    },
    {
      name: "Emergency Services",
      description: "For immediate emergencies",
      contact: "911",
      url: "tel:911",
      icon: <Heart className="w-6 h-6" />
    }
  ]

  const supportGroups = [
    {
      name: "Anxiety and Depression Association",
      description: "Find local support groups",
      url: "https://adaa.org"
    },
    {
      name: "NAMI (National Alliance on Mental Illness)",
      description: "Support groups and resources",
      url: "https://nami.org"
    },
    {
      name: "Mental Health America",
      description: "Online screening tools",
      url: "https://mhanational.org"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-800">MindTrack</span>
            </div>
            <button 
              onClick={() => window.history.back()}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
            >
              ← Back
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center bg-red-50 border border-red-200 text-red-700 px-6 py-3 rounded-full text-lg font-medium mb-8">
            <Shield className="w-6 h-6 mr-3" />
            You are not alone. Help is available 24/7.
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
            Crisis Support Resources
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            If you're experiencing a mental health crisis or having thoughts of self-harm, 
            please reach out immediately. You deserve support and help is available.
          </p>
        </div>
      </section>

      {/* Immediate Crisis Support */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Get Help Right Now
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {crisisResources.map((resource) => (
              <div key={resource.name} className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-red-600">
                    {resource.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {resource.name}
                </h3>
                <p className="text-gray-600 mb-4">
                  {resource.description}
                </p>
                <a
                  href={resource.url}
                  className="inline-flex items-center bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                >
                  Call {resource.contact}
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Support Resources */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Additional Support Resources
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {supportGroups.map((group) => (
              <div key={group.name} className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {group.name}
                </h3>
                <p className="text-gray-600 mb-4">
                  {group.description}
                </p>
                <a
                  href={group.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors"
                >
                  Visit Website
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Self-Care Reminder */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="w-16 h-16 text-blue-600 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Remember: You Are Valuable
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Your life has meaning and you are not alone in this struggle. 
            Even when it feels overwhelming, there are people who want to help. 
            Please reach out and let someone support you through this difficult time.
          </p>
          
          <div className="bg-white rounded-xl p-8 border border-blue-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Quick Self-Care Steps:
            </h3>
            <ul className="text-left space-y-2 text-gray-600">
              <li>• Take deep, slow breaths</li>
              <li>• Try to connect with someone you trust</li>
              <li>• Remove any harmful objects from your immediate environment</li>
              <li>• Stay with someone you trust if possible</li>
              <li>• Call for professional help - you deserve support</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">MindTrack</span>
          </div>
          <p className="text-gray-400 mb-6">
            Your mental health matters. We're here to support your journey.
          </p>
          <button 
            onClick={() => window.history.back()}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Return to MindTrack
          </button>
        </div>
      </footer>
    </div>
  )
}
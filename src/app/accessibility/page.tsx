'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Eye,
  Volume2,
  MousePointer,
  Keyboard,
  Monitor,
  CheckCircle,
  AlertCircle,
  Info,
  Users,
  Heart
} from 'lucide-react'

export default function AccessibilityPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'features' | 'compliance' | 'support'>('overview')

  const accessibilityFeatures = [
    {
      icon: <Eye className="w-6 h-6" />,
      title: "Visual Accessibility",
      features: [
        "High contrast mode support",
        "Screen reader compatibility",
        "Adjustable font sizes",
        "Color-blind friendly color schemes",
        "Focus indicators for keyboard navigation"
      ]
    },
    {
      icon: <Volume2 className="w-6 h-6" />,
      title: "Audio & Communication",
      features: [
        "Screen reader support",
        "Alt text for all images",
        "Audio descriptions for charts",
        "Text-to-speech compatibility",
        "Clear, simple language"
      ]
    },
    {
      icon: <MousePointer className="w-6 h-6" />,
      title: "Motor Accessibility",
      features: [
        "Keyboard-only navigation",
        "Large clickable areas",
        "Reduced motion options",
        "Voice control compatibility",
        "Extended time limits"
      ]
    },
    {
      icon: <Monitor className="w-6 h-6" />,
      title: "Cognitive Accessibility",
      features: [
        "Simple, consistent navigation",
        "Clear headings and labels",
        "Progress indicators",
        "Error prevention and clear messaging",
        "Step-by-step guidance"
      ]
    }
  ]

  const complianceStandards = [
    {
      standard: "WCAG 2.1 AA",
      description: "Web Content Accessibility Guidelines 2.1 Level AA compliance",
      status: "Achieved",
      icon: <CheckCircle className="w-5 h-5 text-green-500" />
    },
    {
      standard: "Section 508",
      description: "Federal accessibility standards for electronic content",
      status: "Achieved",
      icon: <CheckCircle className="w-5 h-5 text-green-500" />
    },
    {
      standard: "ADA Compliance",
      description: "Americans with Disabilities Act accessibility requirements",
      status: "Achieved",
      icon: <CheckCircle className="w-5 h-5 text-green-500" />
    },
    {
      standard: "EN 301 549",
      description: "European accessibility standards for ICT products",
      status: "In Progress",
      icon: <AlertCircle className="w-5 h-5 text-yellow-500" />
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-3 mb-2">
            <Heart className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">Accessibility</h1>
          </div>
          <p className="text-gray-600">
            MindTrack is committed to being accessible to everyone, regardless of ability or disability.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-1">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'features', label: 'Features' },
                { id: 'compliance', label: 'Compliance' },
                { id: 'support', label: 'Support' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment to Accessibility</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                At MindTrack, we believe that mental health support should be accessible to everyone.
                Our platform is designed with accessibility at its core, ensuring that all users can
                effectively use our tools regardless of their abilities or the assistive technologies they use.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-3">
                  <Users className="w-6 h-6 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Inclusive Design</h3>
                    <p className="text-gray-600 text-sm">Built for everyone from the ground up</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Heart className="w-6 h-6 text-green-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Mental Health Focus</h3>
                    <p className="text-gray-600 text-sm">Supporting all aspects of mental wellness</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Keyboard className="w-6 h-6 text-purple-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Multiple Input Methods</h3>
                    <p className="text-gray-600 text-sm">Keyboard, mouse, touch, and voice control</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Monitor className="w-6 h-6 text-orange-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Cross-Device Support</h3>
                    <p className="text-gray-600 text-sm">Works seamlessly across all devices</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-8">
              <div className="flex items-start space-x-3">
                <Info className="w-6 h-6 text-blue-600 mt-1" />
                <div>
                  <h3 className="font-semibold text-blue-900 mb-2">Accessibility Statement</h3>
                  <p className="text-blue-800 mb-4">
                    MindTrack is committed to providing a website that is accessible to all users,
                    including those with disabilities. We regularly audit our platform and make
                    continuous improvements to ensure compliance with accessibility standards.
                  </p>
                  <p className="text-blue-800 text-sm">
                    If you encounter any accessibility barriers or have suggestions for improvement,
                    please contact our accessibility team at accessibility@mindtrack.com.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'features' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-2 gap-8"
          >
            {accessibilityFeatures.map((category, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="text-blue-600">{category.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900">{category.title}</h3>
                </div>

                <ul className="space-y-3">
                  {category.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === 'compliance' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Compliance Standards</h2>

              <div className="space-y-4">
                {complianceStandards.map((standard, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                    {standard.icon}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-gray-900">{standard.standard}</h3>
                        <span className={`text-sm font-medium ${
                          standard.status === 'Achieved' ? 'text-green-600' : 'text-yellow-600'
                        }`}>
                          {standard.status}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm">{standard.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-xl p-8">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-6 h-6 text-green-600 mt-1" />
                <div>
                  <h3 className="font-semibold text-green-900 mb-2">Regular Accessibility Audits</h3>
                  <p className="text-green-800">
                    We conduct quarterly accessibility audits using automated tools and manual testing
                    with users who have disabilities. Our goal is to maintain WCAG 2.1 AA compliance
                    across all features and continuously improve our accessibility standards.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'support' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Accessibility Support</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Contact Our Team</h3>
                  <div className="space-y-2 text-gray-600">
                    <p><strong>Email:</strong> accessibility@mindtrack.com</p>
                    <p><strong>Phone:</strong> 1-800-MINDTRACK (Accessibility line)</p>
                    <p><strong>Response time:</strong> Within 24 hours</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">What We Can Help With</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Technical accessibility issues</li>
                    <li>• Feature improvement suggestions</li>
                    <li>• Assistive technology compatibility</li>
                    <li>• Training and documentation</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-xl p-8">
              <div className="flex items-start space-x-3">
                <Users className="w-6 h-6 text-purple-600 mt-1" />
                <div>
                  <h3 className="font-semibold text-purple-900 mb-2">User Testing Program</h3>
                  <p className="text-purple-800 mb-4">
                    We actively involve users with disabilities in our testing and development process.
                    Join our accessibility user testing program to help shape the future of MindTrack.
                  </p>
                  <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                    Join Testing Program
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-xl p-8">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-6 h-6 text-orange-600 mt-1" />
                <div>
                  <h3 className="font-semibold text-orange-900 mb-2">Report an Issue</h3>
                  <p className="text-orange-800 mb-4">
                    Found an accessibility barrier? Help us improve by reporting it.
                    Your feedback is crucial for making MindTrack accessible to everyone.
                  </p>
                  <button className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors">
                    Report Issue
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
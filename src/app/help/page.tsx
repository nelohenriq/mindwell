'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  HelpCircle,
  Search,
  Book,
  MessageCircle,
  Phone,
  Mail,
  ChevronDown,
  ChevronRight,
  ExternalLink
} from 'lucide-react'

export default function HelpCenterPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null)

  const faqs = [
    {
      question: "How do I track my mood?",
      answer: "Click the 'Quick Mood Check' button on your dashboard or go to the mood tracking page. Select your current emotional state from the visual scale, and optionally add notes about what's affecting your mood."
    },
    {
      question: "Is my journal data private and secure?",
      answer: "Yes, absolutely. All your journal entries are encrypted end-to-end and stored securely. Only you can access your personal data. We use bank-level encryption and never share your information with third parties."
    },
    {
      question: "How do the AI recommendations work?",
      answer: "Our AI analyzes your mood patterns, journal entries, and usage history to provide personalized coping strategies and insights. The AI learns from your feedback to improve future recommendations."
    },
    {
      question: "Can I export my data?",
      answer: "Yes, you can export your mood tracking data, journal entries, and progress reports from your account settings. Data is exported in a secure, readable format."
    },
    {
      question: "What should I do in a crisis?",
      answer: "If you're experiencing a mental health crisis, immediately contact emergency services (911) or the National Suicide Prevention Lifeline (988). MindTrack provides crisis resources but is not a substitute for professional emergency care."
    },
    {
      question: "How do I change my password?",
      answer: "Go to your account settings, click on 'Security', and select 'Change Password'. You'll need to enter your current password and choose a new secure password."
    }
  ]

  const filteredFAQs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-3 mb-2">
            <HelpCircle className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">Help Center</h1>
          </div>
          <p className="text-gray-600">
            Find answers to common questions and get the support you need.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for help..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              />
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>

            <div className="space-y-4">
              {filteredFAQs.map((faq, index) => (
                <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <button
                    onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-medium text-gray-900">{faq.question}</span>
                    {expandedFAQ === index ? (
                      <ChevronDown className="w-5 h-5 text-gray-500" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-gray-500" />
                    )}
                  </button>

                  {expandedFAQ === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-4"
                    >
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>

            {filteredFAQs.length === 0 && searchQuery && (
              <div className="text-center py-12">
                <HelpCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
                <p className="text-gray-600">Try adjusting your search terms or browse the categories below.</p>
              </div>
            )}
          </motion.div>

          {/* Help Resources */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Quick Help */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                <Book className="w-5 h-5 mr-2 text-blue-600" />
                Quick Help
              </h3>
              <div className="space-y-3">
                <a href="/getting-started" className="block p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                  <div className="font-medium text-blue-900">Getting Started Guide</div>
                  <div className="text-sm text-blue-700">Learn the basics in 5 minutes</div>
                </a>
                <a href="/features" className="block p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                  <div className="font-medium text-green-900">Feature Overview</div>
                  <div className="text-sm text-green-700">Explore all MindTrack features</div>
                </a>
                <a href="/security" className="block p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
                  <div className="font-medium text-purple-900">Privacy & Security</div>
                  <div className="text-sm text-purple-700">How we protect your data</div>
                </a>
              </div>
            </div>

            {/* Contact Support */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                <MessageCircle className="w-5 h-5 mr-2 text-green-600" />
                Contact Support
              </h3>
              <div className="space-y-3">
                <a href="/contact" className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <Mail className="w-4 h-4 mr-3 text-gray-600" />
                  <div>
                    <div className="font-medium text-gray-900">Email Support</div>
                    <div className="text-sm text-gray-600">support@mindtrack.com</div>
                  </div>
                </a>
                <a href="/contact" className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <Phone className="w-4 h-4 mr-3 text-gray-600" />
                  <div>
                    <div className="font-medium text-gray-900">Phone Support</div>
                    <div className="text-sm text-gray-600">1-800-MINDTRACK</div>
                  </div>
                </a>
              </div>
            </div>

            {/* Crisis Resources */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-6">
              <h3 className="font-semibold text-red-900 mb-4 flex items-center">
                <Phone className="w-5 h-5 mr-2 text-red-600" />
                Crisis Support
              </h3>
              <div className="space-y-2 text-sm text-red-800">
                <p><strong>Emergency:</strong> Call 911</p>
                <p><strong>National Suicide Prevention:</strong> 988</p>
                <p><strong>Crisis Text Line:</strong> Text HOME to 741741</p>
                <a href="/crisis-support" className="inline-flex items-center text-red-700 hover:text-red-900 font-medium mt-2">
                  View all resources
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </div>
            </div>

            {/* Community */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="font-semibold text-blue-900 mb-4 flex items-center">
                <MessageCircle className="w-5 h-5 mr-2 text-blue-600" />
                Community
              </h3>
              <p className="text-sm text-blue-800 mb-4">
                Connect with others on similar journeys in our moderated community.
              </p>
              <a href="/community" className="inline-flex items-center text-blue-700 hover:text-blue-900 font-medium">
                Join the conversation
                <ExternalLink className="w-3 h-3 ml-1" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
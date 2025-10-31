'use client'

import { motion } from 'framer-motion'
import { 
  Heart, 
  FileText, 
  Scale, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  Clock,
  Mail,
  Phone,
  Globe
} from 'lucide-react'

export default function TermsOfService() {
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
            <div className="hidden md:flex items-center space-x-8">
              <a href="/" className="text-gray-600 hover:text-blue-600 transition-colors">Home</a>
              <a href="/features" className="text-gray-600 hover:text-blue-600 transition-colors">Features</a>
              <a href="/security" className="text-gray-600 hover:text-blue-600 transition-colors">Security</a>
              <a href="/about" className="text-gray-600 hover:text-blue-600 transition-colors">About</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Scale className="w-4 h-4 mr-2" />
              Terms of Service
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Terms and Conditions
              <span className="text-gradient block">for MindTrack</span>
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              These terms govern your use of MindTrack's mental health platform. By using our services, 
              you agree to these terms, which are designed to protect both you and our community.
            </p>

            <div className="text-sm text-gray-500">
              <p>Last updated: October 30, 2024</p>
            </div>
          </motion.div>

          {/* Key Points */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6 mb-12"
          >
            {[
              {
                icon: <Shield className="w-6 h-6" />,
                title: "Your Privacy Protected",
                description: "All terms comply with our privacy-first approach"
              },
              {
                icon: <FileText className="w-6 h-6" />,
                title: "Clear & Transparent",
                description: "Written in plain language, no legal jargon"
              },
              {
                icon: <CheckCircle className="w-6 h-6" />,
                title: "User-Friendly",
                description: "Designed to protect users, not just the company"
              }
            ].map((point, index) => (
              <div key={point.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-purple-600">{point.icon}</div>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{point.title}</h3>
                <p className="text-sm text-gray-600">{point.description}</p>
              </div>
            ))}
          </motion.div>

          {/* Terms Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <div className="prose prose-lg max-w-none">
              
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <FileText className="w-6 h-6 mr-3 text-purple-600" />
                  1. Acceptance of Terms
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    By accessing or using MindTrack's services, you accept and agree to be bound by the terms 
                    and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                  </p>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2 mt-0.5" />
                      <p className="text-yellow-800 text-sm">
                        <strong>Important:</strong> These terms apply to all users, including healthcare providers, 
                        patients, and visitors to our platform.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Heart className="w-6 h-6 mr-3 text-purple-600" />
                  2. Description of Service
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    MindTrack is a digital mental health platform that provides:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Mood tracking and mental health monitoring tools</li>
                    <li>AI-powered coping strategies and recommendations</li>
                    <li>Secure journaling and note-taking capabilities</li>
                    <li>Progress analytics and wellness insights</li>
                    <li>Crisis support resources and emergency contacts</li>
                    <li>Integration with healthcare providers (where available)</li>
                  </ul>
                  <p>
                    Our services are designed to support, not replace, professional mental health care.
                  </p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Shield className="w-6 h-6 mr-3 text-purple-600" />
                  3. User Accounts and Security
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>To use MindTrack, you must:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Provide accurate and complete registration information</li>
                    <li>Maintain the security of your account credentials</li>
                    <li>Notify us immediately of any unauthorized use</li>
                    <li>Be responsible for all activities under your account</li>
                    <li>Be at least 13 years old to create an account</li>
                  </ul>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start">
                      <Shield className="w-5 h-5 text-blue-600 mr-2 mt-0.5" />
                      <p className="text-blue-800 text-sm">
                        <strong>Security Note:</strong> You are responsible for maintaining the confidentiality 
                        of your login credentials and for all activities that occur under your account.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <CheckCircle className="w-6 h-6 mr-3 text-purple-600" />
                  4. Acceptable Use Policy
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>You agree to use MindTrack responsibly and lawfully. You must NOT:</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Prohibited Activities:</h4>
                      <ul className="list-disc pl-4 space-y-1 text-sm">
                        <li>Share account credentials with others</li>
                        <li>Use the service for illegal activities</li>
                        <li>Harass or abuse other users</li>
                        <li>Attempt to hack or disrupt our systems</li>
                        <li>Share explicit or harmful content</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Content Guidelines:</h4>
                      <ul className="list-disc pl-4 space-y-1 text-sm">
                        <li>No medical diagnosis or treatment</li>
                        <li>No sharing of others' private information</li>
                        <li>No spam or promotional content</li>
                        <li>Respect community guidelines</li>
                        <li>Report inappropriate content</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <AlertTriangle className="w-6 h-6 mr-3 text-purple-600" />
                  5. Medical Disclaimer
                </h2>
                <div className="space-y-4 text-gray-700">
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-800 font-semibold mb-2">Important Medical Notice</p>
                    <ul className="list-disc pl-4 space-y-1 text-sm text-red-700">
                      <li>MindTrack is not a substitute for professional mental health care</li>
                      <li>Our platform does not provide medical diagnosis or treatment</li>
                      <li>Always consult qualified healthcare professionals for medical advice</li>
                      <li>In case of emergency, contact local emergency services immediately</li>
                      <li>Do not rely solely on our platform for crisis intervention</li>
                    </ul>
                  </div>
                  <p>
                    While our AI recommendations are based on established therapeutic practices, 
                    they should not replace professional medical advice, diagnosis, or treatment.
                  </p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Clock className="w-6 h-6 mr-3 text-purple-600" />
                  6. Service Availability and Modifications
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    We strive to maintain continuous service but cannot guarantee 100% uptime. We may:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Perform scheduled maintenance that may temporarily affect access</li>
                    <li>Modify or discontinue features with reasonable notice</li>
                    <li>Update these terms periodically (continued use constitutes acceptance)</li>
                    <li>Suspend or terminate accounts for violations of these terms</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <XCircle className="w-6 h-6 mr-3 text-purple-600" />
                  7. Limitation of Liability
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    MindTrack and its operators shall not be liable for:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Indirect, incidental, or consequential damages</li>
                    <li>Loss of data or interruption of service</li>
                    <li>Decisions made based on platform recommendations</li>
                    <li>Interactions with other users</li>
                    <li>Third-party content or links</li>
                  </ul>
                  <p>
                    Our total liability shall not exceed the amount paid for our services in the 12 months 
                    preceding the claim.
                  </p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Globe className="w-6 h-6 mr-3 text-purple-600" />
                  8. Intellectual Property
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    The MindTrack platform, including all content, features, and functionality, is owned by 
                    MindTrack and protected by intellectual property laws. You retain rights to content you 
                    create, while granting us necessary licenses to provide the service.
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>You own your personal content and data</li>
                    <li>We own the platform and its proprietary features</li>
                    <li>You may not copy or redistribute our content</li>
                    <li>You may not reverse engineer our platform</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Mail className="w-6 h-6 mr-3 text-purple-600" />
                  9. Termination
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>You may terminate your account at any time by:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Contacting our support team</li>
                    <li>Using the account deletion feature in settings</li>
                    <li>Noting that some information may be retained for legal compliance</li>
                  </ul>
                  <p>
                    We may terminate accounts for violations of these terms, illegal activity, 
                    or extended periods of inactivity.
                  </p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Scale className="w-6 h-6 mr-3 text-purple-600" />
                  10. Governing Law and Disputes
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    These terms are governed by the laws of California, United States. Any disputes 
                    will be resolved through binding arbitration, except for intellectual property claims 
                    which may be brought in court.
                  </p>
                  <p>
                    We encourage resolving disputes through our customer support team before pursuing 
                    formal legal action.
                  </p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Phone className="w-6 h-6 mr-3 text-purple-600" />
                  11. Contact Information
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>If you have questions about these Terms of Service, please contact us:</p>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="space-y-2">
                      <p><strong>Email:</strong> legal@mindtrack.com</p>
                      <p><strong>Mail:</strong> MindTrack Legal Department<br />123 Privacy Street<br />San Francisco, CA 94102</p>
                      <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                    </div>
                  </div>
                </div>
              </section>

            </div>
          </motion.div>

          {/* Summary Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 mt-8 border border-purple-200"
          >
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Terms Summary</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                  <span>Use responsibly and legally</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                  <span>Not a substitute for professional care</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                  <span>Your data remains your property</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                  <span>We protect your privacy</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
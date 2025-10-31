'use client'

import { motion } from 'framer-motion'
import { 
  Heart, 
  Shield, 
  Eye, 
  Lock, 
  UserCheck, 
  Database, 
  Globe, 
  AlertCircle,
  CheckCircle,
  FileText,
  Phone,
  Mail
} from 'lucide-react'

export default function PrivacyPolicy() {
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
            <div className="inline-flex items-center bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="w-4 h-4 mr-2" />
              Privacy Policy
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Your Privacy is
              <span className="text-gradient block">Our Priority</span>
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              At MindTrack, we are committed to protecting your privacy and being transparent about how we collect, use, and safeguard your information. This policy explains our practices in clear, understandable language.
            </p>

            <div className="text-sm text-gray-500">
              <p>Last updated: October 30, 2024</p>
            </div>
          </motion.div>

          {/* Key Privacy Points */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6 mb-12"
          >
            {[
              {
                icon: <Lock className="w-6 h-6" />,
                title: "End-to-End Encryption",
                description: "Your data is encrypted before it leaves your device"
              },
              {
                icon: <Eye className="w-6 h-6" />,
                title: "Zero-Knowledge",
                description: "We cannot see your unencrypted personal information"
              },
              {
                icon: <UserCheck className="w-6 h-6" />,
                title: "You Control",
                description: "You own and control your data at all times"
              }
            ].map((point, index) => (
              <div key={point.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-teal-600">{point.icon}</div>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{point.title}</h3>
                <p className="text-sm text-gray-600">{point.description}</p>
              </div>
            ))}
          </motion.div>

          {/* Policy Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            <div className="prose prose-lg max-w-none">
              
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <FileText className="w-6 h-6 mr-3 text-teal-600" />
                  1. Information We Collect
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    We collect only the information necessary to provide you with our mental health services. This includes:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Account Information:</strong> Email address, name, and profile information you provide</li>
                    <li><strong>Mental Health Data:</strong> Mood entries, journal content, and coping strategies (encrypted end-to-end)</li>
                    <li><strong>Usage Data:</strong> How you interact with our platform to improve services</li>
                    <li><strong>Device Information:</strong> Basic technical information to ensure platform compatibility</li>
                  </ul>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                    <div className="flex items-start">
                      <AlertCircle className="w-5 h-5 text-blue-600 mr-2 mt-0.5" />
                      <p className="text-blue-800 text-sm">
                        <strong>Important:</strong> All sensitive mental health information is encrypted on your device 
                        before transmission and can only be decrypted with your personal key.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Database className="w-6 h-6 mr-3 text-teal-600" />
                  2. How We Use Your Information
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>We use your information solely to provide and improve our mental health services:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Provide personalized mental health tracking and insights</li>
                    <li>Deliver AI-powered coping strategies and recommendations</li>
                    <li>Enable secure communication with your healthcare providers</li>
                    <li>Ensure platform security and prevent abuse</li>
                    <li>Improve our services through aggregated, anonymized analytics</li>
                  </ul>
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
                    <div className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5" />
                      <p className="text-green-800 text-sm">
                        <strong>Commitment:</strong> We never sell, rent, or share your personal information with third parties for marketing purposes.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Lock className="w-6 h-6 mr-3 text-teal-600" />
                  3. Data Security & Encryption
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>Your data security is our highest priority:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>End-to-End Encryption:</strong> AES-256 encryption protects all sensitive data</li>
                    <li><strong>Zero-Knowledge Architecture:</strong> We cannot access your unencrypted mental health information</li>
                    <li><strong>Secure Transmission:</strong> All data transfers use TLS 1.3 encryption</li>
                    <li><strong>HIPAA Compliance:</strong> We meet healthcare data protection standards</li>
                    <li><strong>Regular Audits:</strong> Third-party security assessments ensure ongoing protection</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Globe className="w-6 h-6 mr-3 text-teal-600" />
                  4. Your Rights & Choices
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>You have complete control over your personal information:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Access:</strong> Download all your data at any time</li>
                    <li><strong>Correction:</strong> Update or correct your information</li>
                    <li><strong>Deletion:</strong> Permanently delete your account and data</li>
                    <li><strong>Portability:</strong> Transfer your data to other services</li>
                    <li><strong>Opt-out:</strong> Disable data collection for analytics</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <UserCheck className="w-6 h-6 mr-3 text-teal-600" />
                  5. Data Sharing & Third Parties
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    We do not share your personal information except in limited, specific circumstances:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Healthcare Providers:</strong> With your explicit consent for treatment purposes</li>
                    <li><strong>Emergency Situations:</strong> When required by law to prevent harm</li>
                    <li><strong>Service Providers:</strong> Trusted partners who help us operate our platform (under strict confidentiality agreements)</li>
                    <li><strong>Legal Requirements:</strong> When required by valid legal process</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Shield className="w-6 h-6 mr-3 text-teal-600" />
                  6. International Data Transfers
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Your data may be processed in countries other than your own. We ensure appropriate safeguards 
                    are in place, including:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li> adequacy decisions by relevant authorities</li>
                    <li>Standard contractual clauses</li>
                    <li>Certification schemes</li>
                    <li>Your explicit consent where required</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Eye className="w-6 h-6 mr-3 text-teal-600" />
                  7. Cookies & Tracking
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    We use minimal tracking to ensure platform functionality:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Essential Cookies:</strong> Required for platform operation</li>
                    <li><strong>Analytics:</strong> Aggregated usage statistics (anonymized)</li>
                    <li><strong>Security:</strong> Fraud prevention and abuse detection</li>
                  </ul>
                  <p>
                    You can control cookie settings through your browser preferences.
                  </p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <FileText className="w-6 h-6 mr-3 text-teal-600" />
                  8. Children's Privacy
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Our services are not intended for children under 13. We do not knowingly collect personal 
                    information from children under 13. If we become aware that we have collected such information, 
                    we will take steps to delete it promptly.
                  </p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <Mail className="w-6 h-6 mr-3 text-teal-600" />
                  9. Contact Us
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>If you have questions about this Privacy Policy or our privacy practices, please contact us:</p>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="space-y-2">
                      <p><strong>Email:</strong> privacy@mindtrack.com</p>
                      <p><strong>Mail:</strong> MindTrack Privacy Officer<br />123 Privacy Street<br />San Francisco, CA 94102</p>
                      <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <FileText className="w-6 h-6 mr-3 text-teal-600" />
                  10. Policy Updates
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p>
                    We may update this Privacy Policy from time to time. We will notify you of any material 
                    changes by posting the new Privacy Policy on this page and updating the "Last updated" date. 
                    Your continued use of our services after any changes constitutes acceptance of the updated policy.
                  </p>
                </div>
              </section>

            </div>
          </motion.div>

          {/* Summary Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl p-6 mt-8 border border-teal-200"
          >
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Privacy Summary</h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                  <span>Your data is encrypted end-to-end</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                  <span>We never sell your information</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                  <span>You control your data</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                  <span>HIPAA compliant and secure</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
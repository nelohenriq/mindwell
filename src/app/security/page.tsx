'use client'

import { motion } from 'framer-motion'
import {
  Heart,
  Shield,
  Lock,
  CheckCircle,
  Users,
  FileCheck,
  Eye,
  Server,
  Award,
  Clock,
  Globe,
  ArrowRight,
  Sparkles,
  AlertTriangle,
  Fingerprint,
  Database
} from 'lucide-react'

export default function Security() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="w-4 h-4 mr-2" />
              Security & Privacy First
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-6 leading-tight">
              Bank-Level Security for
              <span className="text-gradient block">Your Mental Health</span>
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              We understand that mental health information is deeply personal. That's why we've built our platform with enterprise-grade security and privacy-first architecture to protect your most sensitive data.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-teal-600 text-white font-semibold py-4 px-8 rounded-lg hover:bg-teal-700 transition-colors flex items-center justify-center">
                View Security Audit
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
              <button className="border border-gray-300 text-gray-700 font-semibold py-4 px-8 rounded-lg hover:bg-gray-50 transition-colors">
                Download Security Whitepaper
              </button>
            </div>
          </motion.div>

          {/* Security Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
          >
            {[
              { icon: <Shield className="w-8 h-8" />, label: "HIPAA Compliant", color: "teal" },
              { icon: <Lock className="w-8 h-8" />, label: "AES-256 Encryption", color: "blue" },
              { icon: <FileCheck className="w-8 h-8" />, label: "SOC 2 Certified", color: "green" },
              { icon: <Award className="w-8 h-8" />, label: "ISO 27001", color: "purple" }
            ].map((badge, index) => (
              <div key={badge.label} className="text-center">
                <div className={`w-16 h-16 rounded-full bg-${badge.color}-100 flex items-center justify-center mx-auto mb-3`}>
                  <div className={`text-${badge.color}-600`}>{badge.icon}</div>
                </div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{badge.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Core Security Features */}
          <div className="space-y-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">Security at Every Layer</h2>
                <p className="text-lg text-gray-600 dark:text-gray-300">Comprehensive protection from device to data center</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    icon: <Fingerprint className="w-8 h-8" />,
                    title: "End-to-End Encryption",
                    description: "Your data is encrypted on your device and can only be decrypted by you. We never see your unencrypted data.",
                    features: ["AES-256 encryption", "Perfect forward secrecy", "Client-side encryption", "Zero-knowledge architecture"]
                  },
                  {
                    icon: <Server className="w-8 h-8" />,
                    title: "Secure Infrastructure",
                    description: "Our servers are protected by enterprise-grade security measures and monitored 24/7.",
                    features: ["Multi-factor authentication", "Intrusion detection", "DDoS protection", "Regular security audits"]
                  },
                  {
                    icon: <Eye className="w-8 h-8" />,
                    title: "Privacy by Design",
                    description: "We've built privacy into every feature. You control your data and how it's used.",
                    features: ["Data minimization", "Purpose limitation", "User consent", "Privacy controls"]
                  },
                  {
                    icon: <Database className="w-8 h-8" />,
                    title: "Data Segmentation",
                    description: "Your data is compartmentalized and isolated, ensuring even if one area is compromised, others remain secure.",
                    features: ["Logical separation", "Access controls", "Database encryption", "Backup isolation"]
                  },
                  {
                    icon: <Clock className="w-8 h-8" />,
                    title: "Automated Monitoring",
                    description: "AI-powered security monitoring detects and responds to threats in real-time.",
                    features: ["Anomaly detection", "Behavioral analysis", "Automated responses", "Incident logging"]
                  },
                  {
                    icon: <Globe className="w-8 h-8" />,
                    title: "Global Compliance",
                    description: "We meet the highest international standards for data protection and healthcare privacy.",
                    features: ["GDPR compliant", "HIPAA ready", "PHIPA certified", "Regional data residency"]
                  }
                ].map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="card-mental-health"
                  >
                    <div className="w-16 h-16 rounded-xl bg-teal-100 flex items-center justify-center mb-4">
                      <div className="text-teal-600">{feature.icon}</div>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">{feature.description}</p>
                    <ul className="space-y-2">
                      {feature.features.map((item) => (
                        <li key={item} className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Security Process */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">Our Security Process</h2>
                <p className="text-lg text-gray-600 dark:text-gray-300">How we protect your data every step of the way</p>
              </div>

              <div className="grid md:grid-cols-4 gap-6">
                {[
                  {
                    step: "1",
                    title: "Data Collection",
                    description: "Your data is encrypted before it leaves your device using your personal key."
                  },
                  {
                    step: "2", 
                    title: "Secure Transit",
                    description: "All data is transmitted over TLS 1.3 with certificate pinning."
                  },
                  {
                    step: "3",
                    title: "Data Storage",
                    description: "Encrypted data is stored in geographically distributed, SOC 2 certified data centers."
                  },
                  {
                    step: "4",
                    title: "Access Control",
                    description: "Multi-factor authentication and role-based access ensure only authorized access."
                  }
                ].map((step, index) => (
                  <div key={step.step} className="text-center">
                    <div className="w-12 h-12 bg-teal-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                      {step.step}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{step.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{step.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Threat Protection */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">Threat Protection</h2>
                <p className="text-lg text-gray-600 dark:text-gray-300">Comprehensive defense against modern threats</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-6 border border-red-100">
                  <div className="flex items-center mb-4">
                    <AlertTriangle className="w-6 h-6 text-red-600 mr-3" />
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Threat Detection</h3>
                  </div>
                  <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      24/7 security monitoring
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      AI-powered anomaly detection
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      Automated threat response
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      Real-time incident alerts
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-xl p-6 border border-blue-100">
                  <div className="flex items-center mb-4">
                    <Shield className="w-6 h-6 text-blue-600 mr-3" />
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Prevention Measures</h3>
                  </div>
                  <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      DDoS protection and mitigation
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      Advanced firewall configuration
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      Regular penetration testing
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                      Vulnerability management
                    </li>
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Compliance & Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gray-900 rounded-2xl text-white p-8"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Compliance & Certifications</h2>
                <p className="text-gray-300 dark:text-gray-300">We meet the highest industry standards for security and privacy</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: "HIPAA Compliance",
                    description: "Full compliance with HIPAA Privacy and Security Rules for protected health information.",
                    status: "Certified"
                  },
                  {
                    title: "GDPR Ready",
                    description: "Designed to meet European General Data Protection Regulation requirements.",
                    status: "Compliant"
                  },
                  {
                    title: "SOC 2 Type II",
                    description: "Independent audit of our security, availability, and confidentiality controls.",
                    status: "Certified"
                  }
                ].map((cert, index) => (
                  <div key={cert.title} className="bg-gray-800 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-semibold">{cert.title}</h3>
                      <span className="bg-green-600 text-white px-2 py-1 rounded-full text-xs">
                        {cert.status}
                      </span>
                    </div>
                    <p className="text-gray-300 dark:text-gray-300 text-sm">{cert.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Security You Can Trust
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands who trust MindTrack with their most sensitive mental health data. 
              Start your secure mental wellness journey today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-teal-600 font-semibold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center">
                Start Secure Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
              <button className="border border-white text-white font-semibold py-4 px-8 rounded-lg hover:bg-white hover:text-teal-600 transition-colors">
                Security Documentation
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Heart,
  Shield,
  Brain,
  TrendingUp,
  Users,
  Lock,
  Sparkles,
  CheckCircle,
  ArrowRight,
  Star,
  Zap,
  Target,
  MessageCircle
} from 'lucide-react'

export default function Home() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left"
            >
              <div className="inline-flex items-center bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 mr-2" />
                Privacy-First Mental Wellness Platform
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-6 leading-tight">
                Your Mental Health
                <span className="text-gradient block">Journey Starts Here</span>
              </h1>

              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                Track your wellness, discover coping strategies, and grow with AI-powered insights.
                Your data stays private, your journey stays yours.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <Link
                  href="/dashboard"
                  className="btn-primary text-lg px-8 py-4 flex items-center justify-center"
                >
                  Start Your Journey
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link
                  href="/features"
                  className="btn-secondary text-lg px-8 py-4 flex items-center justify-center"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Watch Demo
                </Link>
              </div>

              <div className="flex items-center justify-center lg:justify-start space-x-6 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
                  No credit card required
                </div>
                <div className="flex items-center">
                  <Lock className="w-4 h-4 text-teal-500 mr-1" />
                  End-to-end encrypted
                </div>
                <div className="flex items-center">
                  <Shield className="w-4 h-4 text-teal-500 mr-1" />
                  HIPAA compliant
                </div>
              </div>
            </motion.div>

            {/* Hero Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 max-w-md mx-auto">
                {/* Mood Tracking Card */}
                <div className="emotion-positive rounded-xl p-4 mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Today's Mood</span>
                    <div className="mood-indicator mood-good animate-pulse-soft"></div>
                  </div>
                  <div className="text-2xl font-bold">Feeling Good</div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">+2 points from yesterday</div>
                </div>

                {/* Progress Card */}
                <div className="bg-white border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Weekly Goal</span>
                    <Target className="w-4 h-4 text-blue-500" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full w-3/4"></div>
                    </div>
                    <span className="text-sm font-medium">75%</span>
                  </div>
                  <div className="text-sm text-gray-600 mt-1">5 of 7 days completed</div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -left-4 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center"
              >
                <Brain className="w-4 h-4 text-blue-600" />
              </motion.div>
              
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -right-4 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center"
              >
                <Heart className="w-4 h-4 text-green-600" />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-green-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Everything You Need for Mental Wellness
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Our comprehensive platform combines evidence-based therapeutic techniques with modern technology to support your mental health journey.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Brain className="w-8 h-8" />,
                title: "Smart Mood Tracking",
                description: "Track your emotional patterns with intelligent insights and personalized recommendations based on your unique journey.",
                color: "primary",
                features: ["Visual mood trends", "Pattern recognition", "Personalized insights"]
              },
              {
                icon: <MessageCircle className="w-8 h-8" />,
                title: "AI Coping Strategies",
                description: "Access personalized coping techniques powered by CBT and mindfulness practices, tailored to your current emotional state.",
                color: "trust",
                features: ["CBT exercises", "Mindfulness guides", "Real-time support"]
              },
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Private Journaling",
                description: "Express yourself freely in a secure, encrypted space. Your thoughts stay private while AI helps identify growth patterns.",
                color: "success",
                features: ["End-to-end encryption", "Sentiment analysis", "Reflection prompts"]
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Community Support",
                description: "Connect with others on similar journeys in a safe, moderated space designed for mental health support.",
                color: "purple",
                features: ["Anonymous sharing", "Support groups", "Peer encouragement"]
              },
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: "Progress Analytics",
                description: "Visualize your wellness journey with comprehensive analytics that celebrate your progress and identify areas for growth.",
                color: "calm",
                features: ["Wellness scores", "Growth metrics", "Achievement tracking"]
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Crisis Intervention",
                description: "Immediate access to crisis resources and professional support when you need it most, 24/7.",
                color: "red",
                features: ["24/7 availability", "Professional contacts", "Safety planning"]
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-mental-health hover:scale-105 transition-transform duration-200"
              >
                <div className={`w-16 h-16 rounded-xl bg-${feature.color}-100 flex items-center justify-center mb-4`}>
                  <div className={`text-${feature.color}-600`}>
                    {feature.icon}
                  </div>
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
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-20 bg-gradient-to-r from-teal-50 to-blue-50 dark:from-teal-900/20 dark:to-blue-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Shield className="w-4 h-4 mr-2" />
                Your Privacy is Our Priority
              </div>

              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Bank-Level Security for Your Most Sensitive Data
              </h2>

              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                We understand that mental health information is deeply personal. That's why we've built our platform with privacy-first architecture and enterprise-grade security.
              </p>

              <div className="space-y-4">
                {[
                  {
                    icon: <Lock className="w-5 h-5" />,
                    title: "End-to-End Encryption",
                    description: "Your data is encrypted from your device to ours and can only be decrypted by you."
                  },
                  {
                    icon: <Shield className="w-5 h-5" />,
                    title: "HIPAA Compliant",
                    description: "Meeting the highest standards for healthcare data protection and privacy."
                  },
                  {
                    icon: <Users className="w-5 h-5" />,
                    title: "Zero-Knowledge Architecture",
                    description: "We never have access to your personal health information."
                  }
                ].map((item) => (
                  <div key={item.title} className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <div className="text-teal-600">{item.icon}</div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">{item.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Security Verified</h3>
                  <p className="text-gray-600">Your data is protected by industry-leading security measures</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <span className="text-sm font-medium text-green-700">Encryption</span>
                    <span className="text-green-600 font-semibold">AES-256</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-teal-50 rounded-lg">
                    <span className="text-sm font-medium text-teal-700">Compliance</span>
                    <span className="text-teal-600 font-semibold">HIPAA</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                    <span className="text-sm font-medium text-blue-700">Infrastructure</span>
                    <span className="text-blue-600 font-semibold">SOC 2</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Real Stories, Real Progress
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Join thousands who have found support and growth through MindTrack
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah M.",
                role: "Working Professional",
                content: "MindTrack helped me understand my anxiety patterns and gave me practical tools to manage them. The privacy features made me feel safe to be completely honest.",
                rating: 5
              },
              {
                name: "David L.",
                role: "College Student",
                content: "The mood tracking and AI coping strategies have been game-changers for my mental health. I can see my progress and feel more in control.",
                rating: 5
              },
              {
                name: "Maria R.",
                role: "Parent",
                content: "Finally, a mental health app that respects my privacy. The journaling features have helped me process my emotions and communicate better with my family.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-mental-health"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-gray-100">{testimonial.name}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-white/50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-gray-600 dark:text-gray-300 mb-8">Trusted by thousands worldwide</p>
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 mr-1" />
                <span className="font-medium">4.9/5</span>
                <span className="ml-1">Average rating</span>
              </div>
              <div className="flex items-center">
                <Users className="w-4 h-4 text-blue-500 mr-1" />
                <span>50,000+</span>
                <span className="ml-1">Active users</span>
              </div>
              <div className="flex items-center">
                <Lock className="w-4 h-4 text-teal-500 mr-1" />
                <span>100%</span>
                <span className="ml-1">Privacy focused</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Begin Your Mental Wellness Journey?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands who have found support, growth, and hope through MindTrack.
              Start your free trial today – no credit card required.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/auth/signup"
                className="bg-white text-blue-600 font-semibold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link
                href="/features"
                className="border border-white text-white font-semibold py-4 px-8 rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
              >
                Schedule Demo
              </Link>
            </div>

            <div className="mt-8 flex items-center justify-center space-x-6 text-sm opacity-80">
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                14-day free trial
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                Cancel anytime
              </div>
              <div className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                No setup fees
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">MindTrack</span>
              </div>
              <p className="text-gray-400 mb-4">
                Privacy-first mental wellness platform for tracking, coping, and growing.
              </p>
              <div className="flex space-x-4">
                <button
                  onClick={() => window.open('https://twitter.com/mindtrack', '_blank')}
                  className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                >
                  <span className="sr-only">Twitter</span>
                  🐦
                </button>
                <button
                  onClick={() => window.open('https://linkedin.com/company/mindtrack', '_blank')}
                  className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
                >
                  <span className="sr-only">LinkedIn</span>
                  💼
                </button>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link
                    href="/features"
                    className="hover:text-white transition-colors text-left"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    className="hover:text-white transition-colors text-left"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/security"
                    className="hover:text-white transition-colors text-left"
                  >
                    Security
                  </Link>
                </li>
                <li>
                  <Link
                    href="/api-docs"
                    className="hover:text-white transition-colors text-left"
                  >
                    API
                  </Link>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link
                    href="/help"
                    className="hover:text-white transition-colors text-left"
                  >
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-white transition-colors text-left"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/crisis-support"
                    className="hover:text-white transition-colors text-left"
                  >
                    Crisis Resources
                  </Link>
                </li>
                <li>
                  <Link
                    href="/community"
                    className="hover:text-white transition-colors text-left"
                  >
                    Community
                  </Link>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-white transition-colors text-left"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="hover:text-white transition-colors text-left"
                  >
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/careers"
                    className="hover:text-white transition-colors text-left"
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy"
                    className="hover:text-white transition-colors text-left"
                  >
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 MindTrack. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link
                href="/privacy-policy"
                className="text-gray-400 hover:text-white text-sm transition-colors text-left"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-service"
                className="text-gray-400 hover:text-white text-sm transition-colors text-left"
              >
                Terms of Service
              </Link>
              <Link
                href="/accessibility"
                className="text-gray-400 hover:text-white text-sm transition-colors text-left"
              >
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
'use client'

import { motion } from 'framer-motion'
import {
  Brain,
  MessageCircle,
  Heart,
  Users,
  TrendingUp,
  Zap,
  CheckCircle,
  ArrowRight,
  Shield,
  Lock,
  Target,
  Sparkles,
  Star,
  BarChart3,
  Calendar,
  PenTool,
  Phone
} from 'lucide-react'

export default function Features() {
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
            <div className="inline-flex items-center bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              Complete Feature Overview
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-6 leading-tight">
              Everything You Need for
              <span className="text-gradient block">Mental Wellness</span>
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              Discover how MindTrack's comprehensive suite of features can support your mental health journey with privacy-first technology and evidence-based approaches.
            </p>
          </motion.div>

          {/* Feature Categories */}
          <div className="space-y-16">
            {/* Core Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">Core Features</h2>
                <p className="text-lg text-gray-600 dark:text-gray-300">Essential tools for daily mental wellness</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    icon: <Brain className="w-8 h-8" />,
                    title: "Smart Mood Tracking",
                    description: "Track your emotional patterns with intelligent insights and personalized recommendations based on your unique journey.",
                    features: ["Visual mood trends", "Pattern recognition", "Personalized insights", "Mood correlations", "Export data"]
                  },
                  {
                    icon: <MessageCircle className="w-8 h-8" />,
                    title: "AI Coping Strategies",
                    description: "Access personalized coping techniques powered by CBT and mindfulness practices, tailored to your current emotional state.",
                    features: ["CBT exercises", "Mindfulness guides", "Real-time support", "Progress tracking", "Custom techniques"]
                  },
                  {
                    icon: <Heart className="w-8 h-8" />,
                    title: "Private Journaling",
                    description: "Express yourself freely in a secure, encrypted space. Your thoughts stay private while AI helps identify growth patterns.",
                    features: ["End-to-end encryption", "Sentiment analysis", "Reflection prompts", "Photo attachments", "Voice notes"]
                  },
                  {
                    icon: <Calendar className="w-8 h-8" />,
                    title: "Wellness Scheduling",
                    description: "Plan and track your wellness activities, therapy sessions, and self-care routines with intelligent reminders.",
                    features: ["Calendar integration", "Reminder system", "Goal setting", "Habit tracking", "Progress celebration"]
                  },
                  {
                    icon: <BarChart3 className="w-8 h-8" />,
                    title: "Progress Analytics",
                    description: "Visualize your wellness journey with comprehensive analytics that celebrate your progress and identify areas for growth.",
                    features: ["Wellness scores", "Growth metrics", "Achievement tracking", "Comparative analysis", "Report generation"]
                  },
                  {
                    icon: <Users className="w-8 h-8" />,
                    title: "Community Support",
                    description: "Connect with others on similar journeys in a safe, moderated space designed for mental health support.",
                    features: ["Anonymous sharing", "Support groups", "Peer encouragement", "Expert Q&A", "Success stories"]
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
                    <div className="w-16 h-16 rounded-xl bg-primary-100 flex items-center justify-center mb-4">
                      <div className="text-primary-600">{feature.icon}</div>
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

            {/* Advanced Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">Advanced Features</h2>
                <p className="text-lg text-gray-600 dark:text-gray-300">Professional-grade tools for deeper insights</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {[
                  {
                    icon: <Zap className="w-8 h-8" />,
                    title: "Crisis Intervention",
                    description: "Immediate access to crisis resources and professional support when you need it most, 24/7.",
                    features: ["24/7 availability", "Professional contacts", "Safety planning", "Emergency protocols", "Family notifications"]
                  },
                  {
                    icon: <Target className="w-8 h-8" />,
                    title: "Goal Management",
                    description: "Set, track, and achieve your mental health goals with evidence-based methodologies and expert guidance.",
                    features: ["SMART goals", "Milestone tracking", "Expert guidance", "Adaptive planning", "Success analytics"]
                  },
                  {
                    icon: <PenTool className="w-8 h-8" />,
                    title: "Therapy Integration",
                    description: "Seamlessly connect with your therapist and track homework assignments, progress, and insights.",
                    features: ["Therapist portal", "Assignment tracking", "Session notes", "Progress reports", "Homework reminders"]
                  },
                  {
                    icon: <Phone className="w-8 h-8" />,
                    title: "Telehealth Ready",
                    description: "Built-in telehealth integration for seamless remote therapy sessions and consultations.",
                    features: ["Video calls", "Screen sharing", "Session recording", "Waiting room", "Appointment booking"]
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

            {/* Feature Comparison */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">Feature Comparison</h2>
                <p className="text-lg text-gray-600 dark:text-gray-300">Choose the plan that fits your needs</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b-2 border-gray-200 dark:border-gray-700">
                      <th className="pb-4 text-gray-900 dark:text-gray-100 font-semibold">Feature</th>
                      <th className="pb-4 text-center text-gray-900 dark:text-gray-100 font-semibold">Free</th>
                      <th className="pb-4 text-center text-gray-900 dark:text-gray-100 font-semibold">Premium</th>
                      <th className="pb-4 text-center text-gray-900 dark:text-gray-100 font-semibold">Professional</th>
                    </tr>
                  </thead>
                  <tbody className="space-y-2">
                    {[
                      { feature: "Mood Tracking", free: "✓", premium: "✓", pro: "✓" },
                      { feature: "Basic Journaling", free: "✓", premium: "✓", pro: "✓" },
                      { feature: "AI Coping Strategies", free: "10/month", premium: "Unlimited", pro: "Unlimited + Custom" },
                      { feature: "Progress Analytics", free: "Basic", premium: "Advanced", pro: "Professional" },
                      { feature: "Therapy Integration", free: "—", premium: "Basic", pro: "Full Suite" },
                      { feature: "Crisis Support", free: "24/7", premium: "24/7", pro: "24/7 Priority" },
                      { feature: "Telehealth", free: "—", premium: "—", pro: "✓" },
                      { feature: "Data Export", free: "—", premium: "Monthly", pro: "On-demand" }
                    ].map((row, index) => (
                      <tr key={row.feature} className="border-b border-gray-100 dark:border-gray-700">
                        <td className="py-3 text-gray-900 dark:text-gray-100">{row.feature}</td>
                        <td className="py-3 text-center text-gray-600 dark:text-gray-300">{row.free}</td>
                        <td className="py-3 text-center text-gray-600 dark:text-gray-300">{row.premium}</td>
                        <td className="py-3 text-center text-gray-600 dark:text-gray-300">{row.pro}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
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
              Ready to Experience These Features?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Start your free trial today and explore all the features MindTrack has to offer for your mental wellness journey.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 font-semibold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center">
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
              <button className="border border-white text-white font-semibold py-4 px-8 rounded-lg hover:bg-white hover:text-blue-600 transition-colors">
                Schedule Demo
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
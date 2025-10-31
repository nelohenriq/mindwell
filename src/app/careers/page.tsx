'use client'

import { motion } from 'framer-motion'
import { 
  Heart, 
  MapPin, 
  Clock, 
  DollarSign, 
  Users, 
  Building, 
  Award, 
  ArrowRight,
  CheckCircle,
  Globe,
  Coffee,
  Laptop,
  GraduationCap
} from 'lucide-react'

export default function Careers() {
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
              <a href="/careers" className="text-blue-600 font-medium">Careers</a>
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
            className="text-center mb-16"
          >
            <div className="inline-flex items-center bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Building className="w-4 h-4 mr-2" />
              Join Our Mission
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Build the Future of
              <span className="text-gradient block">Mental Health</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Join our team of passionate professionals dedicated to making mental health support 
              accessible, private, and effective for everyone. Help us revolutionize digital mental healthcare.
            </p>
          </motion.div>

          {/* Why Work With Us */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8 mb-16"
          >
            {[
              {
                icon: <Heart className="w-8 h-8" />,
                title: "Meaningful Impact",
                description: "Your work directly helps thousands of people improve their mental health and wellbeing."
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Amazing Team",
                description: "Work with world-class clinicians, engineers, and researchers who are passionate about mental health."
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: "Global Mission",
                description: "Join a mission-driven company that's changing mental health care across the globe."
              }
            ].map((benefit, index) => (
              <div key={benefit.title} className="text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-teal-600">{benefit.icon}</div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </motion.div>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg p-8 mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Why MindTrack?</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Work-Life Balance</h3>
                <ul className="space-y-3">
                  {[
                    "Flexible working hours and remote-first culture",
                    "Unlimited PTO policy",
                    "4-day work week pilot program",
                    "Mental health days and wellness programs",
                    "Sabbatical opportunities"
                  ].map((item) => (
                    <li key={item} className="flex items-center text-gray-600">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Growth & Development</h3>
                <ul className="space-y-3">
                  {[
                    "Conference attendance budget",
                    "Professional development courses",
                    "Internal mentorship programs",
                    "Research collaboration opportunities",
                    "Career advancement pathways"
                  ].map((item) => (
                    <li key={item} className="flex items-center text-gray-600">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mt-8">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Health & Wellness</h3>
                <ul className="space-y-3">
                  {[
                    "Comprehensive health, dental, and vision insurance",
                    "Mental health and therapy coverage",
                    "Wellness stipend and gym membership",
                    "Healthy meals and snacks",
                    "Meditation and yoga classes"
                  ].map((item) => (
                    <li key={item} className="flex items-center text-gray-600">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Compensation & Equity</h3>
                <ul className="space-y-3">
                  {[
                    "Competitive salary packages",
                    "Equity participation in company growth",
                    "Annual performance bonuses",
                    "401(k) with company matching",
                    "Stock option grants for all roles"
                  ].map((item) => (
                    <li key={item} className="flex items-center text-gray-600">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Open Positions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Open Positions</h2>
            
            <div className="space-y-4">
              {[
                {
                  title: "Senior Full Stack Engineer",
                  department: "Engineering",
                  location: "San Francisco, CA (Remote)",
                  type: "Full-time",
                  experience: "5+ years",
                  description: "Help build and scale our mental health platform with modern technologies."
                },
                {
                  title: "Clinical Research Psychologist",
                  department: "Research",
                  location: "Remote",
                  type: "Full-time",
                  experience: "3+ years",
                  description: "Lead research initiatives and validate our AI-driven therapeutic interventions."
                },
                {
                  title: "UX/UI Designer",
                  department: "Design",
                  location: "San Francisco, CA (Remote)",
                  type: "Full-time",
                  experience: "3+ years",
                  description: "Create intuitive, compassionate user experiences for our mental health tools."
                },
                {
                  title: "Product Manager",
                  department: "Product",
                  location: "San Francisco, CA (Hybrid)",
                  type: "Full-time",
                  experience: "4+ years",
                  description: "Drive product strategy and roadmap for our mental wellness platform."
                },
                {
                  title: "DevOps Engineer",
                  department: "Engineering",
                  location: "Remote",
                  type: "Full-time",
                  experience: "4+ years",
                  description: "Build and maintain our secure, scalable infrastructure for healthcare data."
                },
                {
                  title: "Mental Health Content Specialist",
                  department: "Content",
                  location: "Remote",
                  type: "Part-time",
                  experience: "2+ years",
                  description: "Create evidence-based mental health content and educational resources."
                }
              ].map((job, index) => (
                <motion.div
                  key={job.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <h3 className="text-xl font-semibold text-gray-900 mr-4">{job.title}</h3>
                        <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-sm">
                          {job.department}
                        </span>
                      </div>
                      
                      <p className="text-gray-600 mb-3">{job.description}</p>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {job.location}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {job.type}
                        </div>
                        <div className="flex items-center">
                          <GraduationCap className="w-4 h-4 mr-1" />
                          {job.experience}
                        </div>
                      </div>
                    </div>
                    
                    <button className="mt-4 md:mt-0 bg-teal-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-teal-700 transition-colors flex items-center">
                      Apply Now
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Company Culture */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl text-white p-8 mt-16"
          >
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-6">Our Culture</h3>
              <p className="text-xl mb-8 opacity-90">
                We believe in creating an environment where everyone can do their best work while 
                maintaining balance and wellbeing.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <Coffee className="w-8 h-8 mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Casual & Creative</h4>
                  <p className="text-sm opacity-90">Flexible dress code and creative thinking encouraged</p>
                </div>
                <div className="text-center">
                  <Users className="w-8 h-8 mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Collaborative</h4>
                  <p className="text-sm opacity-90">Cross-functional teams working together towards common goals</p>
                </div>
                <div className="text-center">
                  <Award className="w-8 h-8 mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Recognition</h4>
                  <p className="text-sm opacity-90">Regular celebration of achievements and milestones</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Application Process */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Ready to Apply?</h3>
            <p className="text-lg text-gray-600 mb-8">
              We review applications on a rolling basis and typically respond within one week.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-teal-600 text-white font-semibold py-4 px-8 rounded-lg hover:bg-teal-700 transition-colors flex items-center justify-center">
                View Open Positions
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
              <button className="border border-gray-300 text-gray-700 font-semibold py-4 px-8 rounded-lg hover:bg-gray-50 transition-colors">
                Send General Application
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
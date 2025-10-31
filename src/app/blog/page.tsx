'use client'

import { motion } from 'framer-motion'
import { 
  Heart, 
  Calendar, 
  User, 
  ArrowRight, 
  Clock, 
  MessageCircle, 
  BookOpen, 
  Lightbulb,
  TrendingUp,
  Shield,
  Brain,
  Users
} from 'lucide-react'

export default function Blog() {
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
              <a href="/blog" className="text-blue-600 font-medium">Blog</a>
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
            <div className="inline-flex items-center bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <BookOpen className="w-4 h-4 mr-2" />
              MindTrack Blog
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Mental Health Insights
              <span className="text-gradient block">& Wellness Tips</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Expert insights, research updates, and practical tips for mental wellness. 
              Stay informed about the latest in mental health technology and best practices.
            </p>
          </motion.div>

          {/* Featured Article */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg p-8 mb-12"
          >
            <div className="flex items-center text-sm text-gray-500 mb-4">
              <Calendar className="w-4 h-4 mr-2" />
              <span>October 30, 2024</span>
              <span className="mx-2">•</span>
              <span>8 min read</span>
              <span className="mx-2">•</span>
              <span className="bg-teal-100 text-teal-700 px-2 py-1 rounded-full">Featured</span>
            </div>
            
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              The Future of Digital Mental Health: Privacy-First AI Therapy
            </h2>
            
            <p className="text-lg text-gray-600 mb-6">
              Exploring how artificial intelligence and privacy-preserving technologies are revolutionizing 
              mental health care, making therapy more accessible, personalized, and secure than ever before.
            </p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-blue-600 rounded-full flex items-center justify-center mr-3">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Dr. Sarah Chen</div>
                  <div className="text-sm text-gray-600">Chief Clinical Officer</div>
                </div>
              </div>
              
              <button className="bg-teal-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-teal-700 transition-colors flex items-center">
                Read Article
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </motion.div>

          {/* Recent Articles */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Recent Articles</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "Understanding Digital Privacy in Mental Health Apps",
                  excerpt: "What you need to know about data protection, encryption, and privacy when using mental health technology.",
                  date: "October 28, 2024",
                  readTime: "5 min read",
                  category: "Privacy",
                  author: "Marcus Rodriguez"
                },
                {
                  title: "CBT Techniques for Anxiety: A Digital Approach",
                  excerpt: "How Cognitive Behavioral Therapy principles can be applied through digital platforms for effective anxiety management.",
                  date: "October 25, 2024",
                  readTime: "7 min read",
                  category: "Therapy",
                  author: "Dr. Emily Watson"
                },
                {
                  title: "Building Mental Health Habits That Stick",
                  excerpt: "Evidence-based strategies for creating sustainable mental wellness routines using technology as a supportive tool.",
                  date: "October 22, 2024",
                  readTime: "6 min read",
                  category: "Wellness",
                  author: "Dr. Sarah Chen"
                },
                {
                  title: "The Science Behind Mood Tracking",
                  excerpt: "Understanding how mood tracking can reveal patterns and support mental health recovery and management.",
                  date: "October 20, 2024",
                  readTime: "8 min read",
                  category: "Research",
                  author: "Dr. Emily Watson"
                },
                {
                  title: "Crisis Support in the Digital Age",
                  excerpt: "How technology is improving access to crisis intervention and emergency mental health resources.",
                  date: "October 18, 2024",
                  readTime: "6 min read",
                  category: "Crisis Care",
                  author: "Dr. Sarah Chen"
                },
                {
                  title: "Mindfulness in the Workplace: A Digital Guide",
                  excerpt: "Practical mindfulness techniques that can be integrated into work routines using mental health apps.",
                  date: "October 15, 2024",
                  readTime: "5 min read",
                  category: "Workplace",
                  author: "Marcus Rodriguez"
                }
              ].map((article, index) => (
                <motion.div
                  key={article.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow cursor-pointer"
                >
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>{article.date}</span>
                    <span className="mx-2">•</span>
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{article.readTime}</span>
                    <span className="mx-2">•</span>
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                      {article.category}
                    </span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 hover:text-blue-600 transition-colors">
                    {article.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      By {article.author}
                    </div>
                    <div className="text-blue-600 text-sm font-medium hover:underline">
                      Read more →
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Newsletter Signup */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl text-white p-8 mt-16 text-center"
          >
            <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
            <p className="mb-6 opacity-90">
              Get the latest mental health insights and technology updates delivered to your inbox.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg text-gray-900 placeholder-gray-500"
              />
              <button className="bg-white text-blue-600 font-semibold py-2 px-6 rounded-lg hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
'use client'

import { motion } from 'framer-motion'
import {
  Heart,
  Users,
  Target,
  Award,
  ArrowRight,
  Globe,
  Sparkles,
  Brain,
  Shield,
  Lightbulb,
  CheckCircle,
  Star,
  Quote,
  MapPin,
  Calendar
} from 'lucide-react'

export default function About() {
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
            <div className="inline-flex items-center bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Lightbulb className="w-4 h-4 mr-2" />
              About MindTrack
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-6 leading-tight">
              Revolutionizing Mental Health
              <span className="text-gradient block">Through Technology</span>
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              We're on a mission to make mental health support accessible, private, and effective for everyone,
              everywhere. Founded by mental health professionals and technology experts, we're building the future of digital wellness.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
          >
            {[
              { number: "50,000+", label: "Users Supported", icon: <Users className="w-6 h-6" /> },
              { number: "2.5M+", label: "Mood Entries Tracked", icon: <Brain className="w-6 h-6" /> },
              { number: "99.9%", label: "Uptime Guarantee", icon: <Shield className="w-6 h-6" /> },
              { number: "24/7", label: "Crisis Support", icon: <Award className="w-6 h-6" /> }
            ].map((stat, index) => (
              <div key={stat.label} className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <div className="text-purple-600">{stat.icon}</div>
                </div>
                <div className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-1">{stat.number}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Our Story */}
          <div className="space-y-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">Our Story</h2>
                <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                  <p>
                    MindTrack was born from a simple observation: while technology has transformed almost every aspect of our lives, 
                    mental health support has remained largely unchanged for decades. Traditional therapy is expensive and often inaccessible, 
                    while existing digital solutions lack the privacy, security, and personalization people desperately need.
                  </p>
                  <p>
                    Founded in 2023 by Dr. Sarah Chen, a licensed clinical psychologist, and Marcus Rodriguez, a cybersecurity expert, 
                    we set out to create something different. We believed that mental health technology should prioritize user privacy 
                    above all else, while providing clinically-backed interventions that actually work.
                  </p>
                  <p>
                    Today, MindTrack serves over 50,000 users worldwide, providing a safe, secure, and effective platform for mental wellness. 
                    We're proud to be the first mental health platform built with a zero-knowledge architecture, ensuring your most 
                    personal thoughts and feelings remain exactly that—personal.
                  </p>
                </div>
              </div>

              <div className="relative">
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Heart className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Founded with Purpose</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>Established in 2023</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span>San Francisco, CA</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <Globe className="w-4 h-4 mr-2" />
                      <span>Serving users globally</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Mission & Values */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">Our Mission & Values</h2>
                <p className="text-lg text-gray-600 dark:text-gray-300">What drives us every day</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    icon: <Shield className="w-8 h-8" />,
                    title: "Privacy First",
                    description: "We believe your mental health data is your most personal information. It should never be exploited or compromised.",
                    color: "teal"
                  },
                  {
                    icon: <Heart className="w-8 h-8" />,
                    title: "Compassionate Care",
                    description: "Every feature we build is designed with empathy and understanding for the challenges of mental health.",
                    color: "red"
                  },
                  {
                    icon: <Brain className="w-8 h-8" />,
                    title: "Evidence-Based",
                    description: "Our interventions are grounded in proven psychological research and clinical best practices.",
                    color: "purple"
                  },
                  {
                    icon: <Globe className="w-8 h-8" />,
                    title: "Accessible to All",
                    description: "Mental health support should be available to everyone, regardless of location, income, or background.",
                    color: "blue"
                  },
                  {
                    icon: <Target className="w-8 h-8" />,
                    title: "Personalized Journey",
                    description: "Every person's mental health journey is unique. Our technology adapts to your individual needs.",
                    color: "green"
                  },
                  {
                    icon: <Award className="w-8 h-8" />,
                    title: "Continuous Innovation",
                    description: "We're always improving our platform based on user feedback and advances in mental health research.",
                    color: "yellow"
                  }
                ].map((value, index) => (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="card-mental-health"
                  >
                    <div className={`w-16 h-16 rounded-xl bg-${value.color}-100 flex items-center justify-center mb-4`}>
                      <div className={`text-${value.color}-600`}>{value.icon}</div>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">{value.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300">{value.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Team Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">Our Leadership Team</h2>
                <p className="text-lg text-gray-600 dark:text-gray-300">Meet the minds behind MindTrack</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    name: "Dr. Sarah Chen",
                    role: "Co-Founder & Chief Clinical Officer",
                    bio: "Licensed clinical psychologist with 15+ years specializing in digital mental health interventions. Former researcher at Stanford University's Center for Mental Health Innovation.",
                    expertise: ["Clinical Psychology", "Digital Therapeutics", "Research"]
                  },
                  {
                    name: "Marcus Rodriguez",
                    role: "Co-Founder & Chief Technology Officer", 
                    bio: "Former cybersecurity lead at Apple Health. Expert in HIPAA-compliant systems and privacy-preserving technologies. MS in Computer Science from MIT.",
                    expertise: ["Cybersecurity", "Privacy Tech", "Healthcare IT"]
                  },
                  {
                    name: "Dr. Emily Watson",
                    role: "Chief Medical Officer",
                    bio: "Board-certified psychiatrist and researcher specializing in mood disorders. Published author of 'Digital Mental Health: A Clinical Guide'. Former consultant to WHO.",
                    expertise: ["Psychiatry", "Mood Disorders", "Clinical Research"]
                  }
                ].map((member, index) => (
                  <motion.div
                    key={member.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="card-mental-health text-center"
                  >
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-white text-2xl font-bold">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">{member.name}</h3>
                    <p className="text-teal-600 font-medium mb-3">{member.role}</p>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{member.bio}</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {member.expertise.map((skill) => (
                        <span key={skill} className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Testimonials */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">What Our Team Says</h2>
                <p className="text-lg text-gray-600 dark:text-gray-300">Insights from the people who make it all happen</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {[
                  {
                    quote: "Building MindTrack has been the most meaningful work of my career. Every line of code we write has the potential to help someone feel better about themselves.",
                    author: "Marcus Rodriguez",
                    role: "CTO"
                  },
                  {
                    quote: "I've seen firsthand how technology can break down barriers to mental health care. MindTrack represents the future of accessible, private, and effective therapy.",
                    author: "Dr. Sarah Chen", 
                    role: "Chief Clinical Officer"
                  }
                ].map((testimonial, index) => (
                  <div key={testimonial.author} className="relative">
                    <Quote className="w-8 h-8 text-teal-200 absolute -top-2 -left-2" />
                    <blockquote className="text-gray-700 dark:text-gray-300 italic mb-4 pl-6">
                      "{testimonial.quote}"
                    </blockquote>
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-blue-600 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white text-sm font-bold">
                          {testimonial.author.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 dark:text-gray-100">{testimonial.author}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-300">{testimonial.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Company Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">Our Journey</h2>
                <p className="text-lg text-gray-600 dark:text-gray-300">Key milestones in our mission to transform mental health</p>
              </div>

              <div className="space-y-8">
                {[
                  {
                    year: "2023",
                    title: "Company Founded",
                    description: "Dr. Sarah Chen and Marcus Rodriguez founded MindTrack with a vision to revolutionize digital mental health."
                  },
                  {
                    year: "2023",
                    title: "First Prototype",
                    description: "Launched our first working prototype with basic mood tracking and journaling features."
                  },
                  {
                    year: "2024",
                    title: "Beta Launch",
                    description: "Opened beta access to 1,000 users and received overwhelmingly positive feedback."
                  },
                  {
                    year: "2024",
                    title: "Series A Funding",
                    description: "Raised $15M in Series A funding led by Andreessen Horowitz to scale our platform."
                  },
                  {
                    year: "2024",
                    title: "Public Launch",
                    description: "Launched MindTrack to the public, serving our first 10,000 users in the first month."
                  }
                ].map((milestone, index) => (
                  <div key={milestone.year} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">{milestone.year}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600 dark:text-gray-300">{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Join Us on Our Mission
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Be part of the mental health revolution. Start your journey with MindTrack today 
              and help us build a world where everyone has access to private, effective mental health support.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-purple-600 font-semibold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center">
                Start Your Journey
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
              <button className="border border-white text-white font-semibold py-4 px-8 rounded-lg hover:bg-white hover:text-purple-600 transition-colors">
                Careers at MindTrack
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
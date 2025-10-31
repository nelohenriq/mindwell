'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Check,
  Star,
  Zap,
  Shield,
  Users,
  Heart,
  Crown,
  ArrowRight
} from 'lucide-react'

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly')

  const plans = [
    {
      name: 'Free',
      description: 'Perfect for getting started with mental wellness tracking',
      price: { monthly: 0, yearly: 0 },
      icon: <Heart className="w-8 h-8 text-blue-600" />,
      features: [
        'Mood tracking (up to 50 entries/month)',
        'Basic journaling (up to 20 entries/month)',
        '5 coping strategies access',
        'Community forum access',
        'Mobile app access',
        'Basic progress reports'
      ],
      limitations: [
        'Limited to 50 mood entries per month',
        'Basic AI recommendations only',
        'Community posting limited to 5/month',
        'No advanced analytics'
      ],
      popular: false,
      cta: 'Get Started Free'
    },
    {
      name: 'Premium',
      description: 'Advanced features for serious mental wellness commitment',
      price: { monthly: 19, yearly: 190 },
      icon: <Star className="w-8 h-8 text-purple-600" />,
      features: [
        'Unlimited mood tracking',
        'Unlimited journaling with advanced search',
        'Access to all coping strategies',
        'AI-powered personalized recommendations',
        'Advanced analytics and insights',
        'Priority community features',
        'Export data functionality',
        'Custom coping strategy creation',
        'Therapist connection matching',
        '24/7 priority support'
      ],
      limitations: [],
      popular: true,
      cta: 'Start Premium Trial'
    },
    {
      name: 'Professional',
      description: 'For mental health professionals and organizations',
      price: { monthly: 49, yearly: 490 },
      icon: <Crown className="w-8 h-8 text-gold-600" />,
      features: [
        'Everything in Premium',
        'Multi-user organization accounts',
        'Advanced reporting and analytics',
        'Custom assessment tools',
        'Group therapy session management',
        'HIPAA-compliant enterprise features',
        'API access for integrations',
        'Dedicated account manager',
        'Custom training sessions',
        'White-label options available'
      ],
      limitations: [],
      popular: false,
      cta: 'Contact Sales'
    }
  ]

  const savings = billingCycle === 'yearly' ? 17 : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Choose Your Plan</h1>
            <p className="text-gray-600">
              Select the perfect plan for your mental wellness journey
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center mb-12"
        >
          <div className="bg-white rounded-lg p-1 shadow-sm border border-gray-200">
            <div className="flex items-center">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                  billingCycle === 'monthly'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-colors relative ${
                  billingCycle === 'yearly'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Yearly
                {savings > 0 && (
                  <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                    Save {savings}%
                  </span>
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative bg-white rounded-2xl shadow-lg border-2 overflow-hidden ${
                plan.popular ? 'border-blue-500' : 'border-gray-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-blue-600 text-white text-center py-2 text-sm font-medium">
                  Most Popular
                </div>
              )}

              <div className={`p-8 ${plan.popular ? 'pt-12' : ''}`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {plan.icon}
                    <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                  </div>
                  {plan.price[billingCycle] > 0 && (
                    <div className="text-right">
                      <div className="text-3xl font-bold text-gray-900">
                        ${plan.price[billingCycle]}
                      </div>
                      <div className="text-sm text-gray-500">
                        per {billingCycle === 'monthly' ? 'month' : 'year'}
                      </div>
                    </div>
                  )}
                </div>

                <p className="text-gray-600 mb-6">{plan.description}</p>

                <div className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}

                  {plan.limitations.map((limitation, limitIndex) => (
                    <div key={limitIndex} className="flex items-start space-x-3">
                      <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center mt-0.5 flex-shrink-0">
                        <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                      </div>
                      <span className="text-gray-500 text-sm">{limitation}</span>
                    </div>
                  ))}
                </div>

                <button className={`w-full py-3 px-6 rounded-lg font-medium transition-colors flex items-center justify-center ${
                  plan.popular
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : plan.name === 'Free'
                    ? 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    : 'bg-white text-gray-900 border border-gray-300 hover:bg-gray-50'
                }`}>
                  {plan.cta}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Frequently Asked Questions</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Can I change plans anytime?</h3>
                <p className="text-gray-600">Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any charges.</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Is my data secure?</h3>
                <p className="text-gray-600">Absolutely. We use bank-level encryption, comply with HIPAA standards, and never share your personal health data with third parties.</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">What payment methods do you accept?</h3>
                <p className="text-gray-600">We accept all major credit cards, PayPal, and bank transfers for Professional plans. All payments are processed securely.</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Do you offer refunds?</h3>
                <p className="text-gray-600">We offer a 30-day money-back guarantee for all paid plans. If you're not satisfied, we'll refund your payment in full.</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Can I cancel anytime?</h3>
                <p className="text-gray-600">Yes, you can cancel your subscription at any time. You'll continue to have access until the end of your billing period.</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Do you offer student discounts?</h3>
                <p className="text-gray-600">Yes! Students get 50% off Premium plans with valid student ID. Contact our support team to apply.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Enterprise CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center"
        >
          <Shield className="w-12 h-12 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">Need Enterprise Solutions?</h2>
          <p className="text-xl mb-6 opacity-90">
            Custom plans for organizations, clinics, and large teams with advanced compliance and integration features.
          </p>
          <button className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors">
            Contact Enterprise Sales
          </button>
        </motion.div>
      </div>
    </div>
  )
}
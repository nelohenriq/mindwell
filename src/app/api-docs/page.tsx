'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Code,
  Copy,
  Check,
  ExternalLink,
  Book,
  Zap,
  Shield,
  Key
} from 'lucide-react'

export default function APIDocsPage() {
  const [copiedEndpoint, setCopiedEndpoint] = useState<string | null>(null)

  const copyToClipboard = async (text: string, endpoint: string) => {
    await navigator.clipboard.writeText(text)
    setCopiedEndpoint(endpoint)
    setTimeout(() => setCopiedEndpoint(null), 2000)
  }

  const endpoints = [
    {
      method: 'GET',
      path: '/api/mood',
      description: 'Get user mood entries',
      auth: true,
      parameters: [
        { name: 'limit', type: 'number', required: false, description: 'Maximum number of entries (default: 50)' },
        { name: 'offset', type: 'number', required: false, description: 'Pagination offset (default: 0)' },
        { name: 'startDate', type: 'string', required: false, description: 'Start date filter (ISO 8601)' },
        { name: 'endDate', type: 'string', required: false, description: 'End date filter (ISO 8601)' }
      ]
    },
    {
      method: 'POST',
      path: '/api/mood',
      description: 'Create new mood entry',
      auth: true,
      parameters: [
        { name: 'mood', type: 'number', required: true, description: 'Mood value (1-10)' },
        { name: 'notes', type: 'string', required: false, description: 'Optional mood notes' },
        { name: 'tags', type: 'string[]', required: false, description: 'Mood tags' }
      ]
    },
    {
      method: 'GET',
      path: '/api/journal',
      description: 'Get user journal entries',
      auth: true,
      parameters: [
        { name: 'limit', type: 'number', required: false, description: 'Maximum number of entries' },
        { name: 'search', type: 'string', required: false, description: 'Search query' },
        { name: 'mood', type: 'number', required: false, description: 'Filter by mood' }
      ]
    },
    {
      method: 'POST',
      path: '/api/journal',
      description: 'Create new journal entry',
      auth: true,
      parameters: [
        { name: 'title', type: 'string', required: true, description: 'Journal entry title' },
        { name: 'content', type: 'string', required: true, description: 'Journal content' },
        { name: 'mood', type: 'number', required: false, description: 'Associated mood (1-10)' },
        { name: 'tags', type: 'string[]', required: false, description: 'Entry tags' }
      ]
    },
    {
      method: 'GET',
      path: '/api/strategies',
      description: 'Get coping strategies',
      auth: true,
      parameters: [
        { name: 'category', type: 'string', required: false, description: 'Strategy category filter' },
        { name: 'difficulty', type: 'string', required: false, description: 'Difficulty level filter' },
        { name: 'search', type: 'string', required: false, description: 'Search query' }
      ]
    },
    {
      method: 'GET',
      path: '/api/ai/recommendations',
      description: 'Get AI recommendations',
      auth: true,
      parameters: [
        { name: 'timeframe', type: 'string', required: false, description: 'Analysis timeframe (7d, 30d, 90d)' }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-3 mb-2">
            <Code className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">API Documentation</h1>
          </div>
          <p className="text-gray-600">
            Integrate with MindTrack's REST API to build custom applications and integrations.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <div className="flex items-center space-x-3 mb-4">
                <Zap className="w-6 h-6 text-blue-600" />
                <h2 className="text-xl font-bold text-gray-900">Getting Started</h2>
              </div>
              <div className="space-y-4 text-gray-600">
                <p>Base URL: <code className="bg-gray-100 px-2 py-1 rounded text-sm">https://api.mindtrack.com</code></p>
                <p>All API requests require authentication via Bearer token.</p>
                <p>Responses are returned in JSON format.</p>
                <p>Rate limit: 1000 requests per hour per user.</p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <div className="flex items-center space-x-3 mb-4">
                <Shield className="w-6 h-6 text-green-600" />
                <h2 className="text-xl font-bold text-gray-900">Authentication</h2>
              </div>
              <div className="space-y-4">
                <p className="text-gray-600">Include your API key in the Authorization header:</p>
                <code className="block bg-gray-100 p-3 rounded text-sm text-gray-800">
                  Authorization: Bearer YOUR_API_KEY
                </code>
                <p className="text-sm text-gray-600">
                  Get your API key from the developer dashboard.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* API Endpoints */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">API Endpoints</h2>

          <div className="space-y-6">
            {endpoints.map((endpoint, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <span className={`px-3 py-1 rounded text-sm font-medium ${
                        endpoint.method === 'GET' ? 'bg-green-100 text-green-800' :
                        endpoint.method === 'POST' ? 'bg-blue-100 text-blue-800' :
                        endpoint.method === 'PUT' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {endpoint.method}
                      </span>
                      <code className="text-gray-900 font-mono">{endpoint.path}</code>
                    </div>
                    <button
                      onClick={() => copyToClipboard(`${endpoint.method} ${endpoint.path}`, endpoint.path)}
                      className="p-2 hover:bg-gray-100 rounded transition-colors"
                    >
                      {copiedEndpoint === endpoint.path ? (
                        <Check className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4 text-gray-400" />
                      )}
                    </button>
                  </div>
                  <p className="text-gray-600">{endpoint.description}</p>
                  {endpoint.auth && (
                    <div className="flex items-center mt-2">
                      <Key className="w-4 h-4 text-orange-500 mr-1" />
                      <span className="text-sm text-orange-600">Requires authentication</span>
                    </div>
                  )}
                </div>

                {endpoint.parameters.length > 0 && (
                  <div className="p-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Parameters</h4>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-2 px-3 font-medium text-gray-700">Name</th>
                            <th className="text-left py-2 px-3 font-medium text-gray-700">Type</th>
                            <th className="text-left py-2 px-3 font-medium text-gray-700">Required</th>
                            <th className="text-left py-2 px-3 font-medium text-gray-700">Description</th>
                          </tr>
                        </thead>
                        <tbody>
                          {endpoint.parameters.map((param, paramIndex) => (
                            <tr key={paramIndex} className="border-b border-gray-100">
                              <td className="py-2 px-3 font-mono text-blue-600">{param.name}</td>
                              <td className="py-2 px-3 text-gray-600">{param.type}</td>
                              <td className="py-2 px-3">
                                {param.required ? (
                                  <span className="text-red-600 font-medium">Yes</span>
                                ) : (
                                  <span className="text-gray-500">No</span>
                                )}
                              </td>
                              <td className="py-2 px-3 text-gray-600">{param.description}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* SDKs and Libraries */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">SDKs & Libraries</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Code className="w-6 h-6 text-blue-600" />
                <h3 className="font-semibold text-gray-900">JavaScript SDK</h3>
              </div>
              <p className="text-gray-600 mb-4">Official JavaScript/TypeScript SDK for web applications.</p>
              <a href="#" className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium">
                View on GitHub
                <ExternalLink className="w-4 h-4 ml-1" />
              </a>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Code className="w-6 h-6 text-green-600" />
                <h3 className="font-semibold text-gray-900">Python SDK</h3>
              </div>
              <p className="text-gray-600 mb-4">Python library for data analysis and integration.</p>
              <a href="#" className="inline-flex items-center text-green-600 hover:text-green-800 font-medium">
                View on GitHub
                <ExternalLink className="w-4 h-4 ml-1" />
              </a>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Book className="w-6 h-6 text-purple-600" />
                <h3 className="font-semibold text-gray-900">API Reference</h3>
              </div>
              <p className="text-gray-600 mb-4">Complete API reference with examples and guides.</p>
              <a href="#" className="inline-flex items-center text-purple-600 hover:text-purple-800 font-medium">
                View Documentation
                <ExternalLink className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 bg-blue-50 border border-blue-200 rounded-xl p-8"
        >
          <div className="text-center">
            <Book className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-blue-900 mb-2">Need Help?</h3>
            <p className="text-blue-800 mb-6">
              Can't find what you're looking for? Our developer support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary">
                Contact Developer Support
              </a>
              <a href="/help" className="btn-secondary">
                Browse Help Center
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
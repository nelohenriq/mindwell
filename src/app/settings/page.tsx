'use client'

import { motion } from 'framer-motion'
import { 
  Settings, 
  Brain, 
  Key, 
  Shield, 
  CheckCircle, 
  AlertTriangle,
  Save,
  RefreshCw,
  Eye,
  EyeOff,
  Sparkles,
  Zap,
  Database,
  Lock
} from 'lucide-react'
import { useState } from 'react'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('ai')
  const [showApiKeys, setShowApiKeys] = useState<{[key: string]: boolean}>({})
  const [apiKeys, setApiKeys] = useState<{[key: string]: string}>({})
  const [connectionStatus, setConnectionStatus] = useState<{[key: string]: 'idle' | 'testing' | 'success' | 'error'}>({})
  const [availableModels, setAvailableModels] = useState<{[key: string]: string[]}>({})
  const [selectedModels, setSelectedModels] = useState<{[key: string]: string}>({})
  const [testedProviders, setTestedProviders] = useState<string[]>(['openai'])
  const [selectedProvider, setSelectedProvider] = useState<string>('openai')
  const [isSaving, setIsSaving] = useState(false)
  const [saveStatus, setSaveStatus] = useState<{type: 'success' | 'error' | null, message: string}>({type: null, message: ''})

  const toggleApiKeyVisibility = (provider: string) => {
    setShowApiKeys(prev => ({
      ...prev,
      [provider]: !prev[provider]
    }))
  }

  const updateApiKey = (providerId: string, apiKey: string) => {
    setApiKeys(prev => ({
      ...prev,
      [providerId]: apiKey
    }))
  }

  const testConnection = async (providerId: string) => {
    const apiKey = apiKeys[providerId]
    if (!apiKey) {
      // Don't show alert, just set error status
      setConnectionStatus(prev => ({ ...prev, [providerId]: 'error' }))
      return
    }

    setConnectionStatus(prev => ({ ...prev, [providerId]: 'testing' }))

    try {
      // Simulate API call - replace with actual provider-specific logic
      const response = await fetch('/api/test-connection', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ providerId, apiKey })
      })

      if (response.ok) {
        const data = await response.json()
        setAvailableModels(prev => ({ ...prev, [providerId]: data.models }))
        setTestedProviders(prev => Array.from(new Set([...prev, providerId])))
        setConnectionStatus(prev => ({ ...prev, [providerId]: 'success' }))

        // Auto-select first model if none selected
        if (!selectedModels[providerId]) {
          setSelectedModels(prev => ({ ...prev, [providerId]: data.models[0] }))
        }
      } else {
        const errorData = await response.json().catch(() => ({ error: 'Connection failed' }))
        throw new Error(errorData.error || 'Connection failed')
      }
    } catch (error) {
      console.error('Connection test failed:', error)
      setConnectionStatus(prev => ({ ...prev, [providerId]: 'error' }))
    }
  }

  const toggleProvider = (providerId: string) => {
    setAiProviders(prev => prev.map(provider =>
      provider.id === providerId
        ? { ...provider, enabled: !provider.enabled }
        : provider
    ))
  }

  const saveConfiguration = async () => {
    setIsSaving(true)
    setSaveStatus({type: null, message: ''})

    try {
      // Prepare configuration data
      const configuration = {
        aiProviders: testedProviders.map(providerId => ({
          id: providerId,
          apiKey: apiKeys[providerId] || '',
          selectedModel: selectedModels[providerId] || '',
          enabled: true
        })),
        selectedProvider,
        timestamp: new Date().toISOString()
      }

      // Save to API
      const response = await fetch('/api/save-configuration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(configuration)
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Failed to save configuration' }))
        throw new Error(errorData.error || 'Failed to save configuration')
      }

      const result = await response.json()
      setSaveStatus({type: 'success', message: 'Configuration saved successfully!'})

      // Clear success message after 3 seconds
      setTimeout(() => setSaveStatus({type: null, message: ''}), 3000)

    } catch (error) {
      console.error('Save configuration error:', error)
      setSaveStatus({type: 'error', message: 'Failed to save configuration. Please try again.'})
    } finally {
      setIsSaving(false)
    }
  }

  const [aiProviders, setAiProviders] = useState([
    {
      id: 'openai',
      name: 'OpenAI GPT',
      description: 'Advanced language model for mood analysis and therapeutic conversations',
      icon: <Brain className="w-6 h-6" />,
      color: 'green',
      enabled: true,
      models: ['GPT-4', 'GPT-3.5-turbo'],
      features: ['Mood Analysis', 'Therapy Chat', 'Insight Generation']
    },
    {
      id: 'anthropic',
      name: 'Anthropic Claude',
      description: 'Constitutional AI focused on safe and helpful mental health conversations',
      icon: <Sparkles className="w-6 h-6" />,
      color: 'purple',
      enabled: false,
      models: ['Claude-3', 'Claude-2'],
      features: ['Crisis Detection', 'Safe Conversations', 'Ethics-guided responses']
    },
    {
      id: 'google',
      name: 'Google Gemini',
      description: 'Multimodal AI for comprehensive mental health support and analysis',
      icon: <Zap className="w-6 h-6" />,
      color: 'blue',
      enabled: false,
      models: ['Gemini Pro', 'Gemini Ultra'],
      features: ['Text Analysis', 'Pattern Recognition', 'Predictive insights']
    },
    {
      id: 'groq',
      name: 'Groq',
      description: 'High-performance AI inference for fast mental health analysis',
      icon: <Zap className="w-6 h-6" />,
      color: 'orange',
      enabled: false,
      models: ['Llama 3', 'Mixtral'],
      features: ['Fast Response', 'Real-time Analysis', 'Efficient Processing']
    },
    {
      id: 'grok',
      name: 'Grok (xAI)',
      description: 'Helpful and maximally truthful AI for mental wellness guidance',
      icon: <Sparkles className="w-6 h-6" />,
      color: 'red',
      enabled: false,
      models: ['Grok-1', 'Grok-1.5'],
      features: ['Truthful Responses', 'Mental Health Guidance', 'Honest Analysis']
    },
    {
      id: 'openrouter',
      name: 'OpenRouter',
      description: 'Unified API for multiple AI providers with load balancing',
      icon: <Brain className="w-6 h-6" />,
      color: 'indigo',
      enabled: false,
      models: ['GPT-4', 'Claude-3', 'Gemini Pro', 'Llama 3'],
      features: ['Multi-Provider', 'Load Balancing', 'Cost Optimization']
    },
    {
      id: 'zai',
      name: 'Z.AI',
      description: 'Advanced AI for personalized mental health insights',
      icon: <Sparkles className="w-6 h-6" />,
      color: 'cyan',
      enabled: false,
      models: ['Z.AI Pro', 'Z.AI Ultra'],
      features: ['Personalized Insights', 'Advanced Analytics', 'Custom Models']
    }
  ])

  const tabs = [
    { id: 'ai', label: 'AI Providers', icon: <Brain className="w-4 h-4" /> },
    { id: 'security', label: 'Security', icon: <Shield className="w-4 h-4" /> },
    { id: 'privacy', label: 'Privacy', icon: <Lock className="w-4 h-4" /> },
    { id: 'data', label: 'Data Management', icon: <Database className="w-4 h-4" /> }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <section className="py-12 bg-white/50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Settings className="w-4 h-4 mr-2" />
              Platform Configuration
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Settings & Configuration
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Configure your AI providers, security settings, and privacy preferences for the optimal mental wellness experience.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <nav className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Settings</h2>
              <div className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center px-4 py-3 text-left rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    {tab.icon}
                    <span className="ml-3">{tab.label}</span>
                  </button>
                ))}
              </div>
            </nav>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'ai' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-6">
                     <div>
                       <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">AI Provider Configuration</h2>
                       <p className="text-gray-600 dark:text-gray-400 mt-1">
                         Configure AI providers and API keys for enhanced mental health features
                       </p>
                     </div>
                     <div className="flex items-center gap-4">
                       <div className="flex items-center bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-3 py-2 rounded-lg">
                         <CheckCircle className="w-4 h-4 mr-2" />
                         <span className="text-sm font-medium">{testedProviders.length} Active</span>
                       </div>
                       {testedProviders.length > 1 && (
                         <div className="flex items-center gap-2">
                           <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Active Provider:</label>
                           <select
                             value={selectedProvider}
                             onChange={(e) => setSelectedProvider(e.target.value)}
                             className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                           >
                             {testedProviders.map(providerId => {
                               const provider = aiProviders.find(p => p.id === providerId)
                               return (
                                 <option key={providerId} value={providerId}>
                                   {provider?.name}
                                 </option>
                               )
                             })}
                           </select>
                         </div>
                       )}
                     </div>
                   </div>

                  <div className="space-y-6">
                    {aiProviders.map((provider) => (
                      <div
                        key={provider.id}
                        className={`border-2 rounded-xl p-6 transition-all ${
                          testedProviders.includes(provider.id)
                            ? 'border-green-200 dark:border-green-800 bg-green-50/50 dark:bg-green-900/20'
                            : 'border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-4">
                            <div className={`w-12 h-12 rounded-xl bg-${provider.color}-100 flex items-center justify-center`}>
                              <div className={`text-${provider.color}-600`}>
                                {provider.icon}
                              </div>
                            </div>
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                                {provider.name}
                              </h3>
                              <p className="text-gray-600 dark:text-gray-400 text-sm">
                                {provider.description}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-3">
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                className="sr-only peer"
                                checked={testedProviders.includes(provider.id)}
                                onChange={() => {
                                  if (testedProviders.includes(provider.id)) {
                                    setTestedProviders(prev => prev.filter(id => id !== provider.id))
                                    setConnectionStatus(prev => ({ ...prev, [provider.id]: 'idle' }))
                                  } else {
                                    // Force expand the accordion by temporarily setting as tested
                                    setTestedProviders(prev => Array.from(new Set([...prev, provider.id])))
                                    testConnection(provider.id)
                                  }
                                }}
                              />
                              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                            </label>
                            {!testedProviders.includes(provider.id) && (
                              <span className="text-xs text-gray-500 dark:text-gray-400">Test connection to enable</span>
                            )}
                          </div>
                        </div>

                        {testedProviders.includes(provider.id) && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            transition={{ duration: 0.3 }}
                            className="space-y-4 border-t border-gray-200 dark:border-gray-700 pt-4"
                          >
                            {/* API Key Input */}
                            <div>
                              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                API Key
                              </label>
                              <div className="relative">
                                <input
                                  type={showApiKeys[provider.id] ? 'text' : 'password'}
                                  placeholder="sk-..."
                                  value={apiKeys[provider.id] || ''}
                                  onChange={(e) => updateApiKey(provider.id, e.target.value)}
                                  className="w-full px-4 py-3 pr-12 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                <button
                                  type="button"
                                  onClick={() => toggleApiKeyVisibility(provider.id)}
                                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                                >
                                  {showApiKeys[provider.id] ? (
                                    <EyeOff className="w-5 h-5" />
                                  ) : (
                                    <Eye className="w-5 h-5" />
                                  )}
                                </button>
                              </div>
                            </div>

                            {/* Model Selection */}
                            <div>
                              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Model Selection
                              </label>
                              <select
                                value={selectedModels[provider.id] || ''}
                                onChange={(e) => setSelectedModels(prev => ({ ...prev, [provider.id]: e.target.value }))}
                                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                disabled={!availableModels[provider.id]?.length}
                              >
                                {!availableModels[provider.id]?.length ? (
                                  <option value="">Test connection to load models</option>
                                ) : (
                                  availableModels[provider.id].map((model) => (
                                    <option key={model} value={model}>
                                      {model}
                                    </option>
                                  ))
                                )}
                              </select>
                            </div>

                            {/* Features */}
                            <div>
                              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                Enabled Features
                              </label>
                              <div className="flex flex-wrap gap-2">
                                {provider.features.map((feature) => (
                                  <span
                                    key={feature}
                                    className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm"
                                  >
                                    {feature}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Connection Status */}
                            <div className={`flex items-center justify-between p-4 rounded-lg ${
                              connectionStatus[provider.id] === 'success'
                                ? 'bg-green-100 dark:bg-green-900/30'
                                : connectionStatus[provider.id] === 'error'
                                ? 'bg-red-100 dark:bg-red-900/30'
                                : connectionStatus[provider.id] === 'testing'
                                ? 'bg-yellow-100 dark:bg-yellow-900/30'
                                : 'bg-gray-100 dark:bg-gray-700'
                            }`}>
                              <div className="flex items-center">
                                {connectionStatus[provider.id] === 'success' && (
                                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                                )}
                                {connectionStatus[provider.id] === 'error' && (
                                  <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
                                )}
                                {connectionStatus[provider.id] === 'testing' && (
                                  <RefreshCw className="w-5 h-5 text-yellow-600 mr-2 animate-spin" />
                                )}
                                <span className={`font-medium ${
                                  connectionStatus[provider.id] === 'success'
                                    ? 'text-green-700 dark:text-green-300'
                                    : connectionStatus[provider.id] === 'error'
                                    ? 'text-red-700 dark:text-red-300'
                                    : connectionStatus[provider.id] === 'testing'
                                    ? 'text-yellow-700 dark:text-yellow-300'
                                    : 'text-gray-700 dark:text-gray-300'
                                }`}>
                                  {connectionStatus[provider.id] === 'success'
                                    ? 'Connected & Ready'
                                    : connectionStatus[provider.id] === 'error'
                                    ? 'Connection Failed'
                                    : connectionStatus[provider.id] === 'testing'
                                    ? 'Testing Connection...'
                                    : 'Not Connected'
                                  }
                                </span>
                              </div>
                              <button
                                onClick={() => testConnection(provider.id)}
                                disabled={connectionStatus[provider.id] === 'testing'}
                                className={`font-medium text-sm ${
                                  connectionStatus[provider.id] === 'success'
                                    ? 'text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300'
                                    : connectionStatus[provider.id] === 'error'
                                    ? 'text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300'
                                    : 'text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300'
                                } disabled:opacity-50`}
                              >
                                {connectionStatus[provider.id] === 'success' ? 'Retest' : 'Test Connection'}
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    ))}

                    {/* Save Status */}
                    {saveStatus.type && (
                      <div className={`p-4 rounded-lg mb-4 ${
                        saveStatus.type === 'success'
                          ? 'bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800'
                          : 'bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800'
                      }`}>
                        <div className="flex items-center">
                          {saveStatus.type === 'success' ? (
                            <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                          ) : (
                            <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
                          )}
                          <span className={`font-medium ${
                            saveStatus.type === 'success'
                              ? 'text-green-700 dark:text-green-300'
                              : 'text-red-700 dark:text-red-300'
                          }`}>
                            {saveStatus.message}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Save Button */}
                    <div className="flex justify-end pt-6 border-t border-gray-200 dark:border-gray-700">
                      <button
                        onClick={saveConfiguration}
                        disabled={isSaving}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
                      >
                        {isSaving ? (
                          <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        ) : (
                          <Save className="w-4 h-4 mr-2" />
                        )}
                        {isSaving ? 'Saving...' : 'Save Configuration'}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'security' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Security Settings</h2>
                <div className="space-y-6">
                  <div className="p-4 bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                    <div className="flex items-center">
                      <AlertTriangle className="w-5 h-5 text-yellow-600 mr-2" />
                      <span className="text-yellow-700 dark:text-yellow-300 font-medium">
                        Security settings affect all AI provider configurations
                      </span>
                    </div>
                  </div>

                  {/* Authentication Settings */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Authentication</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">Two-Factor Authentication</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Add an extra layer of security to your account</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">Session Timeout</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Automatically log out after period of inactivity</p>
                        </div>
                        <select className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100">
                          <option value="15">15 minutes</option>
                          <option value="30">30 minutes</option>
                          <option value="60">1 hour</option>
                          <option value="240">4 hours</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Encryption Settings */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Encryption</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">End-to-End Encryption</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Encrypt data between your device and our servers</p>
                        </div>
                        <div className="flex items-center">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                          <span className="text-green-600 dark:text-green-400 font-medium">Enabled</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">Encryption Algorithm</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Current encryption standard used</p>
                        </div>
                        <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                          AES-256
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Security Monitoring */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Security Monitoring</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">Login Notifications</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Get notified of new login attempts</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">Suspicious Activity Alerts</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Receive alerts for unusual account activity</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'privacy' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Privacy Settings</h2>
                <div className="space-y-6">
                  {/* Data Sharing */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Data Sharing</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">Analytics & Usage Data</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Help improve MindTrack by sharing anonymous usage statistics</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">Research Data Sharing</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Contribute anonymized data to mental health research</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Consent Management */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Consent Management</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">AI Processing Consent</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Allow AI to process your mental health data for insights</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        </label>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">Emergency Contact Access</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Allow emergency services to access your crisis plan</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Privacy Controls */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Privacy Controls</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">Data Retention Period</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">How long we keep your data after account deletion</p>
                        </div>
                        <select className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100">
                          <option value="30">30 days</option>
                          <option value="90">90 days</option>
                          <option value="365">1 year</option>
                          <option value="0">Immediate deletion</option>
                        </select>
                      </div>

                      <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-gray-100">Profile Visibility</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Control who can see your profile information</p>
                        </div>
                        <select className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100">
                          <option value="private">Private</option>
                          <option value="friends">Friends only</option>
                          <option value="public">Public</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'data' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
              >
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Data Management</h2>
                <div className="space-y-6">
                  {/* Data Export */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Export Your Data</h3>
                    <div className="space-y-3">
                      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h4 className="font-medium text-gray-900 dark:text-gray-100">Complete Data Export</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Download all your data in JSON format</p>
                          </div>
                          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                            Export Data
                          </button>
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          Last export: Never • File size: ~2.3 MB
                        </div>
                      </div>

                      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h4 className="font-medium text-gray-900 dark:text-gray-100">Journal Entries Only</h4>
                            <p className="text-sm text-gray-600 dark:text-gray-400">Export just your journal entries and mood data</p>
                          </div>
                          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                            Export Journal
                          </button>
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          Last export: 2 days ago • File size: ~1.1 MB
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Data Deletion */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Delete Data</h3>
                    <div className="space-y-3">
                      <div className="p-4 border border-red-200 dark:border-red-800 rounded-lg bg-red-50 dark:bg-red-900/20">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-red-900 dark:text-red-100">Delete All Journal Entries</h4>
                            <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                              This will permanently delete all your journal entries and mood tracking data. This action cannot be undone.
                            </p>
                          </div>
                          <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm ml-4">
                            Delete Journal
                          </button>
                        </div>
                      </div>

                      <div className="p-4 border border-red-200 dark:border-red-800 rounded-lg bg-red-50 dark:bg-red-900/20">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-medium text-red-900 dark:text-red-100">Delete Account & All Data</h4>
                            <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                              This will permanently delete your entire account and all associated data. This action cannot be undone and will log you out immediately.
                            </p>
                          </div>
                          <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm ml-4">
                            Delete Account
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Data Storage Info */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Storage Information</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Journal Entries</h4>
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">247</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Total entries stored</div>
                      </div>

                      <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                        <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Storage Used</h4>
                        <div className="text-2xl font-bold text-green-600 dark:text-green-400">2.3 MB</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Of 100 MB limit</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
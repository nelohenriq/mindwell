'use client'

import { motion } from 'framer-motion'
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  Bell,
  Palette,
  Globe,
  Save,
  Camera,
  Edit3,
  CheckCircle,
  AlertCircle,
  Heart,
  Target,
  Activity
} from 'lucide-react'
import { useState, useEffect } from 'react'

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('personal')
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
  const [preferences, setPreferences] = useState({
    language: 'en',
    theme: 'system',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12h',
    accessibility: {
      reduceMotion: true,
      highContrast: false,
      largeText: true
    }
  })
  const [twoFAStatus, setTwoFAStatus] = useState({ enabled: false, lastUsed: null })
  const [isEnabling2FA, setIsEnabling2FA] = useState(false)

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: <User className="w-4 h-4" /> },
    { id: 'wellness', label: 'Wellness Goals', icon: <Target className="w-4 h-4" /> },
    { id: 'preferences', label: 'Preferences', icon: <Palette className="w-4 h-4" /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" /> },
    { id: 'privacy', label: 'Privacy & Security', icon: <Shield className="w-4 h-4" /> }
  ]

  const wellnessGoals = [
    { name: 'Daily Mood Tracking', progress: 85, target: 'Every day', current: '7 days streak' },
    { name: 'Meditation Practice', progress: 60, target: '10 min/day', current: '6 min avg' },
    { name: 'Sleep Quality', progress: 78, target: '8+ hours', current: '7.2 hours avg' },
    { name: 'Exercise Routine', progress: 45, target: '3x/week', current: '2x/week' }
  ]

  // Load preferences on component mount
  useEffect(() => {
    const loadPreferences = async () => {
      try {
        const response = await fetch('/api/profile/preferences')
        if (response.ok) {
          const data = await response.json()
          setPreferences(data)
        }
      } catch (error) {
        console.error('Failed to load preferences:', error)
      }
    }

    const load2FAStatus = async () => {
      try {
        const response = await fetch('/api/profile/2fa')
        if (response.ok) {
          const data = await response.json()
          setTwoFAStatus(data)
        }
      } catch (error) {
        console.error('Failed to load 2FA status:', error)
      }
    }

    loadPreferences()
    load2FAStatus()
  }, [])

  const handleSavePersonalInfo = async () => {
    setIsSaving(true)
    setSaveMessage('')

    try {
      // Collect form data
      const formData = new FormData(document.querySelector('form') as HTMLFormElement)
      const data = {
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        location: formData.get('location'),
        dateOfBirth: formData.get('dateOfBirth'),
        timeZone: formData.get('timeZone')
      }

      const response = await fetch('/api/profile/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setSaveMessage('Profile saved successfully!')
        setIsEditing(false)
      } else {
        setSaveMessage('Failed to save profile. Please try again.')
      }
    } catch (error) {
      console.error('Save error:', error)
      setSaveMessage('Failed to save profile. Please try again.')
    } finally {
      setIsSaving(false)
    }
  }

  const handleSavePreferences = async () => {
    try {
      const response = await fetch('/api/profile/preferences', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(preferences),
      })

      if (response.ok) {
        setSaveMessage('Preferences saved successfully!')
        setTimeout(() => setSaveMessage(''), 3000)
      } else {
        setSaveMessage('Failed to save preferences. Please try again.')
      }
    } catch (error) {
      console.error('Save preferences error:', error)
      setSaveMessage('Failed to save preferences. Please try again.')
    }
  }

  const handleEnable2FA = async () => {
    setIsEnabling2FA(true)
    try {
      const response = await fetch('/api/profile/2fa', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action: 'enable' }),
      })

      if (response.ok) {
        const data = await response.json()
        setTwoFAStatus({ enabled: true, lastUsed: null })
        setSaveMessage('2FA enabled successfully!')
        // In a real app, you'd show the QR code here
        console.log('2FA setup data:', data)
      } else {
        setSaveMessage('Failed to enable 2FA. Please try again.')
      }
    } catch (error) {
      console.error('Enable 2FA error:', error)
      setSaveMessage('Failed to enable 2FA. Please try again.')
    } finally {
      setIsEnabling2FA(false)
    }
  }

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
            <div className="inline-flex items-center bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <User className="w-4 h-4 mr-2" />
              Personal Profile
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Your Profile
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Manage your personal information, wellness goals, and preferences to get the most out of your mental health journey.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Profile Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sticky top-8">
              <div className="text-center">
                {/* Profile Picture */}
                <div className="relative inline-block mb-4">
                  <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">SJ</span>
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 bg-white dark:bg-gray-700 rounded-full flex items-center justify-center shadow-lg border-2 border-white dark:border-gray-800">
                    <Camera className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                  </button>
                </div>
                
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">Sarah Johnson</h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">Member since March 2024</p>
                
                {/* Quick Stats */}
                <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Wellness Score</span>
                    <span className="font-semibold text-green-600">8.5/10</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Days Active</span>
                    <span className="font-semibold text-blue-600">127</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Streak</span>
                    <span className="font-semibold text-purple-600">12 days</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="grid gap-8">
              {/* Tab Navigation */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-1">
                <div className="flex flex-wrap">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                        activeTab === tab.id
                          ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      {tab.icon}
                      <span className="ml-2">{tab.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Content */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                {activeTab === 'personal' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Personal Information</h2>
                        <p className="text-gray-600 dark:text-gray-400 mt-1">
                          Update your personal details and contact information
                        </p>
                      </div>
                      <button
                        onClick={() => setIsEditing(!isEditing)}
                        className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <Edit3 className="w-4 h-4 mr-2" />
                        {isEditing ? 'Cancel' : 'Edit'}
                      </button>
                    </div>

                    <form className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Full Name
                        </label>
                        <input
                          name="fullName"
                          type="text"
                          defaultValue="Sarah Johnson"
                          disabled={!isEditing}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Email Address
                        </label>
                        <div className="relative">
                          <input
                            name="email"
                            type="email"
                            defaultValue="sarah.johnson@email.com"
                            disabled={!isEditing}
                            className="w-full px-4 py-3 pl-12 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
                          />
                          <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Phone Number
                        </label>
                        <div className="relative">
                          <input
                            name="phone"
                            type="tel"
                            defaultValue="+1 (555) 123-4567"
                            disabled={!isEditing}
                            className="w-full px-4 py-3 pl-12 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
                          />
                          <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Location
                        </label>
                        <div className="relative">
                          <input
                            name="location"
                            type="text"
                            defaultValue="San Francisco, CA"
                            disabled={!isEditing}
                            className="w-full px-4 py-3 pl-12 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
                          />
                          <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Date of Birth
                        </label>
                        <div className="relative">
                          <input
                            name="dateOfBirth"
                            type="date"
                            defaultValue="1990-05-15"
                            disabled={!isEditing}
                            className="w-full px-4 py-3 pl-12 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
                          />
                          <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Time Zone
                        </label>
                        <select
                          name="timeZone"
                          defaultValue="America/Los_Angeles"
                          disabled={!isEditing}
                          className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
                        >
                          <option value="America/Los_Angeles">Pacific Time (PT)</option>
                          <option value="America/Denver">Mountain Time (MT)</option>
                          <option value="America/Chicago">Central Time (CT)</option>
                          <option value="America/New_York">Eastern Time (ET)</option>
                        </select>
                      </div>
                    </form>

                    {saveMessage && (
                      <div className={`mt-4 p-4 rounded-lg ${saveMessage.includes('successfully') ? 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300' : 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300'}`}>
                        <div className="flex items-center">
                          {saveMessage.includes('successfully') ? <CheckCircle className="w-5 h-5 mr-2" /> : <AlertCircle className="w-5 h-5 mr-2" />}
                          {saveMessage}
                        </div>
                      </div>
                    )}

                    {isEditing && (
                      <div className="flex justify-end mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                        <button
                          onClick={handleSavePersonalInfo}
                          disabled={isSaving}
                          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSaving ? (
                            <>
                              <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                              Saving...
                            </>
                          ) : (
                            <>
                              <CheckCircle className="w-4 h-4 mr-2" />
                              Save Changes
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}

                {activeTab === 'wellness' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="mb-6">
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Wellness Goals</h2>
                      <p className="text-gray-600 dark:text-gray-400">
                        Track your progress towards your mental health and wellness objectives
                      </p>
                    </div>

                    <div className="space-y-6">
                      {wellnessGoals.map((goal, index) => (
                        <div key={goal.name} className="p-6 bg-gray-50 dark:bg-gray-700 rounded-xl">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{goal.name}</h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400">Target: {goal.target}</p>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-blue-600">{goal.progress}%</div>
                              <div className="text-sm text-gray-600 dark:text-gray-400">Complete</div>
                            </div>
                          </div>
                          
                          <div className="mb-3">
                            <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3">
                              <div 
                                className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                                style={{ width: `${goal.progress}%` }}
                              ></div>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Current: {goal.current}</span>
                            <span className="text-green-600 dark:text-green-400 font-medium">
                              <Heart className="w-4 h-4 inline mr-1" />
                              On Track
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                      <div className="flex items-center">
                        <Activity className="w-5 h-5 text-blue-600 mr-2" />
                        <span className="text-blue-700 dark:text-blue-300 font-medium">
                          Great progress! You're 15% ahead of your average wellness score.
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'preferences' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="mb-6">
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Preferences</h2>
                      <p className="text-gray-600 dark:text-gray-400">
                        Customize your experience with these settings
                      </p>
                    </div>

                    <div className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Language
                          </label>
                          <select
                            value={preferences.language}
                            onChange={(e) => setPreferences(prev => ({ ...prev, language: e.target.value }))}
                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="en">English</option>
                            <option value="es">Spanish</option>
                            <option value="fr">French</option>
                            <option value="de">German</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Theme
                          </label>
                          <select
                            value={preferences.theme}
                            onChange={(e) => setPreferences(prev => ({ ...prev, theme: e.target.value }))}
                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="system">System</option>
                            <option value="light">Light</option>
                            <option value="dark">Dark</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Date Format
                          </label>
                          <select
                            value={preferences.dateFormat}
                            onChange={(e) => setPreferences(prev => ({ ...prev, dateFormat: e.target.value }))}
                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Time Format
                          </label>
                          <select
                            value={preferences.timeFormat}
                            onChange={(e) => setPreferences(prev => ({ ...prev, timeFormat: e.target.value }))}
                            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="12h">12-hour (AM/PM)</option>
                            <option value="24h">24-hour</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Accessibility</h3>

                        <div className="space-y-3">
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              checked={preferences.accessibility.reduceMotion}
                              onChange={(e) => setPreferences(prev => ({
                                ...prev,
                                accessibility: { ...prev.accessibility, reduceMotion: e.target.checked }
                              }))}
                              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="ml-3 text-gray-700 dark:text-gray-300">Reduce motion animations</span>
                          </label>

                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              checked={preferences.accessibility.highContrast}
                              onChange={(e) => setPreferences(prev => ({
                                ...prev,
                                accessibility: { ...prev.accessibility, highContrast: e.target.checked }
                              }))}
                              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="ml-3 text-gray-700 dark:text-gray-300">High contrast mode</span>
                          </label>

                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              checked={preferences.accessibility.largeText}
                              onChange={(e) => setPreferences(prev => ({
                                ...prev,
                                accessibility: { ...prev.accessibility, largeText: e.target.checked }
                              }))}
                              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="ml-3 text-gray-700 dark:text-gray-300">Large text size</span>
                          </label>
                        </div>
                      </div>

                      <div className="flex justify-end pt-6 border-t border-gray-200 dark:border-gray-700">
                        <button
                          onClick={handleSavePreferences}
                          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                        >
                          <Save className="w-4 h-4 mr-2" />
                          Save Preferences
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'notifications' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="mb-6">
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Notification Settings</h2>
                      <p className="text-gray-600 dark:text-gray-400">
                        Manage how you receive updates and reminders
                      </p>
                    </div>

                    <div className="space-y-6">
                      {[
                        { title: 'Daily Reminders', description: 'Mood check-in and wellness reminders', enabled: true },
                        { title: 'Crisis Alerts', description: 'Immediate notifications for crisis support', enabled: true },
                        { title: 'Weekly Reports', description: 'Progress summaries and insights', enabled: false },
                        { title: 'Community Updates', description: 'New features and community highlights', enabled: true },
                        { title: 'Email Notifications', description: 'Important updates via email', enabled: false }
                      ].map((notification) => (
                        <div key={notification.title} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-gray-100">{notification.title}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{notification.description}</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              className="sr-only peer"
                              defaultChecked={notification.enabled}
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'privacy' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="mb-6">
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">Privacy & Security</h2>
                      <p className="text-gray-600 dark:text-gray-400">
                        Manage your data privacy and security settings
                      </p>
                    </div>

                    <div className="space-y-6">
                      <div className="p-4 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-lg">
                        <div className="flex items-center">
                          <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                          <span className="text-green-700 dark:text-green-300 font-medium">
                            Your data is encrypted and secure
                          </span>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Data Sharing</h3>
                          
                          <div className="space-y-3">
                            <label className="flex items-center">
                              <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                              <span className="ml-3 text-gray-700 dark:text-gray-300">Anonymous analytics</span>
                            </label>
                            
                            <label className="flex items-center">
                              <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                              <span className="ml-3 text-gray-700 dark:text-gray-300">Research participation</span>
                            </label>
                            
                            <label className="flex items-center">
                              <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" defaultChecked />
                              <span className="ml-3 text-gray-700 dark:text-gray-300">Anonymous community insights</span>
                            </label>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Two-Factor Authentication</h3>

                          <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                            <div className="flex items-center justify-between">
                              <span className="text-gray-700 dark:text-gray-300">
                                Status: {twoFAStatus.enabled ? 'Enabled' : 'Disabled'}
                                {twoFAStatus.lastUsed && (
                                  <span className="block text-xs text-gray-500 mt-1">
                                    Last used: {new Date(twoFAStatus.lastUsed).toLocaleDateString()}
                                  </span>
                                )}
                              </span>
                              <button
                                onClick={handleEnable2FA}
                                disabled={isEnabling2FA || twoFAStatus.enabled}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                              >
                                {isEnabling2FA ? (
                                  <>
                                    <div className="w-3 h-3 mr-2 border border-white border-t-transparent rounded-full animate-spin"></div>
                                    Enabling...
                                  </>
                                ) : twoFAStatus.enabled ? (
                                  'Enabled'
                                ) : (
                                  'Enable 2FA'
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Account Actions</h3>
                        <div className="space-y-3">
                          <button className="w-full text-left px-4 py-3 bg-yellow-50 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 rounded-lg hover:bg-yellow-100 dark:hover:bg-yellow-900/50 transition-colors">
                            Download My Data
                          </button>
                          <button className="w-full text-left px-4 py-3 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors">
                            Delete My Account
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
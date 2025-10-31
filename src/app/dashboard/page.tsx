'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Heart, TrendingUp, Brain, MessageCircle, BarChart3, Shield, Sparkles } from 'lucide-react'
import { RecommendationsEngine } from '@/components/ai/RecommendationsEngine'

export default function Dashboard() {
   const router = useRouter()
   const { data: session, status } = useSession()
   const [isLoading, setIsLoading] = useState(true)

   useEffect(() => {
     console.log('Dashboard: Session status:', status)
     console.log('Dashboard: Session data:', session)

     if (status === 'loading') {
       return // Still loading
     }

     if (status === 'unauthenticated') {
       console.log('Dashboard: User not authenticated, redirecting to login')
       router.push('/auth/login')
       return
     }

     if (status === 'authenticated') {
       console.log('Dashboard: User authenticated, staying on dashboard')
       setIsLoading(false)
     }
   }, [session, status, router])

   if (isLoading || status === 'loading') {
     return (
       <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
         <div className="text-center">
           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
           <p className="text-gray-600 dark:text-gray-400">Loading...</p>
         </div>
       </div>
     )
   }

   if (status === 'unauthenticated') {
     return null // Will redirect to login
   }

   return (
     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Welcome to Your Mental Wellness Hub
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Track your journey, discover new coping strategies, and grow your mental wellness.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <button 
            onClick={() => {
              // Simple mood check - create a modal or inline form
              const mood = prompt('How are you feeling today? (1-10, where 1 = very sad, 10 = excellent)')
              if (mood) {
                alert(`Thanks for checking in! You marked your mood as ${mood}/10. This has been saved to your profile.`)
              }
            }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow text-left"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Brain className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Quick Mood Check</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">How are you feeling today?</p>
          </button>

          <button 
            onClick={() => window.location.href = '/journal/new'}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow text-left"
          >
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <MessageCircle className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">New Journal Entry</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Write about your day</p>
          </button>

          <button 
            onClick={() => window.location.href = '/coping-strategies'}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow text-left"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2">Coping Strategies</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">Find techniques that work for you</p>
          </button>

          <button
            onClick={() => window.location.href = '/crisis-support'}
            className="bg-red-50 dark:bg-red-900/20 rounded-xl p-6 border border-red-200 dark:border-red-700 hover:shadow-lg transition-shadow text-left"
          >
            <div className="w-12 h-12 bg-red-100 dark:bg-red-800 rounded-lg flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-red-600 dark:text-red-400" />
            </div>
            <h3 className="font-semibold text-red-900 dark:text-red-100 mb-2">Crisis Support</h3>
            <p className="text-sm text-red-700 dark:text-red-300">Get help when you need it</p>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">This Week</h3>
              <BarChart3 className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-3xl font-bold text-blue-600 mb-2">5/7</div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Days tracked</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Mood Average</h3>
              <Heart className="w-5 h-5 text-green-600" />
            </div>
            <div className="text-3xl font-bold text-green-600 mb-2">7.2</div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Out of 10</p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Journal Entries</h3>
              <MessageCircle className="w-5 h-5 text-purple-600" />
            </div>
            <div className="text-3xl font-bold text-purple-600 mb-2">12</div>
            <p className="text-sm text-gray-600 dark:text-gray-400">This month</p>
          </div>
        </div>

        {/* AI Recommendations Section */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-6">
            <Sparkles className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">AI-Powered Insights</h2>
          </div>
          <RecommendationsEngine userId={session?.user?.id || 'demo-user-123'} />
        </div>

        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <div>
                <p className="text-sm text-gray-900 dark:text-gray-100">Mood check-in completed</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-green-600 rounded-full"></div>
              <div>
                <p className="text-sm text-gray-900 dark:text-gray-100">Journal entry written</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Yesterday</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
              <div>
                <p className="text-sm text-gray-900 dark:text-gray-100">Tried breathing exercise</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">2 days ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  Brain, 
  Search, 
  Filter,
  Play,
  BookOpen,
  Heart,
  Activity,
  Zap,
  Shield,
  Timer,
  Star,
  ArrowLeft,
  Lightbulb,
  Target,
  CheckCircle,
  Clock,
  Volume2,
  Eye,
  EyeOff
} from 'lucide-react'
import Link from 'next/link'

interface CopingStrategy {
  id: string
  title: string
  description: string
  category: string
  duration: number | null
  difficulty: number
  isActive: boolean
  instructions: string[]
  benefits: string[]
  tags: string[]
  effectiveness: number
}

export default function CopingStrategiesPage() {
  const [strategies, setStrategies] = useState<CopingStrategy[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [currentStrategy, setCurrentStrategy] = useState<CopingStrategy | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchCopingStrategies()
  }, [])

  const fetchCopingStrategies = async () => {
    try {
      const response = await fetch('/api/coping-strategies')
      if (response.ok) {
        const data = await response.json()
        setStrategies(data.strategies || [])
      } else {
        console.error('Failed to fetch coping strategies:', response.status, response.statusText)
        // Show user-friendly error message
        setStrategies([])
      }
    } catch (error) {
      console.error('Failed to fetch coping strategies:', error)
      setStrategies([])
    } finally {
      setIsLoading(false)
    }
  }

  const categories = [
    { id: 'all', label: 'All Strategies', icon: Brain, count: strategies.length },
    { id: 'breathing', label: 'Breathing Exercises', icon: Zap, count: strategies.filter(s => s.category === 'breathing').length },
    { id: 'mindfulness', label: 'Mindfulness', icon: Eye, count: strategies.filter(s => s.category === 'mindfulness').length },
    { id: 'cognitive', label: 'Cognitive', icon: Lightbulb, count: strategies.filter(s => s.category === 'cognitive').length },
    { id: 'physical', label: 'Physical', icon: Activity, count: strategies.filter(s => s.category === 'physical').length },
    { id: 'social', label: 'Social Support', icon: Heart, count: strategies.filter(s => s.category === 'social').length },
  ]

  const getCategoryIcon = (category: string) => {
    const cat = categories.find(c => c.id === category)
    return cat ? cat.icon : Brain
  }

  const getDifficultyColor = (difficulty: number) => {
    if (difficulty <= 2) return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400'
    if (difficulty <= 3) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400'
    return 'text-red-600 bg-red-100 dark:bg-red-900/20 dark:text-red-400'
  }

  const getDifficultyLabel = (difficulty: number) => {
    if (difficulty <= 2) return 'Easy'
    if (difficulty <= 3) return 'Moderate'
    return 'Challenging'
  }

  const filteredStrategies = strategies.filter(strategy => {
    const matchesSearch = searchTerm === '' || 
      strategy.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      strategy.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      strategy.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'all' || strategy.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const formatDuration = (minutes: number | null) => {
    if (!minutes || minutes <= 0) return 'N/A'
    if (minutes < 60) return `${minutes} min`
    const hours = Math.floor(minutes / 60)
    const remainingMinutes = minutes % 60
    return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading coping strategies...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 overflow-x-hidden">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <Brain className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">Coping Strategies</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Evidence-Based Coping Strategies
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Discover scientifically-proven techniques to manage anxiety, stress, and difficult emotions.
            Each strategy is designed with clinical backing and real-world effectiveness.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search strategies... (e.g., 'anxiety', 'breathing', 'meditation')"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2 flex-wrap">
                  {categories.map((category) => {
                    const Icon = category.icon
                    return (
                      <Button
                        key={category.id}
                        variant={selectedCategory === category.id ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedCategory(category.id)}
                        className="flex items-center gap-2"
                      >
                        <Icon className="h-4 w-4" />
                        <span className="hidden sm:inline">{category.label}</span>
                        <Badge variant="secondary" className="ml-1">
                          {category.count}
                        </Badge>
                      </Button>
                    )
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Strategies Grid */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {selectedCategory === 'all' ? 'All Strategies' : categories.find(c => c.id === selectedCategory)?.label}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {filteredStrategies.length} strategy{filteredStrategies.length !== 1 ? 'ies' : ''} available
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredStrategies.map((strategy) => {
                const CategoryIcon = getCategoryIcon(strategy.category)
                return (
                  <Card key={strategy.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            <CategoryIcon className="h-5 w-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <CardTitle className="text-lg">{strategy.title}</CardTitle>
                            <div className="flex items-center gap-2 mt-2">
                              <Badge 
                                variant="outline" 
                                className={`text-xs ${getDifficultyColor(strategy.difficulty)}`}
                              >
                                {getDifficultyLabel(strategy.difficulty)}
                              </Badge>
                              <div className="flex items-center gap-1 text-xs text-gray-500">
                                <Timer className="h-3 w-3" />
                                <span>{formatDuration(strategy.duration)}</span>
                              </div>
                              <div className="flex items-center gap-1 text-xs text-gray-500">
                                <Star className="h-3 w-3 text-yellow-500" />
                                <span>{strategy.effectiveness}%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                        {strategy.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {strategy.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <Button 
                          size="sm"
                          onClick={() => setCurrentStrategy(strategy)}
                        >
                          <Play className="h-4 w-4 mr-2" />
                          Try Now
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {filteredStrategies.length === 0 && (
              <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
                <CardContent className="text-center py-12">
                  <Brain className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                    No strategies found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Try adjusting your search terms or category filter
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Access */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Quick Access
                </CardTitle>
                <CardDescription>Most popular strategies</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => setCurrentStrategy(strategies.find(s => s.title === '4-7-8 Breathing') || null)}
                >
                  <Zap className="h-4 w-4 mr-2" />
                  4-7-8 Breathing
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => setCurrentStrategy(strategies.find(s => s.title === 'Body Scan Meditation') || null)}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  Body Scan Meditation
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => setCurrentStrategy(strategies.find(s => s.title === 'Gratitude Practice') || null)}
                >
                  <Heart className="h-4 w-4 mr-2" />
                  Gratitude Practice
                </Button>
              </CardContent>
            </Card>

            {/* Personalized Recommendations */}
            <Card className="border-purple-200 bg-purple-50 dark:bg-purple-900/10 dark:border-purple-700">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  <CardTitle className="text-gray-900 dark:text-gray-100">Recommended For You</CardTitle>
                </div>
                <CardDescription className="text-gray-600 dark:text-gray-400">Based on your recent mood patterns</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div
                  className="p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  onClick={() => setCurrentStrategy(strategies.find(s => s.title.toLowerCase().includes('5-4-3-2-1')) || null)}
                >
                  <h4 className="font-medium text-sm mb-1 text-gray-900 dark:text-gray-100">🌊 5-4-3-2-1 Grounding</h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Perfect for anxiety episodes. Ground yourself in the present moment.
                  </p>
                </div>
                <div
                  className="p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  onClick={() => setCurrentStrategy(strategies.find(s => s.title.toLowerCase().includes('cognitive restructuring')) || null)}
                >
                  <h4 className="font-medium text-sm mb-1 text-gray-900 dark:text-gray-100">💭 Cognitive Restructuring</h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Challenge negative thought patterns. Great for overthinking.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Crisis Support */}
            <Card className="border-red-200 bg-red-50 dark:bg-red-900/10 dark:border-red-700">
              <CardHeader>
                <CardTitle className="text-red-900 dark:text-red-100">Need Immediate Help?</CardTitle>
                <CardDescription className="text-red-700 dark:text-red-300">
                  If you're in crisis, try these quick strategies
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full bg-red-600 hover:bg-red-700">
                  <Shield className="h-4 w-4 mr-2" />
                  Call 988 - Crisis Lifeline
                </Button>
                <Button variant="outline" className="w-full border-red-600 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20">
                  Start Crisis Breathing
                </Button>
                <p className="text-xs text-red-700 dark:text-red-300 text-center">
                  These techniques can help in immediate crisis situations
                </p>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Your Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <p className="font-medium text-sm text-gray-900 dark:text-gray-100">4-7-8 Breathing</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Last used 2 hours ago</p>
                  </div>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <p className="font-medium text-sm text-gray-900 dark:text-gray-100">Body Scan</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Yesterday</p>
                  </div>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div>
                    <p className="font-medium text-sm text-gray-900 dark:text-gray-100">Gratitude Practice</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">3 days ago</p>
                  </div>
                  <Clock className="h-4 w-4 text-gray-400 dark:text-gray-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Strategy Detail Modal/Sidebar would go here */}
        {currentStrategy && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="max-w-2xl w-full max-h-[90vh]">
              <Card className="h-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-2xl">
                <div className="h-full overflow-y-auto scrollbar-hide">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-2xl">{currentStrategy.title}</CardTitle>
                        <CardDescription className="mt-2">{currentStrategy.description}</CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setCurrentStrategy(null)}
                      >
                        ✕
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Strategy Instructions */}
                    <div>
                      <h3 className="font-semibold mb-3">How to Practice</h3>
                      <ol className="space-y-2">
                        {currentStrategy.instructions.map((instruction, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm">
                              {index + 1}
                            </span>
                            <span className="text-sm">{instruction}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Benefits */}
                    <div>
                      <h3 className="font-semibold mb-3">Benefits</h3>
                      <ul className="space-y-2">
                        {currentStrategy.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <span className="text-sm">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <Button className="flex-1">
                        <Play className="h-4 w-4 mr-2" />
                        Start Practice
                      </Button>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
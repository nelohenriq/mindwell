'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PrivacyIndicator } from '@/components/privacy/PrivacyIndicator'
import { 
  Search, 
  Filter, 
  Clock, 
  Target, 
  Star, 
  Heart, 
  Brain, 
  Zap, 
  Shield,
  Play,
  CheckCircle,
  BookOpen,
  Lightbulb
} from 'lucide-react'
import { cn, formatDuration } from '@/lib/utils'

export interface CopingStrategy {
  id: string
  title: string
  description: string
  instructions: string
  category: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  duration: number
  targetMoods: string[]
  culturalTags: string[]
  userUsage?: {
    timesUsed: number
    effectiveness?: number
    personalRating?: number
    isFavorite?: boolean
    lastUsedAt?: Date
  }
}

interface StrategiesInterfaceProps {
  className?: string
  onStrategySelect?: (strategy: CopingStrategy) => void
}

export function StrategiesInterface({ className, onStrategySelect }: StrategiesInterfaceProps) {
  const [strategies, setStrategies] = useState<CopingStrategy[]>([])
  const [favoriteStrategies, setFavoriteStrategies] = useState<CopingStrategy[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all')
  const [selectedTargetMood, setSelectedTargetMood] = useState<string>('all')

  const [activeStrategy, setActiveStrategy] = useState<CopingStrategy | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState(0)

  // Fetch strategies
  useEffect(() => {
    fetchStrategies()
    fetchFavoriteStrategies()
  }, [searchTerm, selectedCategory, selectedDifficulty, selectedTargetMood])

  const fetchStrategies = async () => {
    setIsLoading(true)
    try {
      const params = new URLSearchParams()
      if (searchTerm) params.set('search', searchTerm)
      if (selectedCategory !== 'all') params.set('category', selectedCategory)
      if (selectedDifficulty !== 'all') params.set('difficulty', selectedDifficulty)
      if (selectedTargetMood !== 'all') params.set('targetMoods', selectedTargetMood)

      const response = await fetch(`/api/strategies?${params}`)
      if (response.ok) {
        const data = await response.json()
        setStrategies(data.strategies || [])
      }
    } catch (error) {
      console.error('Failed to fetch coping strategies:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchFavoriteStrategies = async () => {
    try {
      const response = await fetch('/api/strategies/favorites')
      if (response.ok) {
        const data = await response.json()
        setFavoriteStrategies(data.favoriteStrategies || [])
      }
    } catch (error) {
      console.error('Failed to fetch favorite strategies:', error)
    }
  }

  const handleUseStrategy = async (strategyId: string) => {
    try {
      await fetch('/api/strategies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ strategyId, action: 'use' })
      })
      
      // Update local state
      setStrategies(strategies.map(s =>
        s.id === strategyId
          ? { ...s, userUsage: { ...s.userUsage, timesUsed: (s.userUsage?.timesUsed || 0) + 1, lastUsedAt: new Date(), isFavorite: s.userUsage?.isFavorite } }
          : s
      ))
      
      setActiveStrategy(strategies.find(s => s.id === strategyId) || null)
    } catch (error) {
      console.error('Failed to use strategy:', error)
    }
  }

  const handleToggleFavorite = async (strategyId: string, currentFavorite: boolean) => {
    try {
      const action = currentFavorite ? 'unfavorite' : 'favorite'
      await fetch('/api/strategies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ strategyId, action })
      })
      
      // Update local state
      setStrategies(strategies.map(s =>
        s.id === strategyId
          ? { ...s, userUsage: { ...s.userUsage, isFavorite: !currentFavorite, timesUsed: s.userUsage?.timesUsed || 0 } }
          : s
      ))
      
      fetchFavoriteStrategies()
    } catch (error) {
      console.error('Failed to toggle favorite:', error)
    }
  }

  const handleRateStrategy = async (strategyId: string, rating: number) => {
    try {
      await fetch('/api/strategies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ strategyId, action: 'rate', personalRating: rating })
      })
      
      // Update local state
      setStrategies(strategies.map(s =>
        s.id === strategyId
          ? { ...s, userUsage: { ...s.userUsage, personalRating: rating, timesUsed: s.userUsage?.timesUsed || 0, isFavorite: s.userUsage?.isFavorite } }
          : s
      ))
    } catch (error) {
      console.error('Failed to rate strategy:', error)
    }
  }

  // Timer for breathing exercises
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            setIsPlaying(false)
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, timeRemaining])

  const startStrategy = (strategy: CopingStrategy) => {
    setActiveStrategy(strategy)
    if (strategy.duration > 0) {
      setTimeRemaining(strategy.duration * 60) // Convert minutes to seconds
      setIsPlaying(true)
    }
    onStrategySelect?.(strategy)
  }

  const stopStrategy = () => {
    setIsPlaying(false)
    setTimeRemaining(0)
    setActiveStrategy(null)
  }

  // Get categories from strategies
  const categories = Array.from(new Set(strategies.map(s => s.category))).sort()
  
  // Get target moods from strategies
  const targetMoods = Array.from(new Set(strategies.flatMap(s => s.targetMoods))).sort()

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'breathing': return <Zap className="h-4 w-4" />
      case 'mindfulness': return <Brain className="h-4 w-4" />
      case 'physical': return <Heart className="h-4 w-4" />
      case 'cognitive': return <Lightbulb className="h-4 w-4" />
      case 'grounding': return <Shield className="h-4 w-4" />
      default: return <BookOpen className="h-4 w-4" />
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800 border-green-200'
      case 'intermediate': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'advanced': return 'bg-red-100 text-red-800 border-red-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Target className="h-6 w-6" />
            Coping Strategies
          </h2>
          <p className="text-sm text-muted-foreground">
            Evidence-based techniques to help you manage stress and anxiety
          </p>
        </div>
        <PrivacyIndicator type="local" />
      </div>

      {/* Search and Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search strategies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Category Filter */}
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(category => (
                <SelectItem key={category} value={category}>
                  {getCategoryIcon(category)} {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Difficulty Filter */}
          <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
            <SelectTrigger>
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="beginner">Beginner</SelectItem>
              <SelectItem value="intermediate">Intermediate</SelectItem>
              <SelectItem value="advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>

          {/* Target Mood Filter */}
          <Select value={selectedTargetMood} onValueChange={setSelectedTargetMood}>
            <SelectTrigger>
              <SelectValue placeholder="Target Mood" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Moods</SelectItem>
              {targetMoods.map(mood => (
                <SelectItem key={mood} value={mood}>
                  For: {mood}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Strategy Content */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all">All Strategies ({strategies.length})</TabsTrigger>
          <TabsTrigger value="favorites">
            Favorites ({favoriteStrategies.length})
          </TabsTrigger>
          <TabsTrigger value="recent">
            Recently Used
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {isLoading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : strategies.length === 0 ? (
            <Card className="p-8 text-center">
              <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No strategies found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search criteria or check back later for new strategies
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {strategies.map((strategy) => (
                <Card key={strategy.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1 flex-1">
                        <CardTitle className="text-lg flex items-center gap-2">
                          {getCategoryIcon(strategy.category)}
                          {strategy.title}
                          {strategy.userUsage?.isFavorite && (
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          )}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {formatDuration(strategy.duration)}
                          </span>
                          <Badge className={getDifficultyColor(strategy.difficulty)}>
                            {strategy.difficulty}
                          </Badge>
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleToggleFavorite(strategy.id, strategy.userUsage?.isFavorite || false)}
                        >
                          <Star className={cn("h-4 w-4", strategy.userUsage?.isFavorite && "fill-yellow-400 text-yellow-400")} />
                        </Button>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" onClick={() => setActiveStrategy(strategy)}>
                              View Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2">
                                {getCategoryIcon(strategy.category)}
                                {strategy.title}
                              </DialogTitle>
                              <DialogDescription>
                                {strategy.description}
                              </DialogDescription>
                            </DialogHeader>

                            <div className="space-y-6">
                              {/* Strategy Details */}
                              <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                  <Label className="text-sm font-medium">Category</Label>
                                  <p className="text-sm text-muted-foreground capitalize">
                                    {strategy.category}
                                  </p>
                                </div>
                                <div className="space-y-1">
                                  <Label className="text-sm font-medium">Difficulty</Label>
                                  <Badge className={getDifficultyColor(strategy.difficulty)}>
                                    {strategy.difficulty}
                                  </Badge>
                                </div>
                                <div className="space-y-1">
                                  <Label className="text-sm font-medium">Duration</Label>
                                  <p className="text-sm text-muted-foreground">
                                    {formatDuration(strategy.duration)}
                                  </p>
                                </div>
                                <div className="space-y-1">
                                  <Label className="text-sm font-medium">Target Moods</Label>
                                  <div className="flex flex-wrap gap-1">
                                    {strategy.targetMoods.map(mood => (
                                      <Badge key={mood} variant="outline" className="text-xs">
                                        {mood}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              </div>

                              {/* Instructions */}
                              <div className="space-y-2">
                                <Label className="text-sm font-medium">Instructions</Label>
                                <div className="p-4 bg-muted/30 rounded-lg">
                                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                                    {strategy.instructions}
                                  </p>
                                </div>
                              </div>

                              {/* Usage Stats */}
                              {strategy.userUsage && (
                                <div className="space-y-2">
                                  <Label className="text-sm font-medium">Your Progress</Label>
                                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <span>Used {strategy.userUsage.timesUsed} times</span>
                                    {strategy.userUsage.personalRating && (
                                      <span>Rating: {strategy.userUsage.personalRating}/5</span>
                                    )}
                                    {strategy.userUsage.lastUsedAt && (
                                      <span>
                                        Last used: {new Date(strategy.userUsage.lastUsedAt).toLocaleDateString()}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              )}

                              {/* Rating */}
                              {activeStrategy?.id === strategy.id && (
                                <div className="space-y-2">
                                  <Label className="text-sm font-medium">Rate this strategy</Label>
                                  <div className="flex gap-2">
                                    {[1, 2, 3, 4, 5].map((rating) => (
                                      <Button
                                        key={rating}
                                        variant={strategy.userUsage?.personalRating === rating ? 'default' : 'outline'}
                                        size="sm"
                                        onClick={() => handleRateStrategy(strategy.id, rating)}
                                      >
                                        {rating}
                                      </Button>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Action Buttons */}
                              <div className="flex justify-between items-center pt-4">
                                <Button
                                  onClick={() => handleUseStrategy(strategy.id)}
                                  className="gap-2"
                                >
                                  <Play className="h-4 w-4" />
                                  Start Strategy
                                </Button>
                                {strategy.userUsage?.isFavorite && (
                                  <Button
                                    variant="outline"
                                    onClick={() => handleToggleFavorite(strategy.id, true)}
                                  >
                                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-2" />
                                    In Favorites
                                  </Button>
                                )}
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <p className="text-sm text-muted-foreground mb-3">
                      {strategy.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {strategy.targetMoods.slice(0, 2).map(mood => (
                          <Badge key={mood} variant="secondary" className="text-xs">
                            {mood}
                          </Badge>
                        ))}
                        {strategy.targetMoods.length > 2 && (
                          <Badge variant="secondary" className="text-xs">
                            +{strategy.targetMoods.length - 2}
                          </Badge>
                        )}
                      </div>
                      
                      {strategy.userUsage && strategy.userUsage.timesUsed > 0 && (
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <CheckCircle className="h-3 w-3" />
                          {strategy.userUsage.timesUsed} uses
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="favorites" className="space-y-4">
          {favoriteStrategies.length === 0 ? (
            <Card className="p-8 text-center">
              <Star className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No favorite strategies yet</h3>
              <p className="text-muted-foreground">
                Star strategies you find helpful to find them easily here
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {favoriteStrategies.map((strategy) => (
                <Card key={strategy.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      {strategy.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      {strategy.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <Badge className={getDifficultyColor(strategy.difficulty)}>
                        {strategy.difficulty}
                      </Badge>
                      <div className="text-xs text-muted-foreground">
                        {strategy.userUsage?.timesUsed || 0} uses
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="recent" className="space-y-4">
          <Card className="p-8 text-center">
            <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">Recently Used Strategies</h3>
            <p className="text-muted-foreground">
              This feature will show your most recently used coping strategies
            </p>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Active Strategy Timer */}
      {activeStrategy && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Play className="h-5 w-5" />
                {activeStrategy.title}
              </CardTitle>
              <div className="flex items-center gap-2">
                {timeRemaining > 0 && (
                  <div className="text-lg font-mono font-bold">
                    {formatTime(timeRemaining)}
                  </div>
                )}
                <Button variant="outline" size="sm" onClick={stopStrategy}>
                  Stop
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              {activeStrategy.description}
            </p>
            <div className="p-4 bg-muted/30 rounded-lg">
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {activeStrategy.instructions}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
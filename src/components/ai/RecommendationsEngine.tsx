'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PrivacyIndicator } from '@/components/privacy/PrivacyIndicator'
import { 
  Brain, 
  Lightbulb, 
  Target, 
  TrendingUp, 
  Calendar,
  Heart,
  Star,
  BookOpen,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Zap
} from 'lucide-react'
import { cn } from '@/lib/utils'

export interface AIRecommendation {
  id: string
  type: 'strategy' | 'journal_prompt' | 'wellness_tip' | 'pattern_insight' | 'proactive_support'
  title: string
  description: string
  confidence: number
  relevanceScore: number
  category: string
  estimatedImpact: 'low' | 'medium' | 'high'
  personalizedReason: string
  implementationSteps?: string[]
  recommendedTime?: string
  relatedStrategies?: string[]
  createdAt: Date
  expiresAt?: Date
  isNew: boolean
  userFeedback?: 'helpful' | 'not_helpful' | 'not_relevant'
}

export interface PatternInsight {
  id: string
  type: 'mood_pattern' | 'trigger_identified' | 'positive_correlation' | 'improvement_trend'
  title: string
  description: string
  confidence: number
  timeframe: string
  supportingData: any[]
  actionableRecommendations: string[]
  severity?: 'info' | 'warning' | 'critical'
}

interface RecommendationsEngineProps {
  className?: string
  userId: string
}

export function RecommendationsEngine({ className, userId }: RecommendationsEngineProps) {
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([])
  const [patternInsights, setPatternInsights] = useState<PatternInsight[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [selectedTimeframe, setSelectedTimeframe] = useState<'7d' | '30d' | '90d'>('30d')
  const [activeTab, setActiveTab] = useState<'recommendations' | 'insights' | 'predictions'>('recommendations')

  useEffect(() => {
    fetchRecommendations()
    fetchPatternInsights()
  }, [userId, selectedTimeframe])

  const fetchRecommendations = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`/api/ai/recommendations?userId=${userId}&timeframe=${selectedTimeframe}`)
      if (response.ok) {
        const data = await response.json()
        setRecommendations(data.recommendations || [])
      }
    } catch (error) {
      console.error('Failed to fetch AI recommendations:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const fetchPatternInsights = async () => {
    try {
      const response = await fetch(`/api/ai/patterns?userId=${userId}&timeframe=${selectedTimeframe}`)
      if (response.ok) {
        const data = await response.json()
        setPatternInsights(data.insights || [])
      }
    } catch (error) {
      console.error('Failed to fetch pattern insights:', error)
    }
  }

  const handleFeedback = async (recommendationId: string, feedback: 'helpful' | 'not_helpful' | 'not_relevant') => {
    try {
      await fetch('/api/ai/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recommendationId, feedback, userId })
      })
      
      // Update local state
      setRecommendations(recommendations.map(rec => 
        rec.id === recommendationId ? { ...rec, userFeedback: feedback } : rec
      ))
    } catch (error) {
      console.error('Failed to submit feedback:', error)
    }
  }

  const handleAction = async (recommendation: AIRecommendation) => {
    try {
      await fetch('/api/ai/action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          recommendationId: recommendation.id, 
          action: 'used', 
          userId 
        })
      })
      
      // Mark as used
      setRecommendations(recommendations.map(rec => 
        rec.id === recommendation.id ? { ...rec, isNew: false } : rec
      ))
    } catch (error) {
      console.error('Failed to record action:', error)
    }
  }

  const getRecommendationIcon = (type: string) => {
    switch (type) {
      case 'strategy': return <Target className="h-4 w-4" />
      case 'journal_prompt': return <BookOpen className="h-4 w-4" />
      case 'wellness_tip': return <Lightbulb className="h-4 w-4" />
      case 'pattern_insight': return <TrendingUp className="h-4 w-4" />
      case 'proactive_support': return <Heart className="h-4 w-4" />
      default: return <Brain className="h-4 w-4" />
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-green-600 bg-green-100 dark:bg-green-900/20 dark:text-green-400'
      case 'medium': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'low': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20 dark:text-blue-400'
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-700 dark:text-gray-300'
    }
  }

  const getSeverityColor = (severity?: string) => {
    switch (severity) {
      case 'critical': return 'border-red-300 dark:border-red-600 shadow-red-100 dark:shadow-red-900/20'
      case 'warning': return 'border-yellow-300 dark:border-yellow-600 shadow-yellow-100 dark:shadow-yellow-900/20'
      case 'info': return 'border-blue-300 dark:border-blue-600 shadow-blue-100 dark:shadow-blue-900/20'
      default: return 'border-gray-200 dark:border-gray-700'
    }
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-600'
    if (confidence >= 60) return 'text-yellow-600'
    return 'text-orange-600'
  }

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Brain className="h-6 w-6 text-primary" />
            AI Wellness Assistant
          </h2>
          <p className="text-sm text-muted-foreground">
            Personalized insights and recommendations based on your mental health patterns
          </p>
        </div>
        <PrivacyIndicator type="encrypted" />
      </div>

      {/* Timeframe Selector */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Calendar className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm font-medium">Analysis period:</span>
            <div className="flex gap-2">
              {(['7d', '30d', '90d'] as const).map((period) => (
                <Button
                  key={period}
                  variant={selectedTimeframe === period ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedTimeframe(period)}
                >
                  {period === '7d' ? '7 days' : period === '30d' ? '30 days' : '3 months'}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* AI Recommendations Dashboard */}
      <Tabs value={activeTab} onValueChange={(value: any) => setActiveTab(value)}>
        <TabsList className="inline-flex h-10 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-800 p-1 text-muted-foreground mb-6">
          <TabsTrigger
            value="recommendations"
            className="text-sm font-medium px-3 py-2 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 data-[state=active]:shadow-sm transition-all duration-200"
          >
            <span className="truncate">Recommendations ({recommendations.length})</span>
          </TabsTrigger>
          <TabsTrigger
            value="insights"
            className="text-sm font-medium px-3 py-2 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 data-[state=active]:shadow-sm transition-all duration-200"
          >
            <span className="truncate">Insights ({patternInsights.length})</span>
          </TabsTrigger>
          <TabsTrigger
            value="predictions"
            className="text-sm font-medium px-3 py-2 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 data-[state=active]:shadow-sm transition-all duration-200"
          >
            <span className="truncate">Predictions</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="recommendations" className="space-y-4">
          {isLoading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : recommendations.length === 0 ? (
            <Card className="p-8 text-center">
              <Brain className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No recommendations yet</h3>
              <p className="text-muted-foreground">
                Keep using the app and we'll learn your patterns to provide personalized suggestions
              </p>
            </Card>
          ) : (
            <div className="space-y-4">
              {recommendations.map((rec) => (
                <Card key={rec.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1 flex-1">
                        <CardTitle className="text-lg flex items-center gap-2">
                          {getRecommendationIcon(rec.type)}
                          {rec.title}
                          {rec.isNew && (
                            <Badge variant="default" className="text-xs">
                              New
                            </Badge>
                          )}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-4">
                          <span className="flex items-center gap-1">
                            <Activity className="h-3 w-3" />
                            Confidence: <span className={getConfidenceColor(rec.confidence)}>{rec.confidence}%</span>
                          </span>
                          <Badge className={getImpactColor(rec.estimatedImpact)}>
                            {rec.estimatedImpact} impact
                          </Badge>
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleAction(rec)}
                        >
                          Try It
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium mb-1">Why we suggest this:</h4>
                      <p className="text-sm text-muted-foreground">
                        {rec.personalizedReason}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm leading-relaxed">{rec.description}</p>
                    </div>

                    {rec.implementationSteps && (
                      <div>
                        <h4 className="text-sm font-medium mb-2">How to try it:</h4>
                        <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                          {rec.implementationSteps.map((step, index) => (
                            <li key={index}>{step}</li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {rec.recommendedTime && (
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">Best time: {rec.recommendedTime}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2 border-t">
                      <div className="flex gap-2">
                        <span className="text-xs text-muted-foreground">Was this helpful?</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleFeedback(rec.id, 'helpful')}
                          className={cn("h-6 px-2 text-xs", rec.userFeedback === 'helpful' && "text-green-600")}
                        >
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Yes
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleFeedback(rec.id, 'not_helpful')}
                          className={cn("h-6 px-2 text-xs", rec.userFeedback === 'not_helpful' && "text-red-600")}
                        >
                          No
                        </Button>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {rec.category}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          {patternInsights.length === 0 ? (
            <Card className="p-8 text-center">
              <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No patterns identified yet</h3>
              <p className="text-muted-foreground">
                Keep tracking your mood and activities to discover patterns
              </p>
            </Card>
          ) : (
            <div className="space-y-4">
              {patternInsights.map((insight) => (
                <Card key={insight.id} className={cn("transition-shadow bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700", getSeverityColor(insight.severity))}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1 flex-1">
                            <CardTitle className="text-lg flex items-center gap-2 text-gray-900 dark:text-gray-100">
                              {insight.severity === 'critical' && <AlertTriangle className="h-5 w-5 text-red-500" />}
                              {insight.severity === 'warning' && <Clock className="h-5 w-5 text-yellow-500" />}
                              {insight.severity === 'info' && <Lightbulb className="h-5 w-5 text-blue-500" />}
                              {insight.title}
                            </CardTitle>
                            <CardDescription className="flex items-center gap-4 text-gray-600 dark:text-gray-400">
                              <span className="flex items-center gap-1">
                                <Activity className="h-3 w-3" />
                                Confidence: <span className={getConfidenceColor(insight.confidence)}>{insight.confidence}%</span>
                              </span>
                              <span className="text-xs">{insight.timeframe}</span>
                            </CardDescription>
                          </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">{insight.description}</p>
                    </div>

                    {insight.actionableRecommendations.length > 0 && (
                      <div>
                        <h4 className="text-sm font-medium mb-2 flex items-center gap-1 text-gray-900 dark:text-gray-100">
                          <Zap className="h-4 w-4" />
                          What you can do:
                        </h4>
                        <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                          {insight.actionableRecommendations.map((rec, index) => (
                            <li key={index}>{rec}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="predictions" className="space-y-4">
          <Card className="p-8 text-center">
            <Brain className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">Predictive Insights</h3>
            <p className="text-muted-foreground">
              AI-powered predictions will appear here once we have enough data about your patterns
            </p>
            <div className="mt-4 text-sm text-muted-foreground">
              <p>We're learning to predict:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Mood fluctuations based on your patterns</li>
                <li>Optimal times for different activities</li>
                <li>Potential triggers before they occur</li>
                <li>Best coping strategies for different situations</li>
              </ul>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* AI Privacy Notice */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <Brain className="h-5 w-5 text-primary mt-0.5" />
            <div className="space-y-2">
              <h4 className="text-sm font-medium">AI Processing & Privacy</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Your data is processed securely to provide personalized recommendations. All AI analysis happens 
                on your device or through encrypted connections. We never store raw personal data, and you can 
                disable AI features at any time in your privacy settings.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
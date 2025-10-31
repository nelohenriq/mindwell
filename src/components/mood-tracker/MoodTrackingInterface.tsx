'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { PrivacyIndicator } from '@/components/privacy/PrivacyIndicator'
import { MoodScale, type MoodEntry } from './MoodScale'
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Target, 
  BarChart3, 
  PieChart,
  Activity,
  Heart,
  Clock,
  Award,
  AlertTriangle,
  CheckCircle
} from 'lucide-react'
import { cn, formatMoodScore, calculateMoodTrend, getStreakDays, formatDate, formatRelativeTime } from '@/lib/utils'

export interface MoodAnalytics {
  averageMood: number
  moodTrend: 'improving' | 'declining' | 'stable'
  percentage?: number
  entriesCount: number
  moodDistribution: Record<string, number>
  insights: string[]
  streakDays?: number
  longestStreak?: number
  recentEntries?: MoodEntry[]
}

interface MoodTrackingInterfaceProps {
  className?: string
}

export function MoodTrackingInterface({ className }: MoodTrackingInterfaceProps) {
  const [currentMood, setCurrentMood] = useState<MoodEntry | null>(null)
  const [analytics, setAnalytics] = useState<MoodAnalytics | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d' | '1y'>('30d')
  const [recentEntries, setRecentEntries] = useState<MoodEntry[]>([])

  useEffect(() => {
    fetchMoodData()
  }, [timeframe])

  const fetchMoodData = async () => {
    setIsLoading(true)
    try {
      // Fetch mood entries
      const response = await fetch(`/api/mood?timeframe=${timeframe}&limit=50`)
      if (response.ok) {
        const data = await response.json()
        setRecentEntries(data.entries || [])
        setAnalytics(data.analytics || null)
      }
    } catch (error) {
      console.error('Failed to fetch mood data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleMoodSubmit = async (moodData: MoodEntry) => {
    try {
      const response = await fetch('/api/mood', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(moodData)
      })

      if (response.ok) {
        setCurrentMood(moodData)
        fetchMoodData() // Refresh analytics
      }
    } catch (error) {
      console.error('Failed to submit mood:', error)
    }
  }

  const getMoodTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving': return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'declining': return <TrendingDown className="h-4 w-4 text-red-500" />
      default: return <Activity className="h-4 w-4 text-blue-500" />
    }
  }

  const getMoodTrendColor = (trend: string) => {
    switch (trend) {
      case 'improving': return 'text-green-600'
      case 'declining': return 'text-red-600'
      default: return 'text-blue-600'
    }
  }

  const getCrisisLevel = (moodScore: number): {
    level: 'low' | 'moderate' | 'high' | 'urgent'
    color: string
    message: string
  } => {
    if (moodScore <= 2) {
      return {
        level: 'urgent',
        color: 'text-red-600',
        message: 'We\'re concerned about your wellbeing. Please reach out for support.'
      }
    } else if (moodScore <= 3) {
      return {
        level: 'high',
        color: 'text-orange-600',
        message: 'You might benefit from some extra support right now.'
      }
    } else if (moodScore <= 4) {
      return {
        level: 'moderate',
        color: 'text-yellow-600',
        message: 'It\'s okay to have difficult days. Consider some self-care.'
      }
    } else {
      return {
        level: 'low',
        color: 'text-green-600',
        message: 'You\'re doing great! Keep up the positive momentum.'
      }
    }
  }

  // Calculate weekly pattern
  const getWeeklyPattern = () => {
    if (recentEntries.length === 0) return null

    const weekDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const dayAverages: Record<string, { sum: number; count: number }> = {}

    recentEntries.forEach(entry => {
      const day = new Date(entry.moodDate || entry.createdAt || Date.now()).getDay()
      const dayName = weekDays[day]
      if (!dayAverages[dayName]) {
        dayAverages[dayName] = { sum: 0, count: 0 }
      }
      dayAverages[dayName].sum += entry.moodScore
      dayAverages[dayName].count++
    })

    return weekDays.map(day => ({
      day,
      average: dayAverages[day] ? dayAverages[day].sum / dayAverages[day].count : 0,
      count: dayAverages[day]?.count || 0
    }))
  }

  const weeklyPattern = getWeeklyPattern()

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Target className="h-6 w-6" />
            Mood Tracking
          </h2>
          <p className="text-sm text-muted-foreground">
            Track your emotional wellbeing and identify patterns over time
          </p>
        </div>
        <PrivacyIndicator type="local" />
      </div>

      {/* Timeframe Selector */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Calendar className="h-5 w-5 text-muted-foreground" />
            <span className="text-sm font-medium">View period:</span>
            <Select value={timeframe} onValueChange={(value: any) => setTimeframe(value)}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 3 months</SelectItem>
                <SelectItem value="1y">Last year</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Badge variant="outline">
            {recentEntries.length} entries
          </Badge>
        </div>
      </Card>

      {/* Current Mood Entry */}
      <MoodScale 
        onMoodSubmit={handleMoodSubmit}
        isLoading={isLoading}
        showPrivacy={true}
      />

      {/* Analytics Dashboard */}
      {analytics && (
        <div className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Average Mood
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">
                    {analytics.averageMood.toFixed(1)}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {formatMoodScore(analytics.averageMood).emoji}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {formatMoodScore(analytics.averageMood).label}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Activity className="h-4 w-4" />
                  Mood Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  {getMoodTrendIcon(analytics.moodTrend)}
                  <span className={cn("text-sm font-medium", getMoodTrendColor(analytics.moodTrend))}>
                    {analytics.moodTrend}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {analytics.percentage ? `${analytics.percentage.toFixed(1)}% change` : 'No change data'}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Award className="h-4 w-4" />
                  Current Streak
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-primary">
                    {analytics.streakDays || 0}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    days
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Best: {analytics.longestStreak || 0} days
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <Target className="h-4 w-4" />
                  Tracking Days
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">
                    {analytics.entriesCount}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    total
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {timeframe === '7d' ? 'This week' : timeframe === '30d' ? 'This month' : timeframe === '90d' ? 'This quarter' : 'This year'}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Analytics */}
          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="distribution">Distribution</TabsTrigger>
              <TabsTrigger value="patterns">Patterns</TabsTrigger>
              <TabsTrigger value="insights">Insights</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              {/* Mood Trend Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Mood Trend Over Time
                  </CardTitle>
                  <CardDescription>
                    Your mood progression during the selected period
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center bg-muted/30 rounded-lg">
                    <div className="text-center">
                      <PieChart className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">
                        Chart visualization will appear here
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Data points: {recentEntries.length}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Entries */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Recent Entries
                  </CardTitle>
                  <CardDescription>
                    Your latest mood tracking entries
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {recentEntries.length === 0 ? (
                    <div className="text-center py-8">
                      <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">
                        No mood entries yet. Start tracking to see your progress!
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {recentEntries.slice(0, 5).map((entry, index) => {
                        const crisisLevel = getCrisisLevel(entry.moodScore)
                        return (
                          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center gap-3">
                              <span className="text-lg">
                                {formatMoodScore(entry.moodScore).emoji}
                              </span>
                              <div>
                                <p className="text-sm font-medium">
                                  {formatMoodScore(entry.moodScore).label} ({entry.moodScore}/5)
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {formatRelativeTime(new Date(entry.moodDate || entry.createdAt || Date.now()))}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              {entry.energyLevel && (
                                <Badge variant="outline" className="text-xs">
                                  Energy: {entry.energyLevel}
                                </Badge>
                              )}
                              {entry.anxietyLevel && (
                                <Badge variant="outline" className="text-xs">
                                  Anxiety: {entry.anxietyLevel}
                                </Badge>
                              )}
                              {entry.stressLevel && (
                                <Badge variant="outline" className="text-xs">
                                  Stress: {entry.stressLevel}
                                </Badge>
                              )}
                              {entry.moodScore <= 3 && (
                                <AlertTriangle className="h-4 w-4 text-orange-500" />
                              )}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="distribution" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="h-5 w-5" />
                    Mood Distribution
                  </CardTitle>
                  <CardDescription>
                    How often you experience different mood levels
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5].map((score) => {
                      const count = analytics.moodDistribution[score.toString()] || 0
                      const percentage = recentEntries.length > 0 ? (count / recentEntries.length) * 100 : 0
                      return (
                        <div key={score} className="text-center space-y-2">
                          <div className="flex flex-col items-center">
                            <span className="text-lg">
                              {formatMoodScore(score).emoji}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {formatMoodScore(score).label}
                            </span>
                          </div>
                          <div className="space-y-1">
                            <div className="text-sm font-medium">{count}</div>
                            <div className="text-xs text-muted-foreground">
                              {percentage.toFixed(1)}%
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="patterns" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5" />
                    Weekly Patterns
                  </CardTitle>
                  <CardDescription>
                    How your mood varies by day of the week
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {weeklyPattern ? (
                    <div className="grid grid-cols-7 gap-2">
                      {weeklyPattern.map((day) => (
                        <div key={day.day} className="text-center space-y-2">
                          <div className="text-xs text-muted-foreground font-medium">
                            {day.day.slice(0, 3)}
                          </div>
                          <div className="flex flex-col items-center space-y-1">
                            <span className="text-sm">
                              {day.average > 0 ? formatMoodScore(day.average).emoji : '—'}
                            </span>
                            <div className="text-xs text-muted-foreground">
                              {day.average > 0 ? day.average.toFixed(1) : 'N/A'}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Activity className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">
                        Not enough data to identify patterns yet
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="insights" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5" />
                    Insights & Recommendations
                  </CardTitle>
                  <CardDescription>
                    Personalized insights based on your mood patterns
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {analytics.insights.length === 0 ? (
                    <div className="text-center py-8">
                      <Target className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">
                        Keep tracking your mood to receive personalized insights!
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {analytics.insights.map((insight, index) => (
                        <div key={index} className="flex items-start gap-3 p-4 bg-muted/30 rounded-lg">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                          <p className="text-sm leading-relaxed">{insight}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  )
}
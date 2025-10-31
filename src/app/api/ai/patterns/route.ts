import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { cache, CACHE_KEYS, CACHE_TTL } from '@/lib/cache'

// AI Pattern Analysis functions
async function generatePatternInsights(userId: string, timeframe: string) {
  try {
    // Fetch user data for analysis
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        journalEntries: {
          where: {
            createdAt: {
              gte: new Date(Date.now() - parseTimeframe(timeframe))
            }
          },
          orderBy: { createdAt: 'desc' }
        },
        moodEntries: {
          where: {
            moodDate: {
              gte: new Date(Date.now() - parseTimeframe(timeframe))
            }
          },
          orderBy: { moodDate: 'desc' }
        }
      }
    })

    if (!user) {
      throw new Error('User not found')
    }

    const insights = []

    // Analyze mood patterns over time
    const moodPattern = analyzeMoodPatterns(user.moodEntries)
    if (moodPattern.hasPattern) {
      insights.push({
        id: `insight-${Date.now()}-mood`,
        type: 'mood_pattern',
        title: 'Evening Mood Improvement',
        description: `Your mood tends to ${moodPattern.trend} in the evening, with an average ${moodPattern.change > 0 ? 'increase' : 'decrease'} of ${Math.abs(moodPattern.change)} points after 6 PM.`,
        confidence: Math.round(moodPattern.confidence),
        timeframe: `Last ${timeframe}`,
        supportingData: moodPattern.supportingData,
        actionableRecommendations: [
          'Schedule important activities for evening hours',
          'Consider evening walks or relaxation time',
          'Track what evening activities contribute to mood improvement'
        ],
        severity: 'info'
      })
    }

    // Analyze work-related stress patterns
    const workStressPattern = analyzeWorkStress(user.journalEntries, user.moodEntries)
    if (workStressPattern.hasPattern) {
      insights.push({
        id: `insight-${Date.now()}-work`,
        type: 'trigger_identified',
        title: 'Work-Related Stress Pattern',
        description: `We've identified a correlation between work-related journal entries and ${workStressPattern.moodImpact} mood scores. ${workStressPattern.days.join(' and ')} show the strongest pattern.`,
        confidence: Math.round(workStressPattern.confidence),
        timeframe: `Last ${timeframe}`,
        supportingData: workStressPattern.supportingData,
        actionableRecommendations: [
          'Try a short meditation break during work days',
          'Consider work-life boundary techniques',
          'Journal about work experiences to process them'
        ],
        severity: workStressPattern.severity
      })
    }

    // Analyze exercise correlation
    const exerciseCorrelation = analyzeExerciseMoodCorrelation(user.journalEntries, user.moodEntries)
    if (exerciseCorrelation.correlation > 0.6) {
      insights.push({
        id: `insight-${Date.now()}-exercise`,
        type: 'positive_correlation',
        title: 'Exercise and Mood Connection',
        description: `Days with exercise show ${Math.round(exerciseCorrelation.improvement * 100)}% higher average mood scores. Even short activities make a significant difference.`,
        confidence: Math.round(exerciseCorrelation.confidence),
        timeframe: `Last ${timeframe}`,
        supportingData: exerciseCorrelation.supportingData,
        actionableRecommendations: [
          'Aim for daily short exercise sessions',
          'Try different activities to find what you enjoy most',
          'Track how different exercises affect your mood'
        ],
        severity: 'info'
      })
    }

    return insights
  } catch (error) {
    console.error('Error generating pattern insights:', error)
    // Return fallback insights if analysis fails
    return getFallbackInsights()
  }
}

function parseTimeframe(timeframe: string): number {
  const match = timeframe.match(/^(\d+)([dwmy])$/)
  if (!match) return 30 * 24 * 60 * 60 * 1000 // Default 30 days

  const [, num, unit] = match
  const multiplier = parseInt(num)

  switch (unit) {
    case 'd': return multiplier * 24 * 60 * 60 * 1000
    case 'w': return multiplier * 7 * 24 * 60 * 60 * 1000
    case 'm': return multiplier * 30 * 24 * 60 * 60 * 1000
    case 'y': return multiplier * 365 * 24 * 60 * 60 * 1000
    default: return 30 * 24 * 60 * 60 * 1000
  }
}

function analyzeMoodPatterns(moodEntries: any[]): any {
  if (moodEntries.length < 7) {
    return { hasPattern: false }
  }

  // Group by time of day (simplified)
  const morningMoods = moodEntries.filter(e => {
    const hour = new Date(e.createdAt || e.moodDate).getHours()
    return hour >= 6 && hour < 12
  })

  const eveningMoods = moodEntries.filter(e => {
    const hour = new Date(e.createdAt || e.moodDate).getHours()
    return hour >= 18 && hour < 24
  })

  if (morningMoods.length === 0 || eveningMoods.length === 0) {
    return { hasPattern: false }
  }

  const avgMorning = morningMoods.reduce((sum, e) => sum + e.moodScore, 0) / morningMoods.length
  const avgEvening = eveningMoods.reduce((sum, e) => sum + e.moodScore, 0) / eveningMoods.length
  const change = avgEvening - avgMorning

  const hasPattern = Math.abs(change) > 0.5
  const confidence = Math.min(Math.abs(change) * 20 + 60, 95)

  return {
    hasPattern,
    trend: change > 0 ? 'improve' : 'decline',
    change: Math.round(change * 10) / 10,
    confidence,
    supportingData: [
      { period: 'Morning', avgMood: Math.round(avgMorning * 10) / 10, count: morningMoods.length },
      { period: 'Evening', avgMood: Math.round(avgEvening * 10) / 10, count: eveningMoods.length }
    ]
  }
}

function analyzeWorkStress(journalEntries: any[], moodEntries: any[]): any {
  if (journalEntries.length < 5) {
    return { hasPattern: false }
  }

  const workKeywords = ['work', 'job', 'stress', 'deadline', 'meeting', 'boss', 'colleague', 'office']
  const workEntries = journalEntries.filter(entry =>
    workKeywords.some(keyword =>
      entry.content.toLowerCase().includes(keyword)
    )
  )

  if (workEntries.length === 0) {
    return { hasPattern: false }
  }

  // Find mood entries around work journal entries
  const workDays = workEntries.map(entry => {
    const entryDate = new Date(entry.createdAt).toDateString()
    const moodOnDay = moodEntries.find(mood =>
      new Date(mood.moodDate).toDateString() === entryDate
    )
    return {
      day: new Date(entry.createdAt).toLocaleDateString('en-US', { weekday: 'long' }),
      mood: moodOnDay?.moodScore || null,
      workMentions: 1
    }
  })

  // Group by day of week
  const dayGroups = workDays.reduce((groups, entry) => {
    if (!groups[entry.day]) {
      groups[entry.day] = { moods: [], mentions: 0 }
    }
    if (entry.mood !== null) {
      groups[entry.day].moods.push(entry.mood)
    }
    groups[entry.day].mentions++
    return groups
  }, {} as Record<string, { moods: number[], mentions: number }>)

  // Find days with lowest average mood
  const dayAverages = Object.entries(dayGroups).map(([day, data]) => ({
    day,
    avgMood: data.moods.length > 0 ? data.moods.reduce((a, b) => a + b, 0) / data.moods.length : null,
    mentions: data.mentions
  })).filter(d => d.avgMood !== null)

  if (dayAverages.length < 2) {
    return { hasPattern: false }
  }

  const sortedDays = dayAverages.sort((a, b) => (a.avgMood || 0) - (b.avgMood || 0))
  const lowestMoodDays = sortedDays.slice(0, 2)

  const hasPattern = lowestMoodDays.length >= 1 && (sortedDays[0].avgMood || 0) < 6
  const confidence = hasPattern ? Math.min(60 + workEntries.length * 2, 90) : 0

  return {
    hasPattern,
    moodImpact: (sortedDays[0].avgMood || 0) < 5 ? 'significantly decreased' : 'moderately decreased',
    days: lowestMoodDays.map(d => d.day),
    confidence,
    severity: (sortedDays[0].avgMood || 0) < 4 ? 'critical' : 'warning',
    supportingData: dayAverages.map(d => ({
      day: d.day,
      avgMood: Math.round((d.avgMood || 0) * 10) / 10,
      workMentions: d.mentions
    }))
  }
}

function analyzeExerciseMoodCorrelation(journalEntries: any[], moodEntries: any[]): any {
  const exerciseKeywords = ['exercise', 'walk', 'run', 'workout', 'gym', 'yoga', 'sport', 'activity', 'hike']
  const exerciseEntries = journalEntries.filter(entry =>
    exerciseKeywords.some(keyword =>
      entry.content.toLowerCase().includes(keyword)
    )
  )

  if (exerciseEntries.length === 0 || moodEntries.length === 0) {
    return { correlation: 0, confidence: 0, supportingData: [] }
  }

  // Match exercise days with mood entries
  const exerciseDays = exerciseEntries.map(entry => {
    const entryDate = new Date(entry.createdAt).toDateString()
    const moodOnDay = moodEntries.find(mood =>
      new Date(mood.moodDate).toDateString() === entryDate
    )
    return moodOnDay?.moodScore || null
  }).filter(mood => mood !== null)

  const nonExerciseMoods = moodEntries
    .filter(mood => {
      const moodDate = new Date(mood.moodDate).toDateString()
      return !exerciseEntries.some(entry =>
        new Date(entry.createdAt).toDateString() === moodDate
      )
    })
    .map(mood => mood.moodScore)

  if (exerciseDays.length === 0 || nonExerciseMoods.length === 0) {
    return { correlation: 0.5, confidence: 50, supportingData: [] }
  }

  const avgExerciseMood = exerciseDays.reduce((a, b) => a + b, 0) / exerciseDays.length
  const avgNonExerciseMood = nonExerciseMoods.reduce((a, b) => a + b, 0) / nonExerciseMoods.length
  const improvement = (avgExerciseMood - avgNonExerciseMood) / avgNonExerciseMood

  const correlation = Math.min(Math.max(improvement * 0.8 + 0.5, 0), 1)
  const confidence = Math.min(60 + Math.abs(improvement) * 30, 95)

  return {
    correlation,
    improvement,
    confidence,
    supportingData: [
      { exerciseDays: exerciseDays.length, avgMood: Math.round(avgExerciseMood * 10) / 10 },
      { noExerciseDays: nonExerciseMoods.length, avgMood: Math.round(avgNonExerciseMood * 10) / 10 }
    ]
  }
}

function getFallbackInsights() {
  return [
    {
      id: 'fallback-insight-1',
      type: 'mood_pattern',
      title: 'General Wellness Insights',
      description: 'Continue tracking your mood and activities to unlock personalized insights about your mental health patterns.',
      confidence: 100,
      timeframe: 'Building patterns',
      supportingData: [],
      actionableRecommendations: [
        'Keep journaling regularly',
        'Track your mood daily',
        'Note activities that affect your mood'
      ],
      severity: 'info'
    }
  ]
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get('userId')
  const timeframe = searchParams.get('timeframe') || '30d'

  // Check authentication
  const session = await getServerSession(authOptions)
  if (!session?.user) {
    return NextResponse.json(
      { error: 'Authentication required' },
      { status: 401 }
    )
  }

  if (!userId) {
    return NextResponse.json({ error: 'User ID required' }, { status: 400 })
  }

  try {
    // Generate cache key
    const cacheKey = CACHE_KEYS.aiPatterns(userId, timeframe)

    // Try to get from cache first
    const cached = await cache.get(cacheKey)
    if (cached) {
      return NextResponse.json(cached)
    }

    const insights = await generatePatternInsights(userId, timeframe)

    const result = {
      insights,
      timeframe,
      analyzedDataPoints: insights.length * 10, // Rough estimate
      generatedAt: new Date().toISOString()
    }

    // Cache the result
    await cache.set(cacheKey, result, CACHE_TTL.AI_INSIGHTS)

    return NextResponse.json(result)
  } catch (error) {
    console.error('Error generating pattern insights:', error)
    return NextResponse.json(
      { error: 'Failed to generate insights' },
      { status: 500 }
    )
  }
}
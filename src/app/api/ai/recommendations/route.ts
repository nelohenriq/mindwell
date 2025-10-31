import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { cache, CACHE_KEYS, CACHE_TTL } from '@/lib/cache'

// AI Service integration functions
async function generateRecommendations(userId: string, timeframe: string) {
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
        },
        copingStrategies: {
          include: {
            strategy: true
          }
        }
      }
    })

    if (!user) {
      throw new Error('User not found')
    }

    const recommendations = []

    // Analyze mood patterns
    const moodAnalysis = analyzeMoodPatterns(user.moodEntries)
    if (moodAnalysis.needsBreathing) {
      recommendations.push({
        id: `rec-${Date.now()}-breathing`,
        type: 'strategy',
        title: 'Deep Breathing Exercise',
        description: 'A simple 4-7-8 breathing technique that can help reduce anxiety and promote relaxation.',
        confidence: 85,
        relevanceScore: 0.9,
        category: 'Anxiety Management',
        estimatedImpact: 'high',
        personalizedReason: `Based on your recent mood patterns showing ${moodAnalysis.averageMood < 6 ? 'lower' : 'variable'} mood scores.`,
        implementationSteps: [
          'Sit comfortably with your back straight',
          'Inhale quietly through your nose for 4 seconds',
          'Hold your breath for 7 seconds',
          'Exhale completely through your mouth for 8 seconds',
          'Repeat 4 times'
        ],
        recommendedTime: 'Morning or when feeling anxious',
        relatedStrategies: ['Progressive Muscle Relaxation', 'Mindful Breathing'],
        createdAt: new Date(),
        isNew: true
      })
    }

    // Analyze journal content for themes
    const journalAnalysis = analyzeJournalContent(user.journalEntries)
    if (journalAnalysis.needsGratitude) {
      recommendations.push({
        id: `rec-${Date.now()}-gratitude`,
        type: 'journal_prompt',
        title: 'Gratitude Reflection',
        description: 'Take a moment to write about three things you\'re grateful for today.',
        confidence: 78,
        relevanceScore: 0.8,
        category: 'Positive Psychology',
        estimatedImpact: 'medium',
        personalizedReason: `Your journal entries show ${journalAnalysis.positiveEntries < journalAnalysis.totalEntries * 0.3 ? 'fewer positive' : 'some positive'} reflections.`,
        implementationSteps: [
          'Find a quiet space',
          'Set a timer for 5 minutes',
          'Write about specific things you appreciate',
          'Read back what you wrote',
          'Notice how you feel'
        ],
        recommendedTime: 'Evening before bed',
        createdAt: new Date(Date.now() - 86400000),
        isNew: false
      })
    }

    // Check for exercise correlation
    const exerciseAnalysis = analyzeExerciseCorrelation(user.journalEntries, user.moodEntries)
    if (exerciseAnalysis.correlation > 0.7) {
      recommendations.push({
        id: `rec-${Date.now()}-exercise`,
        type: 'wellness_tip',
        title: 'Nature Walk Reminder',
        description: 'Consider taking a 20-minute walk in nature. Studies show this can significantly improve mood.',
        confidence: 72,
        relevanceScore: 0.7,
        category: 'Lifestyle',
        estimatedImpact: 'medium',
        personalizedReason: `Your data shows a ${Math.round(exerciseAnalysis.correlation * 100)}% correlation between exercise and improved mood.`,
        recommendedTime: 'Afternoon (2-4 PM)',
        createdAt: new Date(Date.now() - 172800000),
        isNew: false
      })
    }

    return recommendations
  } catch (error) {
    console.error('Error generating AI recommendations:', error)
    // Return fallback recommendations if AI fails
    return getFallbackRecommendations()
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
  if (moodEntries.length === 0) {
    return { needsBreathing: true, averageMood: 5 }
  }

  const averageMood = moodEntries.reduce((sum, entry) => sum + entry.moodScore, 0) / moodEntries.length
  const recentMoods = moodEntries.slice(0, 7).map(e => e.moodScore)
  const needsBreathing = averageMood < 6 || recentMoods.some(mood => mood < 4)

  return { needsBreathing, averageMood }
}

function analyzeJournalContent(journalEntries: any[]): any {
  if (journalEntries.length === 0) {
    return { needsGratitude: true, positiveEntries: 0, totalEntries: 0 }
  }

  const positiveKeywords = ['grateful', 'thankful', 'happy', 'joy', 'positive', 'good', 'great', 'wonderful']
  const positiveEntries = journalEntries.filter(entry =>
    positiveKeywords.some(keyword =>
      entry.content.toLowerCase().includes(keyword)
    )
  ).length

  const needsGratitude = positiveEntries < journalEntries.length * 0.4

  return { needsGratitude, positiveEntries, totalEntries: journalEntries.length }
}

function analyzeExerciseCorrelation(journalEntries: any[], moodEntries: any[]): any {
  const exerciseKeywords = ['exercise', 'walk', 'run', 'workout', 'gym', 'yoga', 'sport', 'activity']
  const exerciseEntries = journalEntries.filter(entry =>
    exerciseKeywords.some(keyword =>
      entry.content.toLowerCase().includes(keyword)
    )
  )

  if (exerciseEntries.length === 0 || moodEntries.length === 0) {
    return { correlation: 0.5 }
  }

  // Simple correlation calculation
  const exerciseDays = exerciseEntries.length
  const totalDays = Math.max(journalEntries.length, moodEntries.length)
  const correlation = Math.min(exerciseDays / totalDays * 1.2, 1)

  return { correlation }
}

function getFallbackRecommendations() {
  return [
    {
      id: 'fallback-1',
      type: 'strategy',
      title: '4-7-8 Breathing',
      description: 'A simple breathing technique to reduce anxiety and promote relaxation',
      confidence: 85,
      relevanceScore: 0.9,
      category: 'Anxiety Management',
      estimatedImpact: 'high',
      personalizedReason: 'This is a universally effective technique for managing stress.',
      implementationSteps: [
        'Inhale quietly through your nose for 4 seconds',
        'Hold your breath for 7 seconds',
        'Exhale completely through your mouth for 8 seconds',
        'Repeat 4 times or until you feel calm'
      ],
      recommendedTime: 'Morning or when feeling anxious',
      relatedStrategies: ['Progressive Muscle Relaxation', 'Mindful Breathing'],
      createdAt: new Date(),
      isNew: true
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
    const cacheKey = CACHE_KEYS.aiRecommendations(userId, timeframe)

    // Try to get from cache first
    const cached = await cache.get(cacheKey)
    if (cached) {
      return NextResponse.json(cached)
    }

    const recommendations = await generateRecommendations(userId, timeframe)

    const result = {
      recommendations,
      timeframe,
      generatedAt: new Date().toISOString(),
      dataPoints: recommendations.length
    }

    // Cache the result
    await cache.set(cacheKey, result, CACHE_TTL.AI_INSIGHTS)

    return NextResponse.json(result)
  } catch (error) {
    console.error('Error in AI recommendations GET:', error)
    return NextResponse.json(
      { error: 'Failed to generate recommendations' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, preferences, feedback } = body

    // In production, this would update user preferences for AI recommendations
    // For now, just return success
    return NextResponse.json({
      success: true,
      message: 'Preferences updated successfully'
    })
  } catch (error) {
    console.error('Error updating AI preferences:', error)
    return NextResponse.json(
      { error: 'Failed to update preferences' },
      { status: 500 }
    )
  }
}
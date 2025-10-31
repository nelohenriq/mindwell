// Core mood tracking API - Priority Feature #3
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { db, prisma } from '@/lib/db'
import { EncryptionService } from '@/lib/encryption'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!(session?.user as any)?.id) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '30')
    const offset = parseInt(searchParams.get('offset') || '0')
    const timeframe = searchParams.get('timeframe') // 7d, 30d, 90d, 1y

    // Build timeframe filter
    let dateFilter: any = {}
    if (timeframe) {
      const now = new Date()
      const days = timeframe === '7d' ? 7 : timeframe === '30d' ? 30 : timeframe === '90d' ? 90 : 365
      const cutoffDate = new Date(now.getTime() - days * 24 * 60 * 60 * 1000)
      dateFilter = { createdAt: { gte: cutoffDate } }
    }

    // Get user's mood entries
    const moodEntries = await prisma.moodEntry.findMany({
      where: {
        userId: (session?.user as any)?.id,
        ...dateFilter
      },
      orderBy: { moodDate: 'desc' },
      take: limit,
      skip: offset,
      include: {
        user: {
          select: {
            id: true,
            profile: {
              select: {
                displayName: true,
              },
            },
          },
        },
      },
    })

    // Decrypt sensitive data if user has encryption key
    const decryptedEntries = []
    for (const entry of moodEntries) {
      try {
        // Try to decrypt notes, triggers, activities if they're encrypted
        const decryptedEntry = { ...entry }
        
        if (entry.notes && entry.notes.includes(':encrypted:')) {
          decryptedEntry.notes = await EncryptionService.decryptServerSide(entry.notes)
        }
        
        if (entry.triggers && entry.triggers.includes(':encrypted:')) {
          decryptedEntry.triggers = await EncryptionService.decryptServerSide(entry.triggers)
        }
        
        if (entry.activities && entry.activities.includes('encrypted:')) {
          const activitiesArray = JSON.parse(await EncryptionService.decryptServerSide(entry.activities))
          decryptedEntry.activities = JSON.stringify(activitiesArray)
        }
        
        decryptedEntries.push(decryptedEntry)
      } catch (error) {
        // If decryption fails, return entry without sensitive data
        const sanitizedEntry = {
          ...entry,
          notes: '[Encrypted]',
          triggers: '[Encrypted]',
          activities: '[Encrypted]'
        }
        decryptedEntries.push(sanitizedEntry)
      }
    }

    // Calculate analytics
    const analytics = await calculateMoodAnalytics((session?.user as any)?.id, timeframe)

    return NextResponse.json({
      entries: decryptedEntries,
      analytics,
      pagination: {
        total: decryptedEntries.length,
        hasMore: decryptedEntries.length === limit
      }
    })

  } catch (error) {
    console.error('Mood tracking GET error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch mood data' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!(session?.user as any)?.id) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    const {
      moodScore,
      energyLevel,
      anxietyLevel,
      stressLevel,
      notes,
      triggers,
      activities,
      location,
      moodDate,
      timeOfDay
    } = await request.json()

    // Validation
    if (!moodScore || moodScore < 1 || moodScore > 10) {
      return NextResponse.json(
        { error: 'Mood score must be between 1 and 10' },
        { status: 400 }
      )
    }

    // Check usage limits
    const canCreate = await db.checkUsageLimits((session?.user as any)?.id, 'moodEntries')
    if (!canCreate) {
      return NextResponse.json(
        { 
          error: 'Mood entry limit reached',
          upgradeRequired: true,
          message: 'Upgrade to premium for unlimited mood tracking'
        },
        { status: 429 }
      )
    }

    // Encrypt sensitive data
    const encryptedNotes = notes ? await EncryptionService.encryptServerSide(notes) : null
    const encryptedTriggers = triggers ? await EncryptionService.encryptServerSide(triggers) : null
    const encryptedActivities = activities ? 
      await EncryptionService.encryptServerSide(JSON.stringify(activities)) : null
    const encryptedLocation = location ? await EncryptionService.encryptServerSide(location) : null

    // Create mood entry
    const moodEntry = await db.createMoodEntry({
      userId: (session?.user as any)?.id,
      moodScore,
      energyLevel: energyLevel || null,
      anxietyLevel: anxietyLevel || null,
      stressLevel: stressLevel || null,
      notes: encryptedNotes || undefined,
      triggers: encryptedTriggers || undefined,
      activities: encryptedActivities || undefined,
      location: encryptedLocation || undefined,
      moodDate: moodDate ? new Date(moodDate) : new Date(),
      timeOfDay: timeOfDay || null
    })

    // Increment usage
    await db.incrementUsage((session?.user as any)?.id, 'moodEntries')

    // Update user progress
    await updateMoodProgress((session?.user as any)?.id)

    return NextResponse.json(
      {
        message: 'Mood entry created successfully',
        entry: {
          id: moodEntry.id,
          moodScore: moodEntry.moodScore,
          energyLevel: moodEntry.energyLevel,
          anxietyLevel: moodEntry.anxietyLevel,
          stressLevel: moodEntry.stressLevel,
          moodDate: moodEntry.moodDate,
          timeOfDay: moodEntry.timeOfDay,
          createdAt: moodEntry.createdAt
        }
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Mood tracking POST error:', error)
    return NextResponse.json(
      { error: 'Failed to create mood entry' },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!(session?.user as any)?.id) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    const { id, ...updateData } = await request.json()

    if (!id) {
      return NextResponse.json(
        { error: 'Mood entry ID is required' },
        { status: 400 }
      )
    }

    // Verify ownership
    const existingEntry = await prisma.moodEntry.findUnique({
      where: { id }
    })

    if (!existingEntry || existingEntry.userId !== (session?.user as any)?.id) {
      return NextResponse.json(
        { error: 'Mood entry not found or unauthorized' },
        { status: 404 }
      )
    }

    // Encrypt sensitive data if provided
    const updates: any = { ...updateData }
    
    if (updates.notes) {
      updates.notes = await EncryptionService.encryptServerSide(updates.notes)
    }
    
    if (updates.triggers) {
      updates.triggers = await EncryptionService.encryptServerSide(updates.triggers)
    }
    
    if (updates.activities) {
      updates.activities = await EncryptionService.encryptServerSide(JSON.stringify(updates.activities))
    }
    
    if (updates.location) {
      updates.location = await EncryptionService.encryptServerSide(updates.location)
    }

    // Update mood entry
    const updatedEntry = await prisma.moodEntry.update({
      where: { id },
      data: updates
    })

    // Update user progress
    await updateMoodProgress((session?.user as any)?.id)

    return NextResponse.json({
      message: 'Mood entry updated successfully',
      entry: {
        id: updatedEntry.id,
        moodScore: updatedEntry.moodScore,
        updatedAt: updatedEntry.updatedAt
      }
    })

  } catch (error) {
    console.error('Mood tracking PATCH error:', error)
    return NextResponse.json(
      { error: 'Failed to update mood entry' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!(session?.user as any)?.id) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'Mood entry ID is required' },
        { status: 400 }
      )
    }

    // Verify ownership
    const existingEntry = await prisma.moodEntry.findUnique({
      where: { id }
    })

    if (!existingEntry || existingEntry.userId !== (session?.user as any)?.id) {
      return NextResponse.json(
        { error: 'Mood entry not found or unauthorized' },
        { status: 404 }
      )
    }

    // Delete mood entry
    await prisma.moodEntry.delete({
      where: { id }
    })

    // Update user progress
    await updateMoodProgress((session?.user as any)?.id)

    return NextResponse.json({
      message: 'Mood entry deleted successfully'
    })

  } catch (error) {
    console.error('Mood tracking DELETE error:', error)
    return NextResponse.json(
      { error: 'Failed to delete mood entry' },
      { status: 500 }
    )
  }
}

// Helper function to calculate mood analytics
async function calculateMoodAnalytics(userId: string, timeframe?: string | null) {
  const days = timeframe === '7d' ? 7 : timeframe === '30d' ? 30 : timeframe === '90d' ? 90 : 365
  const cutoffDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000)

  const entries = await prisma.moodEntry.findMany({
    where: {
      userId,
      createdAt: { gte: cutoffDate }
    },
    orderBy: { moodDate: 'asc' }
  })

  if (entries.length === 0) {
    return {
      averageMood: 0,
      moodTrend: 'stable',
      entriesCount: 0,
      moodDistribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0, 10: 0 },
      insights: []
    }
  }

  const averageMood = entries.reduce((sum, entry) => sum + entry.moodScore, 0) / entries.length
  
  // Calculate mood trend
  const firstHalf = entries.slice(0, Math.floor(entries.length / 2))
  const secondHalf = entries.slice(Math.floor(entries.length / 2))
  
  const firstAvg = firstHalf.reduce((sum, entry) => sum + entry.moodScore, 0) / firstHalf.length
  const secondAvg = secondHalf.reduce((sum, entry) => sum + entry.moodScore, 0) / secondHalf.length
  
  let moodTrend = 'stable'
  if (secondAvg > firstAvg + 0.5) moodTrend = 'improving'
  else if (secondAvg < firstAvg - 0.5) moodTrend = 'declining'

  // Mood distribution
  const moodDistribution: Record<string, number> = {}
  for (let i = 1; i <= 10; i++) {
    moodDistribution[i.toString()] = entries.filter(entry => entry.moodScore === i).length
  }

  // Generate insights
  const insights = generateMoodInsights(entries, averageMood, moodTrend)

  return {
    averageMood: Math.round(averageMood * 100) / 100,
    moodTrend,
    entriesCount: entries.length,
    moodDistribution,
    insights
  }
}

function generateMoodInsights(entries: any[], averageMood: number, moodTrend: string) {
  const insights: string[] = []

  if (entries.length >= 7) {
    // Weekly patterns
    const weekdayMoods: Record<string, number[]> = {}
    entries.forEach(entry => {
      const weekday = new Date(entry.moodDate).getDay()
      if (!weekdayMoods[weekday]) weekdayMoods[weekday] = []
      weekdayMoods[weekday].push(entry.moodScore)
    })

    const weekdayAverages = Object.entries(weekdayMoods).map(([day, scores]) => ({
      day: parseInt(day),
      average: scores.reduce((sum, score) => sum + score, 0) / scores.length
    }))

    const bestDay = weekdayAverages.reduce((best, current) => 
      current.average > best.average ? current : best
    )
    const worstDay = weekdayAverages.reduce((worst, current) => 
      current.average < worst.average ? current : worst
    )

    if (Math.abs(bestDay.average - worstDay.average) > 1) {
      insights.push(`Your mood is typically highest on ${getDayName(bestDay.day)} and lowest on ${getDayName(worstDay.day)}.`)
    }
  }

  // Overall insights
  if (moodTrend === 'improving' && averageMood >= 6) {
    insights.push("Great job! Your mood has been improving recently. Keep up the positive momentum!")
  } else if (moodTrend === 'declining' && averageMood <= 5) {
    insights.push("It looks like your mood has been declining. Consider trying some coping strategies or reaching out for support.")
  }

  if (averageMood >= 7) {
    insights.push("You've been maintaining a positive mood on average. That's wonderful!")
  } else if (averageMood <= 4) {
    insights.push("Your mood seems lower than usual. Remember that it's okay to have difficult days, and support is available.")
  }

  return insights
}

function getDayName(dayIndex: number): string {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  return days[dayIndex]
}

async function updateMoodProgress(userId: string) {
  const entries = await prisma.moodEntry.findMany({
    where: { userId },
    orderBy: { moodDate: 'desc' }
  })

  if (entries.length === 0) return

  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  let currentStreak = 0
  let longestStreak = 0
  let tempStreak = 0

  // Calculate streaks
  for (let i = 0; i < entries.length; i++) {
    const entryDate = new Date(entries[i].moodDate)
    
    if (entryDate <= yesterday) {
      // Check if we have consecutive days
      if (i === 0 || Math.abs((new Date(entries[i - 1].moodDate).getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24)) <= 1) {
        tempStreak++
        longestStreak = Math.max(longestStreak, tempStreak)
      } else {
        tempStreak = 1
      }
    }
  }

  currentStreak = tempStreak

  // Calculate average mood
  const averageMood = entries.reduce((sum, entry) => sum + entry.moodScore, 0) / entries.length

  // Update user progress
  await db.updateUserProgress(userId, {
    daysTracked: entries.length,
    averageMood,
    currentStreak,
    longestStreak,
    totalEntries: entries.length
  })
}
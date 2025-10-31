import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { cache, CACHE_KEYS, CACHE_TTL, CacheUtils } from '@/lib/cache'
import { prisma } from '@/lib/db'

function getJournalStats(entries: any[]) {
  if (entries.length === 0) {
    return {
      totalEntries: 0,
      totalWords: 0,
      averageWordsPerEntry: 0,
      favoriteEntries: 0,
      mostUsedTags: [],
      recentActivity: null
    }
  }

  const totalWords = entries.reduce((sum, entry) => sum + (entry.wordCount || 0), 0)
  const averageWordsPerEntry = Math.round(totalWords / entries.length)
  const favoriteEntries = entries.filter(entry => entry.isFavorite).length

  // Extract all tags
  const allTags: string[] = []
  entries.forEach(entry => {
    if (entry.tags && Array.isArray(entry.tags)) {
      allTags.push(...entry.tags)
    }
  })

  // Count tag frequency
  const tagFrequency: Record<string, number> = {}
  allTags.forEach(tag => {
    tagFrequency[tag] = (tagFrequency[tag] || 0) + 1
  })

  const mostUsedTags = Object.entries(tagFrequency)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 5)
    .map(([tag, count]) => ({ tag, count }))

  // Recent activity (last 7 days)
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  const recentEntries = entries.filter(entry =>
    new Date(entry.createdAt) >= sevenDaysAgo
  ).length

  return {
    totalEntries: entries.length,
    totalWords,
    averageWordsPerEntry,
    favoriteEntries,
    mostUsedTags,
    recentActivity: recentEntries
  }
}

export async function GET(request: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    // Generate cache key based on query parameters
    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')
    const favorite = searchParams.get('favorite') === 'true'
    const tags = searchParams.get('tags')?.split(',').filter(Boolean)
    const entryType = searchParams.get('type')
    const search = searchParams.get('search')

    const cacheKey = CACHE_KEYS.journalEntries(
      'mock-user-id', // In real implementation, get from session
      Math.floor(offset / limit) + 1,
      JSON.stringify({ favorite, tags, entryType, search })
    )

    // Try to get from cache first
    const cached = await cache.get(cacheKey)
    if (cached) {
      return NextResponse.json(cached)
    }

    // Validate pagination parameters
    if (isNaN(limit) || limit < 1 || limit > 100) {
      return NextResponse.json(
        { error: 'Limit must be a number between 1 and 100' },
        { status: 400 }
      )
    }

    if (isNaN(offset) || offset < 0) {
      return NextResponse.json(
        { error: 'Offset must be a non-negative number' },
        { status: 400 }
      )
    }

    // Validate entryType parameter
    const validEntryTypes = ['freeform', 'prompt', 'structured']
    if (entryType && !validEntryTypes.includes(entryType)) {
      return NextResponse.json(
        { error: `Invalid entry type. Must be one of: ${validEntryTypes.join(', ')}` },
        { status: 400 }
      )
    }

    // Validate tags parameter
    if (tags && (!Array.isArray(tags) || tags.some(tag => typeof tag !== 'string' || tag.length > 50))) {
      return NextResponse.json(
        { error: 'Tags must be an array of strings, each with maximum length of 50 characters' },
        { status: 400 }
      )
    }

    // Validate search parameter
    if (search && (typeof search !== 'string' || search.length > 200)) {
      return NextResponse.json(
        { error: 'Search query must be a string with maximum length of 200 characters' },
        { status: 400 }
      )
    }

    // Build where clause for database query
    const where: any = {}

    if (favorite) {
      where.isFavorite = true
    }

    if (entryType) {
      where.entryType = entryType
    }

    if (tags && tags.length > 0) {
      where.tags = {
        hasSome: tags
      }
    }

    if (search && search.trim()) {
      const searchTerm = search.trim()
      where.OR = [
        {
          title: {
            contains: searchTerm,
            mode: 'insensitive'
          }
        },
        {
          content: {
            contains: searchTerm,
            mode: 'insensitive'
          }
        }
      ]
    }

    // Fetch entries from database with error handling
    let entries, total
    try {
      [entries, total] = await Promise.all([
        prisma.journalEntry.findMany({
          where,
          orderBy: { entryDate: 'desc' },
          take: limit,
          skip: offset,
          select: {
            id: true,
            title: true,
            content: true,
            moodScore: true,
            wordCount: true,
            tags: true,
            entryType: true,
            isFavorite: true,
            isEncrypted: true,
            entryDate: true,
            createdAt: true,
            updatedAt: true
          }
        }),
        prisma.journalEntry.count({ where })
      ])
    } catch (dbError) {
      console.error('Database error in journal GET:', dbError)
      return NextResponse.json(
        { error: 'Database connection error' },
        { status: 503 }
      )
    }

    // Transform data to match expected format with validation
    const transformedEntries = entries.map(entry => {
      try {
        return {
          id: entry.id,
          title: entry.title || null,
          content: entry.content,
          moodScore: entry.moodScore,
          wordCount: entry.wordCount || 0,
          tags: Array.isArray(entry.tags) ? entry.tags : [],
          entryType: entry.entryType,
          isFavorite: entry.isFavorite,
          isEncrypted: entry.isEncrypted,
          entryDate: entry.entryDate.toISOString(),
          createdAt: entry.createdAt.toISOString(),
          updatedAt: entry.updatedAt.toISOString()
        }
      } catch (transformError) {
        console.error('Data transformation error for journal entry:', entry.id, transformError)
        // Return a safe fallback
        return {
          id: entry.id,
          title: null,
          content: 'Error loading journal entry',
          moodScore: null,
          wordCount: 0,
          tags: [],
          entryType: 'freeform',
          isFavorite: false,
          isEncrypted: false,
          entryDate: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      }
    })

    // Get journal statistics
    const stats = getJournalStats(transformedEntries)

    const result = {
      entries: transformedEntries,
      stats,
      pagination: {
        total: Math.max(0, total), // Ensure non-negative
        hasMore: total > offset + limit
      }
    }

    // Cache the result
    await cache.set(cacheKey, result, CACHE_TTL.AI_INSIGHTS)

    return NextResponse.json(result)

  } catch (error) {
    console.error('Journal GET error:', error)

    // Provide more specific error messages based on error type
    if (error instanceof Error) {
      if (error.message.includes('connect')) {
        return NextResponse.json(
          { error: 'Database connection failed' },
          { status: 503 }
        )
      }
      if (error.message.includes('timeout')) {
        return NextResponse.json(
          { error: 'Request timeout' },
          { status: 408 }
        )
      }
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }
    const body = await request.json()
    const {
      title,
      content,
      moodScore,
      tags,
      entryType = 'freeform',
      isPrivate = true,
      entryDate
    } = body

    // Input validation
    if (!content || typeof content !== 'string') {
      return NextResponse.json(
        { error: 'Content is required and must be a string' },
        { status: 400 }
      )
    }

    const trimmedContent = content.trim()
    if (!trimmedContent) {
      return NextResponse.json(
        { error: 'Content cannot be empty' },
        { status: 400 }
      )
    }

    if (trimmedContent.length > 10000) {
      return NextResponse.json(
        { error: 'Content must be less than 10,000 characters' },
        { status: 400 }
      )
    }

    if (title && (typeof title !== 'string' || title.length > 255)) {
      return NextResponse.json(
        { error: 'Title must be a string with maximum length of 255 characters' },
        { status: 400 }
      )
    }

    if (moodScore !== undefined && (typeof moodScore !== 'number' || moodScore < 1 || moodScore > 10)) {
      return NextResponse.json(
        { error: 'Mood score must be a number between 1 and 10' },
        { status: 400 }
      )
    }

    const validEntryTypes = ['freeform', 'prompt', 'structured']
    if (!validEntryTypes.includes(entryType)) {
      return NextResponse.json(
        { error: `Invalid entry type. Must be one of: ${validEntryTypes.join(', ')}` },
        { status: 400 }
      )
    }

    if (tags && (!Array.isArray(tags) || tags.some(tag => typeof tag !== 'string' || tag.length > 50))) {
      return NextResponse.json(
        { error: 'Tags must be an array of strings, each with maximum length of 50 characters' },
        { status: 400 }
      )
    }

    if (entryDate && isNaN(Date.parse(entryDate))) {
      return NextResponse.json(
        { error: 'Entry date must be a valid ISO date string' },
        { status: 400 }
      )
    }

    // Get user ID from session
    const userId = 'mock-user-id' // In real implementation, get from session

    // Ensure user exists (create if not)
    try {
      await prisma.user.upsert({
        where: { id: userId },
        update: {},
        create: {
          id: userId,
          email: 'demo@example.com',
          passwordHash: 'demo-hash' // In production, this would be properly hashed
        }
      })
    } catch (userError) {
      console.error('User creation error:', userError)
      return NextResponse.json(
        { error: 'Failed to initialize user' },
        { status: 500 }
      )
    }

    // Create journal entry in database
    let newEntry
    try {
      newEntry = await prisma.journalEntry.create({
        data: {
          userId: userId,
          title: title?.trim() || null,
          content: trimmedContent,
          moodScore: moodScore || null,
          wordCount: trimmedContent.split(/\s+/).length,
          tags: tags || [],
          entryType,
          isFavorite: false,
          isEncrypted: false,
          entryDate: entryDate ? new Date(entryDate) : new Date()
        },
        select: {
          id: true,
          title: true,
          entryDate: true,
          moodScore: true,
          wordCount: true,
          tags: true,
          entryType: true,
          isFavorite: true,
          isEncrypted: true
        }
      })
    } catch (dbError) {
      console.error('Database error creating journal entry:', dbError)
      return NextResponse.json(
        { error: 'Failed to save journal entry' },
        { status: 500 }
      )
    }

    // Invalidate cache when new entry is created
    try {
      await CacheUtils.invalidateJournalData(userId)
    } catch (cacheError) {
      console.error('Cache invalidation error:', cacheError)
      // Don't fail the request if cache invalidation fails
    }

    return NextResponse.json(
      {
        message: 'Journal entry created successfully',
        entry: {
          id: newEntry.id,
          title: newEntry.title,
          entryDate: newEntry.entryDate.toISOString(),
          moodScore: newEntry.moodScore,
          wordCount: newEntry.wordCount,
          tags: newEntry.tags,
          entryType: newEntry.entryType,
          isFavorite: newEntry.isFavorite,
          hasEncryptedContent: newEntry.isEncrypted
        }
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Journal POST error:', error)

    // Handle different types of errors
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Invalid JSON in request body' },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
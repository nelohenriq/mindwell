import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { cache, CACHE_KEYS, CACHE_TTL, CacheUtils } from '@/lib/cache'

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
    const category = searchParams.get('category')
    const difficulty = searchParams.get('difficulty')
    const searchQuery = searchParams.get('search')

    const cacheKey = CACHE_KEYS.copingStrategies(
      JSON.stringify({ limit, offset, category, difficulty, search: searchQuery })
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

    // Validate category parameter
    const validCategories = ['breathing', 'mindfulness', 'cognitive', 'physical', 'social', 'creative']
    if (category && !validCategories.includes(category)) {
      return NextResponse.json(
        { error: `Invalid category. Must be one of: ${validCategories.join(', ')}` },
        { status: 400 }
      )
    }

    // Validate difficulty parameter
    const validDifficulties = ['beginner', 'intermediate', 'advanced']
    if (difficulty && !validDifficulties.includes(difficulty)) {
      return NextResponse.json(
        { error: `Invalid difficulty. Must be one of: ${validDifficulties.join(', ')}` },
        { status: 400 }
      )
    }

    // Validate search parameter
    if (searchQuery && (typeof searchQuery !== 'string' || searchQuery.length > 100)) {
      return NextResponse.json(
        { error: 'Search query must be a string with maximum length of 100 characters' },
        { status: 400 }
      )
    }

    // Build where clause for database query
    const where: any = { isActive: true }

    if (category) {
      where.category = category
    }

    if (difficulty) {
      where.difficulty = difficulty
    }

    if (searchQuery && searchQuery.trim()) {
      const searchTerm = searchQuery.trim()
      where.OR = [
        {
          title: {
            contains: searchTerm,
            mode: 'insensitive'
          }
        },
        {
          description: {
            contains: searchTerm,
            mode: 'insensitive'
          }
        }
      ]
    }

    // Fetch strategies from database with error handling
    let strategies, total
    try {
      [strategies, total] = await Promise.all([
        prisma.copingStrategy.findMany({
          where,
          orderBy: { createdAt: 'desc' },
          take: limit,
          skip: offset,
          select: {
            id: true,
            title: true,
            description: true,
            category: true,
            duration: true,
            difficulty: true,
            instructions: true,
            targetMoods: true,
            effectiveness: true,
            createdAt: true,
            updatedAt: true
          }
        }),
        prisma.copingStrategy.count({ where })
      ])
    } catch (dbError) {
      console.error('Database error in coping strategies GET:', dbError)
      return NextResponse.json(
        { error: 'Database connection error' },
        { status: 503 }
      )
    }

    // Transform data to match expected format with validation
    const transformedStrategies = strategies.map(strategy => {
      try {
        return {
          id: strategy.id,
          title: strategy.title || 'Untitled Strategy',
          description: strategy.description || '',
          category: strategy.category,
          duration: strategy.duration || null,
          difficulty: strategy.difficulty,
          isActive: true,
          instructions: strategy.instructions ? JSON.parse(strategy.instructions) : [],
          benefits: [], // Will be populated from effectiveness data
          tags: strategy.targetMoods ? JSON.parse(strategy.targetMoods) : [],
          effectiveness: strategy.effectiveness || 0
        }
      } catch (transformError) {
        console.error('Data transformation error for strategy:', strategy.id, transformError)
        // Return a safe fallback
        return {
          id: strategy.id,
          title: 'Error loading strategy',
          description: 'This strategy could not be loaded properly',
          category: 'general',
          duration: null,
          difficulty: 'beginner',
          isActive: false,
          instructions: [],
          benefits: [],
          tags: [],
          effectiveness: 0
        }
      }
    })

    const result = {
      strategies: transformedStrategies,
      pagination: {
        total: Math.max(0, total), // Ensure non-negative
        hasMore: total > offset + limit
      }
    }

    // Cache the result
    await cache.set(cacheKey, result, CACHE_TTL.COPING_STRATEGIES)

    return NextResponse.json(result)

  } catch (error) {
    console.error('Coping strategies GET error:', error)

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
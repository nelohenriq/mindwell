import { Redis } from 'ioredis'

// Redis connection for caching
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379')

// Cache TTL configurations (in seconds)
export const CACHE_TTL = {
  // User data (short-lived for privacy)
  USER_PROFILE: 300, // 5 minutes
  USER_PREFERENCES: 600, // 10 minutes

  // Application data (medium-lived)
  COPING_STRATEGIES: 3600, // 1 hour
  STRATEGY_DETAILS: 1800, // 30 minutes

  // Analytics data (longer-lived)
  USER_STATS: 7200, // 2 hours
  AI_INSIGHTS: 3600, // 1 hour

  // Static content (very long-lived)
  STATIC_CONTENT: 86400, // 24 hours
}

// Cache key generators
export const CACHE_KEYS = {
  userProfile: (userId: string) => `user:profile:${userId}`,
  userPreferences: (userId: string) => `user:preferences:${userId}`,
  userStats: (userId: string) => `user:stats:${userId}`,
  copingStrategies: (filters: string) => `strategies:list:${filters}`,
  strategyDetails: (strategyId: string) => `strategies:detail:${strategyId}`,
  aiRecommendations: (userId: string, timeframe: string) => `ai:recommendations:${userId}:${timeframe}`,
  aiPatterns: (userId: string, timeframe: string) => `ai:patterns:${userId}:${timeframe}`,
  journalEntries: (userId: string, page: number, filters: string) => `journal:entries:${userId}:${page}:${filters}`,
}

// Cache operations
export class CacheService {
  private redis: Redis

  constructor() {
    this.redis = redis
  }

  // Get cached data
  async get<T>(key: string): Promise<T | null> {
    try {
      const data = await this.redis.get(key)
      return data ? JSON.parse(data) : null
    } catch (error) {
      console.error('Cache get error:', error)
      return null
    }
  }

  // Set cached data with TTL
  async set(key: string, data: any, ttl: number = 300): Promise<void> {
    try {
      await this.redis.setex(key, ttl, JSON.stringify(data))
    } catch (error) {
      console.error('Cache set error:', error)
    }
  }

  // Delete cached data
  async del(key: string): Promise<void> {
    try {
      await this.redis.del(key)
    } catch (error) {
      console.error('Cache delete error:', error)
    }
  }

  // Delete multiple keys by pattern
  async delPattern(pattern: string): Promise<void> {
    try {
      const keys = await this.redis.keys(pattern)
      if (keys.length > 0) {
        await this.redis.del(...keys)
      }
    } catch (error) {
      console.error('Cache delete pattern error:', error)
    }
  }

  // Check if key exists
  async exists(key: string): Promise<boolean> {
    try {
      const result = await this.redis.exists(key)
      return result === 1
    } catch (error) {
      console.error('Cache exists error:', error)
      return false
    }
  }

  // Set multiple keys with TTL
  async mset(data: Record<string, any>, ttl: number = 300): Promise<void> {
    try {
      const pipeline = this.redis.pipeline()
      Object.entries(data).forEach(([key, value]) => {
        pipeline.setex(key, ttl, JSON.stringify(value))
      })
      await pipeline.exec()
    } catch (error) {
      console.error('Cache mset error:', error)
    }
  }

  // Get multiple keys
  async mget<T>(keys: string[]): Promise<(T | null)[]> {
    try {
      const results = await this.redis.mget(...keys)
      return results.map(result => result ? JSON.parse(result) : null)
    } catch (error) {
      console.error('Cache mget error:', error)
      return keys.map(() => null)
    }
  }

  // Increment counter
  async incr(key: string): Promise<number> {
    try {
      return await this.redis.incr(key)
    } catch (error) {
      console.error('Cache incr error:', error)
      return 0
    }
  }

  // Set with expiration only if key doesn't exist
  async setnx(key: string, data: any, ttl: number = 300): Promise<boolean> {
    try {
      const result = await this.redis.set(key, JSON.stringify(data), 'EX', ttl, 'NX')
      return result === 'OK'
    } catch (error) {
      console.error('Cache setnx error:', error)
      return false
    }
  }

  // Health check
  async ping(): Promise<boolean> {
    try {
      const result = await this.redis.ping()
      return result === 'PONG'
    } catch (error) {
      console.error('Cache ping error:', error)
      return false
    }
  }
}

// Export singleton instance
export const cache = new CacheService()

// Cache utilities for common operations
export const CacheUtils = {
  // User data invalidation
  invalidateUserData: async (userId: string) => {
    const patterns = [
      CACHE_KEYS.userProfile(userId),
      CACHE_KEYS.userPreferences(userId),
      CACHE_KEYS.userStats(userId),
      `ai:recommendations:${userId}:*`,
      `ai:patterns:${userId}:*`,
      `journal:entries:${userId}:*`,
    ]

    for (const pattern of patterns) {
      await cache.delPattern(pattern)
    }
  },

  // Strategy data invalidation
  invalidateStrategyData: async (strategyId?: string) => {
    if (strategyId) {
      await cache.del(CACHE_KEYS.strategyDetails(strategyId))
    }
    await cache.delPattern('strategies:*')
  },

  // AI data invalidation
  invalidateAIData: async (userId: string) => {
    await cache.delPattern(`ai:recommendations:${userId}:*`)
    await cache.delPattern(`ai:patterns:${userId}:*`)
  },

  // Journal data invalidation
  invalidateJournalData: async (userId: string) => {
    await cache.delPattern(`journal:entries:${userId}:*`)
  },
}

// Cache middleware for API routes
export function withCache<T extends any[]>(
  handler: (...args: T) => Promise<any>,
  cacheKey: string,
  ttl: number = 300
) {
  return async (...args: T) => {
    // Try to get from cache first
    const cached = await cache.get(cacheKey)
    if (cached) {
      return cached
    }

    // Execute handler
    const result = await handler(...args)

    // Cache the result
    if (result) {
      await cache.set(cacheKey, result, ttl)
    }

    return result
  }
}

// Rate limiting with cache
export class RateLimiter {
  private cache: CacheService

  constructor() {
    this.cache = cache
  }

  async checkLimit(
    identifier: string,
    limit: number,
    windowSeconds: number
  ): Promise<{ allowed: boolean; remaining: number; resetTime: number }> {
    const key = `ratelimit:${identifier}`
    const now = Math.floor(Date.now() / 1000)
    const windowStart = now - windowSeconds

    try {
      // Remove old entries
      await this.cache.del(`${key}:requests`)

      // Get current count
      const currentCount = await this.cache.incr(`${key}:count`)

      if (currentCount === 1) {
        // Set expiration for the count
        await this.cache.set(`${key}:count`, currentCount, windowSeconds)
      }

      const allowed = currentCount <= limit
      const remaining = Math.max(0, limit - currentCount)
      const resetTime = now + windowSeconds

      return { allowed, remaining, resetTime }
    } catch (error) {
      console.error('Rate limit check error:', error)
      // Allow request on error to avoid blocking users
      return { allowed: true, remaining: limit, resetTime: now + windowSeconds }
    }
  }
}

export const rateLimiter = new RateLimiter()
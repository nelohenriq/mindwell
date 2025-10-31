import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: ['query', 'error', 'warn'],
    datasources: {
      db: {
        url: process.env.DATABASE_URL,
      },
    },
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

// Connection helper for health checks
export const checkDatabaseConnection = async (): Promise<boolean> => {
  try {
    await prisma.$queryRaw`SELECT 1`
    return true
  } catch (error) {
    console.error('Database connection failed:', error)
    return false
  }
}

// Extended Prisma client with utility methods
export const db = Object.assign(prisma as any, {
  
  // User utilities
  async getUserByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
      include: {
        profile: true,
        subscription: true,
        usageLimits: true,
        userProgress: true,
      },
    })
  },

  async createUser(data: {
    email: string
    passwordHash?: string
    profile?: {
      displayName?: string
      timezone?: string
      locale?: string
    }
  }) {
    const { profile, ...userData } = data
    
    return prisma.user.create({
      data: {
        ...userData,
        profile: profile ? { create: profile } : undefined,
        userProgress: { create: {} },
        usageLimits: {
          create: {
            periodStart: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
            periodEnd: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0),
            moodEntriesLimit: 5,
            journalEntriesLimit: 3,
            aiRecommendationsLimit: 10,
            crisisSupportLimit: 3
          }
        },
        subscription: { create: {} },
      },
      include: {
        profile: true,
        subscription: true,
        usageLimits: true,
        userProgress: true,
      },
    })
  },

  // Mood utilities
  async createMoodEntry(data: {
    userId: string
    moodScore: number
    energyLevel?: number
    anxietyLevel?: number
    stressLevel?: number
    notes?: string
    triggers?: string
    activities?: string
    location?: string
    moodDate?: Date
    timeOfDay?: string
  }) {
    return prisma.moodEntry.create({
      data: {
        ...data,
        moodDate: data.moodDate || new Date(),
        activities: data.activities ? JSON.stringify(data.activities) : undefined,
      },
    })
  },

  async getUserMoodEntries(userId: string, limit = 30, offset = 0) {
    return prisma.moodEntry.findMany({
      where: { userId },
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
  },

  // Journal utilities
  async createJournalEntry(data: {
    userId: string
    title: string
    content: string
    moodScore?: number
    tags?: string[]
    entryType?: string
    isPrivate?: boolean
    entryDate?: Date
  }) {
    const wordCount = data.content.split(/\s+/).length
    
    return prisma.journalEntry.create({
      data: {
        ...data,
        entryDate: data.entryDate || new Date(),
        tags: data.tags ? JSON.stringify(data.tags) : undefined,
        wordCount,
      },
    })
  },

  async getUserJournalEntries(userId: string, limit = 20, offset = 0) {
    return prisma.journalEntry.findMany({
      where: { userId },
      orderBy: { entryDate: 'desc' },
      take: limit,
      skip: offset,
      select: {
        id: true,
        title: true,
        content: true,
        moodScore: true,
        entryDate: true,
        wordCount: true,
        tags: true,
        isFavorite: true,
        sentiment: true,
        keywords: true,
        isEncrypted: true,
      },
    })
  },

  // Progress utilities
  async updateUserProgress(
    userId: string,
    data: {
      daysTracked?: number
      averageMood?: number
      moodTrend?: string
      currentStreak?: number
      longestStreak?: number
      journalStreak?: number
      moodGoal?: number
      progressToGoal?: number
      totalEntries?: number
      featureUsage?: any
    }
  ) {
    return prisma.userProgress.upsert({
      where: { userId },
      create: {
        userId,
        lastUpdated: new Date(),
        ...data,
      },
      update: {
        lastUpdated: new Date(),
        ...data,
      },
    })
  },

  // Usage tracking utilities
  async checkUsageLimits(userId: string, feature: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        subscription: true,
        usageLimits: true,
      },
    })

    if (!user?.usageLimits) return false

    const currentPeriod = new Date()
    const periodStart = new Date(currentPeriod.getFullYear(), currentPeriod.getMonth(), 1)
    const periodEnd = new Date(currentPeriod.getFullYear(), currentPeriod.getMonth() + 1, 0)

    // Reset usage if new period
    if (user.usageLimits.periodEnd < periodEnd) {
      await prisma.usageLimits.update({
        where: { userId },
        data: {
          moodEntriesUsed: 0,
          journalEntriesUsed: 0,
          aiRecommendationsUsed: 0,
          crisisSupportUsed: 0,
          periodStart,
          periodEnd,
        },
      })
    }

    const limits = await prisma.usageLimits.findUnique({
      where: { userId },
    })

    if (!limits) return false

    const subscriptionType = user.subscription?.planType || 'free'
    const limits_map = {
      free: {
        moodEntries: 5,
        journalEntries: 3,
        aiRecommendations: 10,
        crisisSupport: 3,
      },
      premium: {
        moodEntries: -1, // unlimited
        journalEntries: -1,
        aiRecommendations: -1,
        crisisSupport: 10,
      },
      pro: {
        moodEntries: -1,
        journalEntries: -1,
        aiRecommendations: -1,
        crisisSupport: -1,
      },
    }

    const featureLimits = limits_map[subscriptionType as keyof typeof limits_map]
    if (!featureLimits) return false

    const currentUsage = {
      moodEntries: limits.moodEntriesUsed,
      journalEntries: limits.journalEntriesUsed,
      aiRecommendations: limits.aiRecommendationsUsed,
      crisisSupport: limits.crisisSupportUsed,
    }

    const limit = featureLimits[feature as keyof typeof featureLimits]
    if (limit === -1) return true // unlimited

    return currentUsage[feature as keyof typeof currentUsage] < limit
  },

  async incrementUsage(userId: string, feature: string) {
    const usageMap = {
      moodEntries: 'moodEntriesUsed',
      journalEntries: 'journalEntriesUsed',
      aiRecommendations: 'aiRecommendationsUsed',
      crisisSupport: 'crisisSupportUsed',
    }

    const field = usageMap[feature as keyof typeof usageMap] as keyof typeof usageMap
    if (!field) return

    await prisma.usageLimits.update({
      where: { userId },
      data: {
        [field]: {
          increment: 1,
        },
      },
    })
  },

  // Crisis utilities
  async createCrisisEvent(data: {
    userId: string
    crisisType: string
    severity: string
    description?: string
    triggers?: string
    supportProvided?: any
    resourcesShared?: any
    professionalContacted?: boolean
    emergencyContacted?: boolean
  }) {
    return prisma.crisisEvent.create({
      data: {
        ...data,
        occurredAt: new Date(),
      },
    })
  },

  // Analytics utilities (privacy-preserving)
  async getAnonymizedAnalytics(timeframe: string = '30d') {
    const days = timeframe === '30d' ? 30 : timeframe === '7d' ? 7 : 365
    const cutoffDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000)

    const [moodStats, journalStats, engagementStats] = await Promise.all([
      prisma.moodEntry.aggregate({
        where: {
          createdAt: { gte: cutoffDate },
        },
        _avg: { moodScore: true, energyLevel: true, anxietyLevel: true },
        _count: { _all: true },
      }),
      
      prisma.journalEntry.aggregate({
        where: {
          createdAt: { gte: cutoffDate },
        },
        _avg: { wordCount: true },
        _count: { _all: true },
      }),
      
      prisma.user.aggregate({
        where: {
          createdAt: { gte: cutoffDate },
        },
        _count: { _all: true },
      }),
    ])

    return {
      mood: {
        averageMood: moodStats._avg.moodScore || 0,
        averageEnergy: moodStats._avg.energyLevel || 0,
        averageAnxiety: moodStats._avg.anxietyLevel || 0,
        totalEntries: moodStats._count._all,
      },
      journal: {
        averageWordCount: journalStats._avg.wordCount || 0,
        totalEntries: journalStats._count._all,
      },
      engagement: {
        newUsers: engagementStats._count._all,
        timeframe: days,
      },
    }
  },
})
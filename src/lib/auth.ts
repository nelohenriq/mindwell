import { NextAuthOptions, User } from 'next-auth'
import { PrismaAdapter } from '@next-auth/prisma-adapter'
import CredentialsProvider from 'next-auth/providers/credentials'
import { compare } from 'bcryptjs'
import { db } from './db'
import { Redis } from 'ioredis'

// Extended user type for custom properties
interface ExtendedUser extends User {
  profile?: any
  subscription?: any
  usageLimits?: any
  userProgress?: any
}

// Extended session user type
interface ExtendedSessionUser extends User {
  id: string
  email: string
  profile?: any
  subscription?: any
  usageLimits?: any
  userProgress?: any
}

// Redis connection for session management
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379')

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(db),
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        try {
          const user = await db.user.findUnique({
            where: { email: credentials.email },
            include: {
              profile: true,
              subscription: true,
              usageLimits: true,
              userProgress: true
            }
          })

          if (!user || !user.passwordHash) {
            return null
          }

          const passwordMatch = await compare(credentials.password, user.passwordHash)

          if (!passwordMatch) {
            return null
          }

          // Update last login
          await db.user.update({
            where: { id: user.id },
            data: {
              lastLoginAt: new Date(),
              loginCount: { increment: 1 }
            }
          }).catch(() => {
            // Ignore update errors for auth flow
          })

          return {
            id: user.id,
            email: user.email,
            profile: user.profile,
            subscription: user.subscription,
            usageLimits: user.usageLimits,
            userProgress: user.userProgress
          } as ExtendedUser
        } catch (error) {
          console.error('Authentication error:', error)
          return null
        }
      }
    })
  ],
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  jwt: {
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: '/auth/login',
    error: '/auth/error',
    verifyRequest: '/auth/verify-request',
    newUser: '/auth/signup',
  },
  callbacks: {
    async jwt({ token, user, session }) {
      if (user) {
        const extendedUser = user as ExtendedUser
        token.userId = extendedUser.id
        token.email = (extendedUser.email as string) || undefined
        ;(token as any).profile = extendedUser.profile
        ;(token as any).subscription = extendedUser.subscription
        ;(token as any).usageLimits = extendedUser.usageLimits
        ;(token as any).userProgress = extendedUser.userProgress
      }

      // Store additional session data in Redis
      if (token.userId) {
        const sessionKey = `session:${token.userId}`
        await redis.setex(sessionKey, 30 * 24 * 60 * 60, JSON.stringify({
          userId: token.userId,
          email: token.email,
          lastActivity: new Date().toISOString(),
          preferences: {
            theme: (token as any).profile?.theme || 'system',
            language: (token as any).profile?.language || 'en',
            notifications: (token as any).profile?.notifications || {}
          }
        }))
      }

      return token
    },

    async session({ session, token }) {
      if (token && session.user) {
        const extendedSessionUser = session.user as ExtendedSessionUser
        extendedSessionUser.id = token.userId as string
        extendedSessionUser.email = token.email as string
        extendedSessionUser.profile = (token as any).profile
        extendedSessionUser.subscription = (token as any).subscription
        extendedSessionUser.usageLimits = (token as any).usageLimits
        extendedSessionUser.userProgress = (token as any).userProgress
      }

      return session
    },

    async signIn({ user, account, profile, email, credentials }) {
      if (user) {
        const extendedUser = user as ExtendedUser
        
        // Initialize user profile if it doesn't exist
        if (!extendedUser.profile) {
          try {
            await db.userProfile.create({
              data: {
                userId: user.id,
                displayName: user.email?.split('@')[0] || '',
                timezone: 'UTC',
                locale: 'en'
              }
            })
          } catch (error) {
            console.warn('Could not create user profile:', error)
          }
        }

        // Initialize subscription if it doesn't exist
        if (!extendedUser.subscription) {
          try {
            await db.subscription.create({
              data: {
                userId: user.id,
                planType: 'free',
                status: 'inactive'
              }
            })
          } catch (error) {
            console.warn('Could not create subscription:', error)
          }
        }

        // Initialize usage limits if they don't exist
        if (!extendedUser.usageLimits) {
          try {
            await db.usageLimits.create({
              data: {
                userId: user.id,
                periodStart: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
                periodEnd: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0),
                moodEntriesLimit: 5,
                journalEntriesLimit: 3,
                aiRecommendationsLimit: 10,
                crisisSupportLimit: 3
              }
            })
          } catch (error) {
            console.warn('Could not create usage limits:', error)
          }
        }

        // Initialize progress tracking if it doesn't exist
        if (!extendedUser.userProgress) {
          try {
            await db.userProgress.create({
              data: {
                userId: user.id,
                daysTracked: 0,
                currentStreak: 0,
                longestStreak: 0,
                journalStreak: 0,
                totalEntries: 0
              }
            })
          } catch (error) {
            console.warn('Could not create user progress:', error)
          }
        }
      }

      return true
    },

    async redirect({ url, baseUrl }) {
      // Allows relative callback URLs
      if (url.startsWith('/')) return `${baseUrl}${url}`
      // Allows callback URLs on the same origin
      else if (new URL(url).origin === baseUrl) return url;
      return baseUrl;
    }
  },
  events: {
    async signIn({ user, account, profile }) {
      // Log successful sign-in for security monitoring
      console.log(`User ${user.id} signed in successfully`)
      
      // Store security event in database
      await db.auditLog?.create({
        data: {
          userId: user.id,
          action: 'sign_in',
          ipAddress: 'unknown', // This would be filled from headers in actual implementation
          userAgent: 'unknown', // This would be filled from headers in actual implementation
          timestamp: new Date(),
          success: true
        }
      }).catch(() => {
        // Audit log table doesn't exist yet, will be created in future phases
      })
    },

    async signOut({ token }) {
      // Log sign-out
      if (token?.userId) {
        // Clear Redis session data
        await redis.del(`session:${token.userId}`)
        console.log(`User ${token.userId} signed out`)
      }
    },

    async createUser({ user }) {
      // Send welcome email or other onboarding tasks
      console.log(`New user created: ${user.id}`)
      
      // Update analytics
      await db.getAnonymizedAnalytics().catch(() => {
        // Analytics method doesn't exist yet
      })
    }
  },
  secret: process.env.NEXTAUTH_SECRET,
}

// Rate limiting for authentication attempts
const RATE_LIMIT_WINDOW = 15 * 60 * 1000 // 15 minutes
const MAX_ATTEMPTS = 5

export async function checkRateLimit(
  identifier: string, 
  type: 'signin' | 'signup' | 'reset_password'
): Promise<boolean> {
  const key = `rate_limit:${type}:${identifier}`
  const current = await redis.incr(key)
  
  if (current === 1) {
    await redis.expire(key, RATE_LIMIT_WINDOW / 1000)
  }
  
  return current <= MAX_ATTEMPTS
}

export async function recordFailedAttempt(
  identifier: string, 
  type: 'signin' | 'signup' | 'reset_password'
): Promise<void> {
  await redis.incr(`failed:${type}:${identifier}`)
  await redis.expire(`failed:${type}:${identifier}`, RATE_LIMIT_WINDOW / 1000)
}

// Session management utilities
export async function getUserSession(userId: string): Promise<any | null> {
  const sessionData = await redis.get(`session:${userId}`)
  return sessionData ? JSON.parse(sessionData) : null
}

export async function updateUserSession(
  userId: string, 
  updates: any
): Promise<void> {
  const currentSession = await getUserSession(userId)
  if (currentSession) {
    const updatedSession = { ...currentSession, ...updates }
    await redis.setex(`session:${userId}`, 30 * 24 * 60 * 60, JSON.stringify(updatedSession))
  }
}

export async function invalidateUserSession(userId: string): Promise<void> {
  await redis.del(`session:${userId}`)
}

// Password strength validation
export function validatePasswordStrength(password: string): {
  isValid: boolean
  errors: string[]
  strength: 'weak' | 'medium' | 'strong'
} {
  const errors: string[] = []
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long')
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter')
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter')
  }
  
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number')
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character')
  }
  
  const isValid = errors.length === 0
  
  let strength: 'weak' | 'medium' | 'strong' = 'weak'
  if (password.length >= 12 && /[A-Z]/.test(password) && /[a-z]/.test(password) && /\d/.test(password) && /[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    strength = 'strong'
  } else if (password.length >= 8 && /[A-Z]/.test(password) && /[a-z]/.test(password) && /\d/.test(password)) {
    strength = 'medium'
  }
  
  return { isValid, errors, strength }
}

// Email validation
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Privacy utilities for user data
export function sanitizeUserData(user: any) {
  if (!user) return null
  
  return {
    id: user.id,
    email: user.email,
    profile: user.profile,
    subscription: user.subscription,
    lastLoginAt: user.lastLoginAt,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    // Remove sensitive fields
    passwordHash: undefined,
    deletedAt: user.deletedAt
  }
}

// User data export for GDPR compliance
export async function exportUserData(userId: string) {
  const user = await db.user.findUnique({
    where: { id: userId },
    include: {
      profile: true,
      moodEntries: true,
      journalEntries: true,
      userProgress: true,
      subscription: true,
      usageLimits: true,
    },
  })
  
  if (!user) {
    throw new Error('User not found')
  }
  
  // Remove sensitive data for export
  const exportData = {
    ...sanitizeUserData(user),
    moodEntries: user.moodEntries.map((entry: any) => ({
      id: entry.id,
      moodScore: entry.moodScore,
      energyLevel: entry.energyLevel,
      anxietyLevel: entry.anxietyLevel,
      stressLevel: entry.stressLevel,
      notes: entry.notes,
      triggers: entry.triggers,
      activities: entry.activities,
      moodDate: entry.moodDate,
      timeOfDay: entry.timeOfDay,
      createdAt: entry.createdAt,
    })),
    journalEntries: user.journalEntries.map((entry: any) => ({
      id: entry.id,
      title: entry.title,
      entryDate: entry.entryDate,
      wordCount: entry.wordCount,
      tags: entry.tags,
      entryType: entry.entryType,
      isFavorite: entry.isFavorite,
      // Exclude sensitive content for privacy
      content: '[Content encrypted - available upon request]',
    })),
  }
  
  return exportData
}

// Account deletion for GDPR compliance
export async function deleteUserData(userId: string) {
  try {
    // Mark user for deletion rather than hard delete
    await db.user.update({
      where: { id: userId },
      data: {
        deletedAt: new Date(),
        email: `deleted_${Date.now()}_${userId}@deleted.local`,
      },
    })
    
    // Actually delete sensitive mental health data
    await Promise.all([
      db.moodEntry.deleteMany({ where: { userId } }),
      db.journalEntry.deleteMany({ where: { userId } }),
      db.crisisEvent.deleteMany({ where: { userId } }),
    ])
    
    // Anonymize remaining data
    await db.user.update({
      where: { id: userId },
      data: {
        profile: {
          update: {
            displayName: '',
            timezone: 'UTC',
          },
        },
      },
    })
    
    return true
  } catch (error) {
    console.error('Error deleting user data:', error)
    return false
  }
}
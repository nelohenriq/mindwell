import { GET, POST } from '@/app/api/journal/route'
import { NextRequest } from 'next/server'

// Mock Prisma client
const mockPrisma = {
  journalEntry: {
    create: jest.fn(),
    findMany: jest.fn(),
    findFirst: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
}

jest.mock('@/lib/prisma', () => ({
  prisma: mockPrisma,
}))

// Mock authentication
jest.mock('@/lib/auth', () => ({
  getCurrentUser: jest.fn(),
}))

describe('Journal API Endpoints', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('GET /api/journal', () => {
    it('returns journal entries for authenticated user', async () => {
      const mockEntries = [
        {
          id: '1',
          title: 'Test Entry 1',
          content: 'Content 1',
          moodScore: 4,
          createdAt: new Date(),
        },
        {
          id: '2',
          title: 'Test Entry 2',
          content: 'Content 2',
          moodScore: 3,
          createdAt: new Date(),
        },
      ]

      // Mock authentication
      const { getCurrentUser } = require('@/lib/auth')
      getCurrentUser.mockResolvedValue({ id: 'user-1' })

      // Mock database query
      mockPrisma.journalEntry.findMany.mockResolvedValue(mockEntries)

      const request = new NextRequest('http://localhost:3000/api/journal')
      
      const response = await GET(request)
      const data = await response.json()

      expect(response.status).toBe(200)
      expect(data).toEqual({ entries: mockEntries })
      expect(mockPrisma.journalEntry.findMany).toHaveBeenCalledWith({
        where: { userId: 'user-1' },
        orderBy: { createdAt: 'desc' },
        take: 50,
      })
    })

    it('returns 401 for unauthenticated user', async () => {
      const { getCurrentUser } = require('@/lib/auth')
      getCurrentUser.mockResolvedValue(null)

      const request = new NextRequest('http://localhost:3000/api/journal')
      
      const response = await GET(request)

      expect(response.status).toBe(401)
    })

    it('handles database errors gracefully', async () => {
      const { getCurrentUser } = require('@/lib/auth')
      getCurrentUser.mockResolvedValue({ id: 'user-1' })

      mockPrisma.journalEntry.findMany.mockRejectedValue(new Error('Database error'))

      const request = new NextRequest('http://localhost:3000/api/journal')
      
      const response = await GET(request)

      expect(response.status).toBe(500)
    })
  })

  describe('POST /api/journal', () => {
    it('creates journal entry with valid data', async () => {
      const { getCurrentUser } = require('@/lib/auth')
      getCurrentUser.mockResolvedValue({ id: 'user-1' })

      const entryData = {
        title: 'New Entry',
        content: 'Test content',
        moodScore: 4,
        energyLevel: 3,
        anxietyLevel: 2,
        stressLevel: 1,
        isEncrypted: true,
      }

      const mockCreatedEntry = {
        id: 'new-entry-1',
        ...entryData,
        userId: 'user-1',
        createdAt: new Date(),
      }

      mockPrisma.journalEntry.create.mockResolvedValue(mockCreatedEntry)

      const request = new NextRequest('http://localhost:3000/api/journal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entryData),
      })

      const response = await POST(request)
      const data = await response.json()

      expect(response.status).toBe(201)
      expect(data.entry).toEqual(mockCreatedEntry)
      expect(mockPrisma.journalEntry.create).toHaveBeenCalledWith({
        data: {
          ...entryData,
          userId: 'user-1',
        },
      })
    })

    it('validates required fields', async () => {
      const { getCurrentUser } = require('@/lib/auth')
      getCurrentUser.mockResolvedValue({ id: 'user-1' })

      const invalidData = {
        title: '', // Empty title
        content: '',
        // Missing moodScore
      }

      const request = new NextRequest('http://localhost:3000/api/journal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(invalidData),
      })

      const response = await POST(request)

      expect(response.status).toBe(400)
    })

    it('handles encryption errors', async () => {
      const { getCurrentUser } = require('@/lib/auth')
      getCurrentUser.mockResolvedValue({ id: 'user-1' })

      // Simulate encryption failure
      mockPrisma.journalEntry.create.mockRejectedValue(
        new Error('Encryption failed')
      )

      const entryData = {
        title: 'Sensitive Entry',
        content: 'This should be encrypted',
        moodScore: 2,
        isEncrypted: true,
      }

      const request = new NextRequest('http://localhost:3000/api/journal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entryData),
      })

      const response = await POST(request)

      expect(response.status).toBe(500)
    })

    it('enforces usage limits for free tier', async () => {
      const { getCurrentUser } = require('@/lib/auth')
      getCurrentUser.mockResolvedValue({ id: 'user-1' })

      // Mock user as free tier with limit reached
      const { getCurrentUser: mockedGetCurrentUser } = require('@/lib/auth')
      mockedGetCurrentUser.mockResolvedValue({
        id: 'user-1',
        subscription: { tier: 'free' },
      })

      // Mock user has reached free tier limit
      mockPrisma.journalEntry.count.mockResolvedValue(5)

      const entryData = {
        title: 'New Entry',
        content: 'Test content',
        moodScore: 4,
      }

      const request = new NextRequest('http://localhost:3000/api/journal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entryData),
      })

      const response = await POST(request)

      expect(response.status).toBe(403)
      const data = await response.json()
      expect(data.error).toContain('subscription')
    })
  })

  describe('Rate Limiting', () => {
    it('enforces rate limits for journal creation', async () => {
      const { getCurrentUser } = require('@/lib/auth')
      getCurrentUser.mockResolvedValue({ id: 'user-1' })

      // Simulate rate limit exceeded
      global.fetch = jest.fn().mockResolvedValueOnce(
        new Response(JSON.stringify({ success: true }), { status: 200 })
      )

      // Mock Redis to return rate limit exceeded
      const { redis } = require('@/lib/redis')
      redis.get.mockResolvedValue('10') // User has made 10 requests already

      const entryData = {
        title: 'New Entry',
        content: 'Test content',
        moodScore: 4,
      }

      const request = new NextRequest('http://localhost:3000/api/journal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entryData),
      })

      const response = await POST(request)

      expect(response.status).toBe(429)
      expect(response.headers.get('Retry-After')).toBe('60')
    })
  })
})
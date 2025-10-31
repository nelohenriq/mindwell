import { NextRequest, NextResponse } from 'next/server'
import { db, prisma } from '@/lib/db'
import { authOptions, checkRateLimit, validateEmail, validatePasswordStrength } from '@/lib/auth'
import { EncryptionService } from '@/lib/encryption'
import bcrypt from 'bcryptjs'
import crypto from 'crypto'

export async function POST(request: NextRequest) {
  try {
    const { email, password, displayName } = await request.json()

    // Validation
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    if (!validateEmail(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    const passwordValidation = validatePasswordStrength(password)
    if (!passwordValidation.isValid) {
      return NextResponse.json(
        { 
          error: 'Password does not meet requirements',
          strength: passwordValidation.strength,
          errors: passwordValidation.errors
        },
        { status: 400 }
      )
    }

    // Rate limiting check
    const ip = request.headers.get('x-forwarded-for') || 'unknown'
    const rateLimitKey = `${ip}:${email}`

    const allowed = await checkRateLimit(rateLimitKey, 'signup')
    if (!allowed) {
      return NextResponse.json(
        { error: 'Too many signup attempts. Please try again later.' },
        { status: 429 }
      )
    }

    // Check if user already exists
    const existingUser = await db.getUserByEmail(email)
    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      )
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12)

    // Generate user key for client-side encryption
    const userKey = crypto.randomBytes(32).toString('hex')

    // Create user with encrypted profile data
    const profileData = {
      displayName: displayName || email.split('@')[0],
      timezone: 'UTC',
      locale: 'en'
    }

    // Encrypt sensitive profile data
    const encryptedProfile = await EncryptionService.encryptUserData(profileData, userKey)

    // Create user and related records
    const user = await db.createUser({
      email,
      passwordHash,
      profile: encryptedProfile
    })

    // Store user encryption key securely (in production, this would be more sophisticated)
    // For now, we'll just log it for the demo - in production, this should be handled differently
    console.log(`User ${user.id} encryption key: ${userKey}`)

    // Initialize default coping strategies for new user
    const defaultStrategies = [
      {
        title: 'Deep Breathing Exercise',
        description: 'A simple breathing technique to reduce anxiety and stress',
        category: 'breathing',
        difficulty: 'beginner',
        duration: 5,
        instructions: '1. Sit comfortably with your back straight\n2. Breathe in slowly for 4 counts\n3. Hold your breath for 4 counts\n4. Exhale slowly for 4 counts\n5. Repeat 5-10 times',
        targetMoods: JSON.stringify(['anxiety', 'stress', 'overwhelmed']),
        culturalTags: JSON.stringify(['universal'])
      },
      {
        title: '5-4-3-2-1 Grounding',
        description: 'A mindfulness technique to help you stay present',
        category: 'mindfulness',
        difficulty: 'beginner',
        duration: 3,
        instructions: 'Notice: 5 things you can see, 4 things you can touch, 3 things you can hear, 2 things you can smell, 1 thing you can taste',
        targetMoods: JSON.stringify(['anxiety', 'overwhelm', 'panic']),
        culturalTags: JSON.stringify(['universal'])
      },
      {
        title: 'Progressive Muscle Relaxation',
        description: 'Systematically tense and relax muscle groups',
        category: 'physical',
        difficulty: 'intermediate',
        duration: 15,
        instructions: 'Starting from your toes, tense each muscle group for 5 seconds, then relax for 10 seconds. Work your way up to your head.',
        targetMoods: JSON.stringify(['stress', 'tension', 'anxiety']),
        culturalTags: JSON.stringify(['universal'])
      }
    ]

    // Check if coping strategies exist, create if not
    for (const strategy of defaultStrategies) {
      const existing = await prisma.copingStrategy.findFirst({
        where: { title: strategy.title }
      })

      if (!existing) {
        await prisma.copingStrategy.create({
          data: strategy
        })
      }
    }

    return NextResponse.json(
      {
        message: 'User created successfully',
        user: {
          id: user.id,
          email: user.email,
          profile: {
            displayName: profileData.displayName,
            timezone: profileData.timezone,
            locale: profileData.locale
          }
        },
        // Don't expose sensitive information
        requiresVerification: process.env.NODE_ENV === 'production'
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Signup error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// GET endpoint to check if email is available
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const email = searchParams.get('email')

  if (!email) {
    return NextResponse.json(
      { error: 'Email parameter is required' },
      { status: 400 }
    )
  }

  if (!validateEmail(email)) {
    return NextResponse.json(
      { error: 'Invalid email format' },
      { status: 400 }
    )
  }

  const existingUser = await db.getUserByEmail(email)
  
  return NextResponse.json({
    available: !existingUser,
    message: existingUser ? 'Email already in use' : 'Email available'
  })
}
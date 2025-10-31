import { NextRequest, NextResponse } from 'next/server'
import speakeasy from 'speakeasy'
import qrcode from 'qrcode'
import { prisma } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, token } = body

    // Validate action parameter
    if (!action || typeof action !== 'string') {
      return NextResponse.json(
        { error: 'Action is required and must be a string' },
        { status: 400 }
      )
    }

    const validActions = ['enable', 'verify', 'disable']
    if (!validActions.includes(action)) {
      return NextResponse.json(
        { error: `Invalid action. Must be one of: ${validActions.join(', ')}` },
        { status: 400 }
      )
    }

    // Validate token for verify action
    if (action === 'verify') {
      if (!token || typeof token !== 'string' || token.length !== 6) {
        return NextResponse.json(
          { error: 'Token is required for verification and must be a 6-digit string' },
          { status: 400 }
        )
      }
    }

    // For demo purposes, use a fixed user ID
    // In production, this would come from authenticated user session
    const demoUserId = 'user-demo'

    // Ensure user exists
    await prisma.user.upsert({
      where: { id: demoUserId },
      update: {},
      create: {
        id: demoUserId,
        email: 'demo@example.com',
        passwordHash: 'demo-hash'
      }
    })

    if (action === 'enable') {
      // Generate TOTP secret
      const secret = speakeasy.generateSecret({
        name: 'Mental Health App',
        issuer: 'MentalHealthApp',
        length: 32
      })

      // Generate QR code URL
      const qrCodeUrl = speakeasy.otpauthURL({
        secret: secret.ascii,
        label: 'Mental Health App',
        issuer: 'MentalHealthApp',
        encoding: 'ascii'
      })

      // Generate QR code as data URL
      const qrCodeDataUrl = await qrcode.toDataURL(qrCodeUrl)

      // Store the secret in database (encrypted in production)
      // For demo, we'll store it as-is, but in production use encryption
      await prisma.userProfile.upsert({
        where: { userId: demoUserId },
        update: {
          // In production, encrypt the secret before storing
          // For demo purposes, storing as plain text
          mentalHealthGoals: JSON.stringify({
            ...JSON.parse(JSON.stringify({})),
            totpSecret: secret.base32,
            twoFactorEnabled: false // Will be set to true after verification
          })
        },
        create: {
          userId: demoUserId,
          displayName: 'Demo User',
          mentalHealthGoals: JSON.stringify({
            totpSecret: secret.base32,
            twoFactorEnabled: false
          })
        }
      })

      return NextResponse.json({
        success: true,
        message: '2FA setup initiated. Please scan the QR code with your authenticator app.',
        secret: secret.base32,
        qrCodeUrl,
        qrCodeDataUrl
      })

    } else if (action === 'verify') {
      // Verify the TOTP token
      if (!token) {
        return NextResponse.json(
          { error: 'Token is required for verification' },
          { status: 400 }
        )
      }

      // Get user's TOTP secret from database
      const userProfile = await prisma.userProfile.findUnique({
        where: { userId: demoUserId }
      })

      if (!userProfile) {
        return NextResponse.json(
          { error: 'User profile not found' },
          { status: 404 }
        )
      }

      const mentalHealthGoals = typeof userProfile.mentalHealthGoals === 'string'
        ? JSON.parse(userProfile.mentalHealthGoals)
        : userProfile.mentalHealthGoals || {}
      const secret = mentalHealthGoals.totpSecret

      if (!secret) {
        return NextResponse.json(
          { error: '2FA not set up for this user' },
          { status: 400 }
        )
      }

      // Verify the token
      const verified = speakeasy.totp.verify({
        secret: secret,
        encoding: 'base32',
        token: token,
        window: 2 // Allow 2 time windows (30 seconds each) for clock skew
      })

      if (verified) {
        // Enable 2FA for the user
        mentalHealthGoals.twoFactorEnabled = true
        await prisma.userProfile.update({
          where: { userId: demoUserId },
          data: {
            mentalHealthGoals: JSON.stringify(mentalHealthGoals)
          }
        })

        return NextResponse.json({
          success: true,
          message: '2FA enabled successfully'
        })
      } else {
        return NextResponse.json(
          { error: 'Invalid token. Please try again.' },
          { status: 400 }
        )
      }

    } else if (action === 'disable') {
      // Get current profile
      const userProfile = await prisma.userProfile.findUnique({
        where: { userId: demoUserId }
      })

      if (userProfile) {
        const mentalHealthGoals = typeof userProfile.mentalHealthGoals === 'string'
          ? JSON.parse(userProfile.mentalHealthGoals)
          : (userProfile.mentalHealthGoals as any) || {}
        // Remove TOTP secret and disable 2FA
        delete mentalHealthGoals.totpSecret
        mentalHealthGoals.twoFactorEnabled = false

        await prisma.userProfile.update({
          where: { userId: demoUserId },
          data: {
            mentalHealthGoals: JSON.stringify(mentalHealthGoals)
          }
        })
      }

      return NextResponse.json({
        success: true,
        message: '2FA disabled successfully'
      })
    }

    return NextResponse.json(
      { error: 'Invalid action' },
      { status: 400 }
    )

  } catch (error) {
    console.error('2FA operation error:', error)
    return NextResponse.json(
      { error: 'Failed to process 2FA request' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    // For demo purposes, use a fixed user ID
    const demoUserId = 'user-demo'

    // Get 2FA status from database
    const userProfile = await prisma.userProfile.findUnique({
      where: { userId: demoUserId },
      select: {
        mentalHealthGoals: true,
        updatedAt: true
      }
    })

    if (!userProfile) {
      return NextResponse.json({
        enabled: false,
        lastUsed: null
      })
    }

    const mentalHealthGoals = typeof userProfile.mentalHealthGoals === 'string'
      ? JSON.parse(userProfile.mentalHealthGoals)
      : (userProfile.mentalHealthGoals as any) || {}

    return NextResponse.json({
      enabled: mentalHealthGoals.twoFactorEnabled || false,
      lastUsed: userProfile.updatedAt.toISOString()
    })

  } catch (error) {
    console.error('2FA status error:', error)
    return NextResponse.json(
      { error: 'Failed to get 2FA status' },
      { status: 500 }
    )
  }
}
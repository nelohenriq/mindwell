import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import crypto from 'crypto'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { aiProviders, selectedProvider, timestamp } = body

    // Validate input
    if (!aiProviders || !Array.isArray(aiProviders)) {
      return NextResponse.json(
        { error: 'aiProviders must be a non-empty array' },
        { status: 400 }
      )
    }

    if (aiProviders.length === 0) {
      return NextResponse.json(
        { error: 'At least one AI provider must be specified' },
        { status: 400 }
      )
    }

    // Validate each provider
    for (const provider of aiProviders) {
      if (!provider || typeof provider !== 'object') {
        return NextResponse.json(
          { error: 'Each provider must be a valid object' },
          { status: 400 }
        )
      }

      if (!provider.id || typeof provider.id !== 'string') {
        return NextResponse.json(
          { error: 'Each provider must have a valid string id' },
          { status: 400 }
        )
      }

      if (provider.apiKey && typeof provider.apiKey !== 'string') {
        return NextResponse.json(
          { error: 'API key must be a string if provided' },
          { status: 400 }
        )
      }

      if (provider.selectedModel && typeof provider.selectedModel !== 'string') {
        return NextResponse.json(
          { error: 'Selected model must be a string if provided' },
          { status: 400 }
        )
      }

      if (provider.enabled !== undefined && typeof provider.enabled !== 'boolean') {
        return NextResponse.json(
          { error: 'Enabled flag must be a boolean if provided' },
          { status: 400 }
        )
      }
    }

    if (selectedProvider && typeof selectedProvider !== 'string') {
      return NextResponse.json(
        { error: 'Selected provider must be a string if provided' },
        { status: 400 }
      )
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

    // Process each AI provider configuration
    const savedConfigurations = []

    for (const provider of aiProviders) {
      // Encrypt API key if provided
      let encryptedApiKey = null
      if (provider.apiKey) {
        const algorithm = 'aes-256-cbc'
        const key = crypto.scryptSync(process.env.ENCRYPTION_KEY || 'default-key-change-in-production', 'salt', 32)
        const iv = crypto.randomBytes(16)
        const cipher = crypto.createCipheriv(algorithm, key, iv)
        let encrypted = cipher.update(provider.apiKey, 'utf8', 'hex')
        encrypted += cipher.final('hex')
        encryptedApiKey = iv.toString('hex') + ':' + encrypted
      }

      // Save or update provider configuration
      const config = await prisma.aIProviderConfiguration.upsert({
        where: {
          userId_providerId: {
            userId: demoUserId,
            providerId: provider.id
          }
        },
        update: {
          ...(encryptedApiKey !== null && { apiKey: encryptedApiKey }),
          selectedModel: provider.selectedModel,
          isEnabled: provider.enabled,
          lastUpdated: new Date()
        },
        create: {
          userId: demoUserId,
          providerId: provider.id,
          apiKey: encryptedApiKey || '',
          selectedModel: provider.selectedModel,
          isEnabled: provider.enabled
        }
      })

      savedConfigurations.push({
        id: config.providerId,
        hasApiKey: !!config.apiKey,
        selectedModel: config.selectedModel,
        enabled: config.isEnabled
      })
    }

    return NextResponse.json({
      success: true,
      message: 'Configuration saved successfully',
      savedAt: new Date().toISOString(),
      savedProviders: savedConfigurations.length,
      configurations: savedConfigurations
    })

  } catch (error) {
    console.error('Save configuration error:', error)
    return NextResponse.json(
      { error: 'Failed to save configuration' },
      { status: 500 }
    )
  }
}

// GET endpoint to retrieve user configurations
export async function GET(request: NextRequest) {
  try {
    // For demo purposes, use a fixed user ID
    const demoUserId = 'user-demo'

    // Fetch all provider configurations for the user
    const configurations = await prisma.aIProviderConfiguration.findMany({
      where: { userId: demoUserId },
      select: {
        providerId: true,
        selectedModel: true,
        isEnabled: true,
        lastUpdated: true
        // Note: API keys are not returned for security reasons
      }
    })

    // Transform to expected format
    const providerConfigs = configurations.map(config => ({
      id: config.providerId,
      selectedModel: config.selectedModel,
      enabled: config.isEnabled,
      hasApiKey: true, // We don't return the actual key, just indicate presence
      lastUpdated: config.lastUpdated.toISOString()
    }))

    return NextResponse.json({
      success: true,
      configurations: providerConfigs
    })

  } catch (error) {
    console.error('Get configuration error:', error)
    return NextResponse.json(
      { error: 'Failed to retrieve configuration' },
      { status: 500 }
    )
  }
}
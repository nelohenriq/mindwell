import { NextRequest, NextResponse } from 'next/server'

interface ModelInfo {
  id: string
  name?: string
  description?: string
}

// Provider-specific API endpoints and model fetching logic
async function testOpenAIConnection(apiKey: string) {
  try {
    const response = await fetch('https://api.openai.com/v1/models', {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`)
    }

    const data = await response.json()
    const models = data.data
      .filter((model: any) => model.id.includes('gpt'))
      .map((model: any) => model.id)
      .sort()

    return models
  } catch (error) {
    throw new Error(`OpenAI connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

async function testAnthropicConnection(apiKey: string) {
  try {
    const response = await fetch('https://api.anthropic.com/v1/models', {
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      }
    })

    if (!response.ok) {
      throw new Error(`Anthropic API error: ${response.status}`)
    }

    const data = await response.json()
    const models = data.data.map((model: any) => model.id).sort()

    return models
  } catch (error) {
    throw new Error(`Anthropic connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

async function testGoogleConnection(apiKey: string) {
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`)

    if (!response.ok) {
      throw new Error(`Google AI API error: ${response.status}`)
    }

    const data = await response.json()
    const models = data.models
      .filter((model: any) => model.name.includes('gemini'))
      .map((model: any) => model.name.replace('models/', ''))
      .sort()

    return models
  } catch (error) {
    throw new Error(`Google AI connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

async function testGroqConnection(apiKey: string) {
  try {
    const response = await fetch('https://api.groq.com/openai/v1/models', {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      throw new Error(`Groq API error: ${response.status}`)
    }

    const data = await response.json()
    const models = data.data.map((model: any) => model.id).sort()

    return models
  } catch (error) {
    throw new Error(`Groq connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

async function testGrokConnection(apiKey: string) {
  try {
    const response = await fetch('https://api.x.ai/v1/models', {
      headers: {
        'Authorization': `Bearer ${apiKey}`
      }
    })

    if (!response.ok) {
      throw new Error(`Grok API error: ${response.status}`)
    }

    const data = await response.json()
    const models = data.map((model: any) => model.id || model.name).sort()

    return models
  } catch (error) {
    throw new Error(`Grok connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

async function testOpenRouterConnection(apiKey: string) {
  try {
    const response = await fetch('https://openrouter.ai/api/v1/models', {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    })

    if (!response.ok) {
      throw new Error(`OpenRouter API error: ${response.status}`)
    }

    const data = await response.json()
    const models = data.data.map((model: any) => model.id).sort()

    return models
  } catch (error) {
    throw new Error(`OpenRouter connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

async function testZAIConnection(apiKey: string) {
  try {
    // Z.AI doesn't have a public API yet, so we'll return an informative error
    // This prevents the use of mock data and forces proper API integration when available
    throw new Error('Z.AI API is not yet publicly available. Please check back later or use another provider.')
  } catch (error) {
    throw new Error(`Z.AI connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { providerId, apiKey } = body

    // Validate required parameters
    if (!providerId || typeof providerId !== 'string') {
      return NextResponse.json(
        { error: 'Provider ID is required and must be a string' },
        { status: 400 }
      )
    }

    if (!apiKey || typeof apiKey !== 'string') {
      return NextResponse.json(
        { error: 'API key is required and must be a string' },
        { status: 400 }
      )
    }

    // Validate API key format (basic length check)
    if (apiKey.length < 10) {
      return NextResponse.json(
        { error: 'API key must be at least 10 characters long' },
        { status: 400 }
      )
    }

    // Validate provider ID
    const validProviders = ['openai', 'anthropic', 'google', 'groq', 'grok', 'openrouter', 'zai']
    if (!validProviders.includes(providerId)) {
      return NextResponse.json(
        { error: `Invalid provider ID. Must be one of: ${validProviders.join(', ')}` },
        { status: 400 }
      )
    }

    let models: string[] = []

    // Test connection and fetch models based on provider
    switch (providerId) {
      case 'openai':
        models = await testOpenAIConnection(apiKey)
        break
      case 'anthropic':
        models = await testAnthropicConnection(apiKey)
        break
      case 'google':
        models = await testGoogleConnection(apiKey)
        break
      case 'groq':
        models = await testGroqConnection(apiKey)
        break
      case 'grok':
        models = await testGrokConnection(apiKey)
        break
      case 'openrouter':
        models = await testOpenRouterConnection(apiKey)
        break
      case 'zai':
        // Z.AI is not yet available, so we throw an error instead of returning mock data
        throw new Error('Z.AI API is not yet publicly available. Please check back later or use another provider.')
      default:
        return NextResponse.json(
          { error: 'Unsupported provider' },
          { status: 400 }
        )
    }

    return NextResponse.json({
      success: true,
      models,
      provider: providerId,
      message: `Successfully connected to ${providerId}. Found ${models.length} models.`
    })

  } catch (error) {
    console.error('Test connection error:', error)

    // Extract meaningful error message
    const errorMessage = error instanceof Error ? error.message : 'Connection failed'

    return NextResponse.json(
      { error: errorMessage },
      { status: 401 }
    )
  }
}
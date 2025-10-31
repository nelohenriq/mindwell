import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { recommendationId, feedback, userId } = body

    if (!recommendationId || !feedback || !userId) {
      return NextResponse.json(
        { error: 'Missing required fields: recommendationId, feedback, userId' },
        { status: 400 }
      )
    }

    // Validate feedback type
    const validFeedback = ['helpful', 'not_helpful', 'not_relevant']
    if (!validFeedback.includes(feedback)) {
      return NextResponse.json(
        { error: 'Invalid feedback type. Must be: helpful, not_helpful, or not_relevant' },
        { status: 400 }
      )
    }

    // In production, this would:
    // 1. Store feedback in database
    // 2. Update recommendation algorithms
    // 3. Adjust future recommendations based on user preferences

    console.log(`AI Feedback received:`, {
      recommendationId,
      feedback,
      userId,
      timestamp: new Date().toISOString()
    })

    return NextResponse.json({
      success: true,
      message: 'Feedback recorded successfully',
      recordedAt: new Date().toISOString()
    })
  } catch (error) {
    console.error('Error processing AI feedback:', error)
    return NextResponse.json(
      { error: 'Failed to process feedback' },
      { status: 500 }
    )
  }
}
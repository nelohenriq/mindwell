import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { fullName, email, phone, location, dateOfBirth, timeZone } = await request.json()

    // Validate input
    if (!fullName || !email) {
      return NextResponse.json(
        { error: 'Full name and email are required' },
        { status: 400 }
      )
    }

    // Mock save operation - in production, this would save to database
    console.log('Saving profile data:', {
      fullName,
      email,
      phone,
      location,
      dateOfBirth,
      timeZone
    })

    // Simulate database save delay
    await new Promise(resolve => setTimeout(resolve, 500))

    return NextResponse.json({
      success: true,
      message: 'Profile saved successfully',
      savedAt: new Date().toISOString()
    })

  } catch (error) {
    console.error('Save profile error:', error)
    return NextResponse.json(
      { error: 'Failed to save profile' },
      { status: 500 }
    )
  }
}
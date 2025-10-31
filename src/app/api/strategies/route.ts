// Coping strategies API - Priority Feature #2
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/lib/auth'
import { db } from '@/lib/db'

// Extended session user type to include id
type ExtendedSessionUser = {
  id: string;
  email?: string | null;
  name?: string | null;
  image?: string | null;
}

export async function GET(request: NextRequest) {
   try {
     const session = await getServerSession(authOptions)

     if (!(session?.user as ExtendedSessionUser)?.id) {
       return NextResponse.json(
         { error: 'Authentication required' },
         { status: 401 }
       )
     }

     const userId = (session!.user as ExtendedSessionUser).id

     const { searchParams } = new URL(request.url)
     const category = searchParams.get('category')
     const difficulty = searchParams.get('difficulty')
     const search = searchParams.get('search')
     const targetMoods = searchParams.get('targetMoods')?.split(',').filter(Boolean)
     const limit = parseInt(searchParams.get('limit') || '20')
     const offset = parseInt(searchParams.get('offset') || '0')

     // Build filters
     const filters: any = {
       isActive: true
     }

     if (category) {
       filters.category = category
     }

     if (difficulty) {
       filters.difficulty = difficulty
     }

     if (targetMoods && targetMoods.length > 0) {
       filters.targetMoods = {
         path: '$',
         array_contains: targetMoods
       }
     }

     if (search) {
       filters.OR = [
         { title: { contains: search, mode: 'insensitive' } },
         { description: { contains: search, mode: 'insensitive' } },
         { instructions: { contains: search, mode: 'insensitive' } }
       ]
     }

     // Get total count for pagination
     const totalCount = await db.copingStrategy.count({
       where: filters
     })

     const strategies = await db.copingStrategy.findMany({
       where: filters,
       orderBy: [
         { title: 'asc' }
       ],
       take: limit,
       skip: offset,
       include: {
         userStrategies: {
           where: {
             userId: userId
           },
           select: {
             timesUsed: true,
             effectiveness: true,
             personalRating: true,
             isFavorite: true,
             isRecommended: true,
             lastUsedAt: true
           }
         }
       }
     })

     // Format response
     const formattedStrategies = strategies.map((strategy: any) => ({
       id: strategy.id,
       title: strategy.title,
       description: strategy.description,
       instructions: strategy.instructions,
       category: strategy.category,
       difficulty: strategy.difficulty,
       duration: strategy.duration,
       targetMoods: strategy.targetMoods ? JSON.parse(strategy.targetMoods) : [],
       culturalTags: strategy.culturalTags ? JSON.parse(strategy.culturalTags) : [],
       userUsage: strategy.userStrategies[0] || null,
       effectiveness: strategy.effectiveness
     }))

     return NextResponse.json({
       strategies: formattedStrategies,
       pagination: {
         total: totalCount,
         hasMore: offset + strategies.length < totalCount
       },
       categories: await getStrategyCategories()
     })

  } catch (error) {
    console.error('Strategies GET error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch coping strategies' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
   try {
     const session = await getServerSession(authOptions)

     if (!(session?.user as ExtendedSessionUser)?.id) {
       return NextResponse.json(
         { error: 'Authentication required' },
         { status: 401 }
       )
     }

     const userId = (session!.user as ExtendedSessionUser).id

    const { strategyId, action, notes, personalRating } = await request.json()

    if (!strategyId || !action) {
      return NextResponse.json(
        { error: 'Strategy ID and action are required' },
        { status: 400 }
      )
    }

    // Verify strategy exists
    const strategy = await db.copingStrategy.findUnique({
      where: { id: strategyId }
    })

    if (!strategy) {
      return NextResponse.json(
        { error: 'Coping strategy not found' },
        { status: 404 }
      )
    }

    // Check if user has this strategy
    let userStrategy = await db.userCopingStrategy.findUnique({
      where: {
        userId_strategyId: {
          userId: userId,
          strategyId: strategyId
        }
      }
    })

    if (!userStrategy && (action === 'use' || action === 'favorite' || action === 'rate')) {
      // Create new user strategy record
      userStrategy = await db.userCopingStrategy.create({
        data: {
          userId: userId,
          strategyId: strategyId,
          timesUsed: 0,
          isFavorite: false,
          isRecommended: false
        }
      })
    }

    switch (action) {
      case 'use':
        await db.userCopingStrategy.update({
          where: {
            userId_strategyId: {
              userId: userId,
              strategyId: strategyId
            }
          },
          data: {
            timesUsed: { increment: 1 },
            lastUsedAt: new Date(),
            notes: notes || null,
            personalRating: personalRating || null
          }
        })
        break

      case 'favorite':
        await db.userCopingStrategy.update({
          where: {
            userId_strategyId: {
              userId: userId,
              strategyId: strategyId
            }
          },
          data: {
            isFavorite: true
          }
        })
        break

      case 'unfavorite':
        await db.userCopingStrategy.update({
          where: {
            userId_strategyId: {
              userId: userId,
              strategyId: strategyId
            }
          },
          data: {
            isFavorite: false
          }
        })
        break

      case 'rate':
        if (!personalRating || personalRating < 1 || personalRating > 5) {
          return NextResponse.json(
            { error: 'Personal rating must be between 1 and 5' },
            { status: 400 }
          )
        }
        await db.userCopingStrategy.update({
          where: {
            userId_strategyId: {
              userId: userId,
              strategyId: strategyId
            }
          },
          data: {
            personalRating,
            notes: notes || null
          }
        })
        break

      case 'recommend':
        // Mark as AI recommended (this would be done by the AI system)
        await db.userCopingStrategy.update({
          where: {
            userId_strategyId: {
              userId: userId,
              strategyId: strategyId
            }
          },
          data: {
            isRecommended: true
          }
        })
        break

      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        )
    }

    return NextResponse.json({
      message: 'Strategy action completed successfully'
    })

  } catch (error) {
    console.error('Strategies POST error:', error)
    return NextResponse.json(
      { error: 'Failed to process strategy action' },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
   try {
     const session = await getServerSession(authOptions)

     if (!(session?.user as ExtendedSessionUser)?.id) {
       return NextResponse.json(
         { error: 'Authentication required' },
         { status: 401 }
       )
     }

     const userId = (session!.user as ExtendedSessionUser).id

    const { id, notes, personalRating } = await request.json()

    if (!id) {
      return NextResponse.json(
        { error: 'User strategy ID is required' },
        { status: 400 }
      )
    }

    // Verify ownership
    const existingStrategy = await db.userCopingStrategy.findUnique({
      where: { id }
    })

    if (!existingStrategy || existingStrategy.userId !== userId) {
      return NextResponse.json(
        { error: 'User strategy not found or unauthorized' },
        { status: 404 }
      )
    }

    const updates: any = {}
    
    if (notes !== undefined) {
      updates.notes = notes || null
    }
    
    if (personalRating !== undefined) {
      if (personalRating < 1 || personalRating > 5) {
        return NextResponse.json(
          { error: 'Personal rating must be between 1 and 5' },
          { status: 400 }
        )
      }
      updates.personalRating = personalRating
    }

    // Update user strategy
    const updatedStrategy = await db.userCopingStrategy.update({
      where: { id },
      data: updates
    })

    return NextResponse.json({
      message: 'User strategy updated successfully',
      strategy: {
        id: updatedStrategy.id,
        personalRating: updatedStrategy.personalRating,
        notes: updatedStrategy.notes
      }
    })

  } catch (error) {
    console.error('Strategies PATCH error:', error)
    return NextResponse.json(
      { error: 'Failed to update user strategy' },
      { status: 500 }
    )
  }
}

// GET user's favorite strategies
export async function DELETE(request: NextRequest) {
   try {
     const session = await getServerSession(authOptions)

     if (!(session?.user as ExtendedSessionUser)?.id) {
       return NextResponse.json(
         { error: 'Authentication required' },
         { status: 401 }
       )
     }

     const userId = (session!.user as ExtendedSessionUser).id

    const { searchParams } = new URL(request.url)
    const strategyId = searchParams.get('strategyId')

    if (!strategyId) {
      return NextResponse.json(
        { error: 'Strategy ID is required' },
        { status: 400 }
      )
    }

    // Verify ownership
    const existingStrategy = await db.userCopingStrategy.findUnique({
      where: {
        userId_strategyId: {
          userId: userId,
          strategyId: strategyId
        }
      }
    })

    if (!existingStrategy) {
      return NextResponse.json(
        { error: 'User strategy not found or unauthorized' },
        { status: 404 }
      )
    }

    // Remove from user's strategies
    await db.userCopingStrategy.delete({
      where: {
        userId_strategyId: {
          userId: userId,
          strategyId: strategyId
        }
      }
    })

    return NextResponse.json({
      message: 'Strategy removed from your collection successfully'
    })

  } catch (error) {
    console.error('Strategies DELETE error:', error)
    return NextResponse.json(
      { error: 'Failed to remove strategy' },
      { status: 500 }
    )
  }
}

// Helper function to get strategy categories
async function getStrategyCategories() {
   const strategies = await db.copingStrategy.findMany({
     where: { isActive: true },
     select: { category: true }
   })

   const categoryCount: Record<string, number> = {}
   strategies.forEach((strategy: { category: string | null }) => {
     if (strategy.category) {
       categoryCount[strategy.category] = (categoryCount[strategy.category] || 0) + 1
     }
   })

   return Object.entries(categoryCount)
     .map(([category, count]) => ({ category, count }))
     .sort((a, b) => b.count - a.count)
 }

// Note: GET_FAVORITES function removed as it's not a valid Next.js route export
// Favorites can be accessed via GET with appropriate query parameters
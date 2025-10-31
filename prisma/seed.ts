import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Create demo user
  const demoUser = await prisma.user.upsert({
    where: { id: 'user-demo' },
    update: {},
    create: {
      id: 'user-demo',
      email: 'demo@example.com',
      passwordHash: '$2a$10$E2G7pmiorgfn.H0GNijYueL7KQbSvo9CIN0./6kZas32hgrenFfue'
    }
  })

  console.log('✅ Demo user created')

  // Create initial coping strategies
  const strategies = [
    {
      title: '4-7-8 Breathing',
      description: 'A simple breathing technique to reduce anxiety and promote relaxation',
      category: 'breathing',
      duration: 4,
      difficulty: 'beginner',
      instructions: JSON.stringify([
        'Inhale quietly through your nose for 4 seconds',
        'Hold your breath for 7 seconds',
        'Exhale completely through your mouth for 8 seconds',
        'Repeat 4 times or until you feel calm'
      ]),
      targetMoods: JSON.stringify(['anxiety', 'stress', 'panic']),
      effectiveness: 92
    },
    {
      title: 'Body Scan Meditation',
      description: 'A mindfulness practice to connect with your body and release tension',
      category: 'mindfulness',
      duration: 10,
      difficulty: 'intermediate',
      instructions: JSON.stringify([
        'Lie down or sit comfortably',
        'Close your eyes and take a deep breath',
        'Slowly scan your body from toes to head',
        'Notice any tension and consciously release it',
        'Spend 1-2 minutes on each body part'
      ]),
      targetMoods: JSON.stringify(['tension', 'stress', 'anxiety']),
      effectiveness: 88
    },
    {
      title: 'Gratitude Practice',
      description: 'Focus on positive aspects of your life to improve mood and outlook',
      category: 'cognitive',
      duration: 5,
      difficulty: 'beginner',
      instructions: JSON.stringify([
        'Think of 3 things you are grateful for today',
        'Write them down or say them out loud',
        'Focus on why you are grateful for each one',
        'Notice how this changes your mood'
      ]),
      targetMoods: JSON.stringify(['depression', 'low_mood', 'negativity']),
      effectiveness: 85
    },
    {
      title: '5-4-3-2-1 Grounding',
      description: 'A grounding technique to help you stay present during anxiety episodes',
      category: 'mindfulness',
      duration: 5,
      difficulty: 'beginner',
      instructions: JSON.stringify([
        'Name 5 things you can see around you',
        'Name 4 things you can touch',
        'Name 3 things you can hear',
        'Name 2 things you can smell',
        'Name 1 thing you can taste'
      ]),
      targetMoods: JSON.stringify(['anxiety', 'panic', 'dissociation']),
      effectiveness: 90
    },
    {
      title: 'Cognitive Restructuring',
      description: 'Challenge and reframe negative thought patterns',
      category: 'cognitive',
      duration: 15,
      difficulty: 'advanced',
      instructions: JSON.stringify([
        'Identify a negative thought you\'re having',
        'Ask yourself: "What evidence supports this thought?"',
        'Ask yourself: "What evidence contradicts this thought?"',
        'Create a more balanced, realistic thought',
        'Practice replacing the negative thought with the balanced one'
      ]),
      targetMoods: JSON.stringify(['depression', 'anxiety', 'negative_thinking']),
      effectiveness: 87
    }
  ]

  for (const strategy of strategies) {
    await prisma.copingStrategy.create({
      data: strategy
    })
  }

  console.log('✅ Coping strategies seeded successfully')

  // Create sample journal entries
  const journalEntries = [
    {
      userId: demoUser.id,
      title: 'Reflecting on today\'s challenges',
      content: 'Today was quite challenging. I had a lot on my plate at work and felt overwhelmed at times. However, I managed to complete my tasks and even had a productive conversation with my manager about workload management. I\'m learning to set better boundaries and prioritize self-care.',
      moodScore: 3,
      tags: JSON.stringify(['work', 'stress', 'productivity']),
      entryType: 'freeform',
      isFavorite: false,
      isEncrypted: false,
      entryDate: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
    },
    {
      userId: demoUser.id,
      title: 'Grateful for small moments',
      content: 'This morning I took a moment to appreciate the sunrise. It\'s amazing how something so simple can bring such peace. I\'m working on being more present and noticing the beauty in everyday moments. My morning coffee tasted particularly good today.',
      moodScore: 4,
      tags: JSON.stringify(['gratitude', 'mindfulness', 'peace']),
      entryType: 'freeform',
      isFavorite: true,
      isEncrypted: false,
      entryDate: new Date(Date.now() - 24 * 60 * 60 * 1000) // Yesterday
    },
    {
      userId: demoUser.id,
      title: 'Anxiety about upcoming presentation',
      content: 'I have a big presentation coming up at work next week. I\'m feeling anxious about it, even though I know I\'m well-prepared. I\'ve been practicing deep breathing exercises and positive visualization. Remembering that I\'ve successfully presented many times before helps.',
      moodScore: 2,
      tags: JSON.stringify(['anxiety', 'work', 'presentation']),
      entryType: 'freeform',
      isFavorite: false,
      isEncrypted: true,
      entryDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) // 3 days ago
    }
  ]

  for (const entry of journalEntries) {
    await prisma.journalEntry.create({
      data: entry
    })
  }

  console.log('✅ Journal entries seeded successfully')
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
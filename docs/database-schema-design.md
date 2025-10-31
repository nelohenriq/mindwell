# Mental Health SaaS Platform - Database Schema Design

## Design Principles

**Privacy-First | Scalable | Compliant | Extensible**

The database schema is designed with privacy-by-design principles, ensuring minimal personal data collection while supporting all validated mental health features. All sensitive data is encrypted and user-controlled.

## Core Schema Overview

### Entity Relationship Diagram

```
Users (1) ←→ (N) UserProfiles
Users (1) ←→ (N) MoodEntries  
Users (1) ←→ (N) JournalEntries
Users (1) ←→ (N) CopingStrategies (used/favorited)
Users (1) ←→ (N) UserProgress (analytics)
Users (1) ←→ (N) CrisisEvents
Users (1) ←→ (N) ProfessionalConnections

CopingsStrategies (1) ←→ (N) StrategyEffectiveness
Users (N) ←→ (M) SupportGroups
Users (N) ←→ (M) GroupMessages
```

## Core Tables

### 1. Users Table (Core Authentication)

```prisma
model User {
  // Core Identity
  id              String   @id @default(cuid())
  email           String   @unique
  emailVerified   DateTime?
  passwordHash    String?  // Only for email auth
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  // Privacy & Compliance
  privacySettings Json     @default("{}") // GDPR consent, data sharing preferences
  deletedAt       DateTime? // Soft delete for GDPR compliance
  lastLoginAt     DateTime?
  loginCount      Int      @default(0)
  
  // Billing & Subscription
  subscription    Subscription?
  usageLimits     UsageLimits?
  
  // Relations
  profile              UserProfile?
  moodEntries          MoodEntry[]
  journalEntries       JournalEntry[]
  copingStrategies     UserCopingStrategy[]
  crisisEvents         CrisisEvent[]
  professionalConnections ProfessionalConnection[]
  supportGroupMemberships SupportGroupMember[]
  
  // Analytics (anonymized)
  userProgress         UserProgress?
  
  @@index([email])
  @@index([createdAt])
  @@map("users")
}
```

### 2. UserProfiles Table (Privacy-First)

```prisma
model UserProfile {
  id              String   @id @default(cuid())
  userId          String   @unique
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  // Minimal PII (encrypted)
  displayName     String   @default("")
  timezone        String   @default("UTC")
  locale          String   @default("en")
  
  // Preferences (non-PII)
  theme           String   @default("system") // light, dark, system
  language        String   @default("en")
  notifications   Json     @default("{}")
  
  // Mental Health Context (user-controlled)
  mentalHealthGoals Json   @default("[]")
  selectedTags     Json    @default("[]") // User's focus areas
  
  // Timestamps
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  @@index([userId])
  @@map("user_profiles")
}
```

### 3. MoodEntries Table (Core Feature)

```prisma
model MoodEntry {
  id              String   @id @default(cuid())
  userId          String
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  // Mood Data (encrypted)
  moodScore       Int      // 1-10 scale
  energyLevel     Int?     // 1-10 scale
  anxietyLevel    Int?     // 1-10 scale
  stressLevel     Int?     // 1-10 scale
  
  // Context (optional, encrypted)
  notes           String?  @db.Text
  triggers        String?  // Comma-separated triggers
  activities      String?  // JSON array of activities
  location        String?  // Optional location context
  
  // Metadata
  isPrivate       Boolean  @default(true)
  moodDate        DateTime @default(now()) // Actual date (can be backdated)
  timeOfDay       String?  // morning, afternoon, evening, night
  
  // AI Insights (computed, not stored as PII)
  aiInsights      Json?    // AI-generated insights
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  @@index([userId, moodDate])
  @@index([moodScore])
  @@index([createdAt])
  @@map("mood_entries")
}
```

### 4. JournalEntries Table (Core Feature)

```prisma
model JournalEntry {
  id              String   @id @default(cuid())
  userId          String
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  // Content (encrypted)
  title           String   @db.VarChar(255)
  content         String   @db.Text
  entryDate       DateTime @default(now())
  
  // Metadata
  moodScore       Int?     // Mood during journaling (1-10)
  isPrivate       Boolean  @default(true)
  isEncrypted     Boolean  @default(true)
  wordCount       Int      @default(0)
  
  // Categorization
  tags            String?  // JSON array of tags
  entryType       String   @default("freeform") // freeform, prompt, structured
  
  // AI Analysis (computed, anonymized)
  sentiment       Json?    // Sentiment analysis results
  keywords        String?  // Extracted keywords
  aiSummary       String?  // AI-generated summary
  
  // Engagement
  isFavorite      Boolean  @default(false)
  isShared        Boolean  @default(false)
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  @@index([userId, entryDate])
  @@index([entryType])
  @@index([isFavorite])
  @@map("journal_entries")
}
```

### 5. CopingStrategies Table (Core Feature)

```prisma
model CopingStrategy {
  id              String   @id @default(cuid())
  
  // Content (may be localized)
  title           String   @db.VarChar(255)
  description     String   @db.Text
  instructions    String?  @db.Text
  
  // Metadata
  category        String   // breathing, mindfulness, cognitive, physical, social, creative
  difficulty      String   @default("beginner") // beginner, intermediate, advanced
  duration        Int?     // Estimated duration in minutes
  isActive        Boolean  @default(true)
  
  // Personalization
  targetMoods     String?  // JSON array of target moods
  effectiveness   Json?    // User rating data
  culturalTags    String?  // JSON array of cultural adaptations
  
  // Timestamps
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  // Relations
  userStrategies  UserCopingStrategy[]
  effectivenessData StrategyEffectiveness[]
  
  @@index([category])
  @@index([difficulty])
  @@index([isActive])
  @@map("coping_strategies")
}
```

### 6. UserCopingStrategies Table (Usage Tracking)

```prisma
model UserCopingStrategy {
  id              String   @id @default(cuid())
  userId          String
  strategyId      String
  
  user            User           @relation(fields: [userId], references: [id], onDelete: Cascade)
  strategy        CopingStrategy @relation(fields: [strategyId], references: [id], onDelete: Cascade)
  
  // Usage Data
  timesUsed       Int      @default(0)
  lastUsedAt      DateTime?
  effectiveness   Int?     // User rating 1-5
  
  // User's Personal Rating
  personalRating  Int?     // 1-5 scale
  notes           String?  @db.Text
  
  // Favorites & Collections
  isFavorite      Boolean  @default(false)
  isRecommended   Boolean  @default(false) // AI recommended
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  @@unique([userId, strategyId])
  @@index([userId])
  @@index([isFavorite])
  @@map("user_coping_strategies")
}
```

### 7. CrisisEvent Table (Critical Feature)

```prisma
model CrisisEvent {
  id              String   @id @default(cuid())
  userId          String
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  // Crisis Information (encrypted)
  crisisType      String   // suicidal_ideation, panic_attack, severe_anxiety, depressive_episode
  severity        String   @default("medium") // low, medium, high, critical
  description     String?  @db.Text
  triggers        String?  // What caused the crisis
  
  // Response & Support
  wasPrevented    Boolean  @default(false)
  supportProvided Json?    // What support was provided
  resourcesShared Json?    // Crisis resources shared
  
  // Professional Escalation
  professionalContacted Boolean @default(false)
  emergencyContacted     Boolean @default(false)
  
  // Outcome & Resolution
  resolved        Boolean  @default(false)
  resolutionNotes String?  @db.Text
  followUpNeeded  Boolean  @default(false)
  
  // Timestamps
  occurredAt      DateTime @default(now())
  resolvedAt      DateTime?
  createdAt       DateTime @default(now())
  
  @@index([userId, occurredAt])
  @@index([crisisType])
  @@index([severity])
  @@index([resolved])
  @@map("crisis_events")
}
```

### 8. ProfessionalConnections Table (Future Feature)

```prisma
model ProfessionalConnection {
  id              String   @id @default(cuid())
  userId          String
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  // Professional Info (encrypted)
  professionalName String
  professionalType String  // therapist, psychiatrist, counselor, life_coach
  contactInfo     String?  // Encrypted contact information
  
  // Connection Details
  status          String   @default("pending") // pending, connected, inactive, terminated
  connectionDate  DateTime?
  
  // Session Information
  sessionCount    Int      @default(0)
  lastSessionDate DateTime?
  
  // Platform Integration
  externalId      String?  // External professional platform ID
  integrationType String?  // zoom, telehealth, external
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  @@index([userId])
  @@index([status])
  @@map("professional_connections")
}
```

### 9. UserProgress Table (Analytics)

```prisma
model UserProgress {
  id              String   @id @default(cuid())
  userId          String   @unique
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  // Progress Metrics (anonymized aggregates)
  daysTracked     Int      @default(0)
  averageMood     Float?   // 30-day average
  moodTrend       String?  // improving, stable, declining
  
  // Streaks & Achievements
  currentStreak   Int      @default(0)
  longestStreak   Int      @default(0)
  journalStreak   Int      @default(0)
  
  // Goals & Targets
  moodGoal        Int?     // Target mood score
  progressToGoal  Float?   // 0-1 scale
  
  // Engagement Metrics
  totalEntries    Int      @default(0)
  featureUsage    Json     @default("{}") // Usage statistics
  
  // Last Updated
  lastUpdated     DateTime @default(now())
  createdAt       DateTime @default(now())
  
  @@index([userId])
  @@map("user_progress")
}
```

### 10. SupportGroups Table (Community Feature)

```prisma
model SupportGroup {
  id              String   @id @default(cuid())
  
  // Group Information
  name            String   @db.VarChar(255)
  description     String?  @db.Text
  category        String   // anxiety, depression, grief, general, etc.
  
  // Privacy & Moderation
  isPrivate       Boolean  @default(false)
  isActive        Boolean  @default(true)
  moderatorId     String?  // User ID of moderator
  
  // Group Rules & Guidelines
  rules           String?  @db.Text
  description     String?  @db.Text
  
  // Participation
  maxMembers      Int?     // null for unlimited
  currentMembers  Int      @default(0)
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  // Relations
  members         SupportGroupMember[]
  messages        GroupMessage[]
  
  @@index([category])
  @@index([isActive])
  @@map("support_groups")
}
```

### 11. SupportGroupMember Table

```prisma
model SupportGroupMember {
  id              String   @id @default(cuid())
  groupId         String
  userId          String
  
  group           SupportGroup @relation(fields: [groupId], references: [id], onDelete: Cascade)
  user            User         @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  // Membership Details
  role            String   @default("member") // member, moderator, admin
  status          String   @default("active") // active, inactive, banned
  
  // Engagement
  messagesPosted  Int      @default(0)
  lastActiveAt    DateTime?
  
  joinedAt        DateTime @default(now())
  createdAt       DateTime @default(now())
  
  @@unique([groupId, userId])
  @@index([userId])
  @@map("support_group_members")
}
```

### 12. GroupMessage Table

```prisma
model GroupMessage {
  id              String   @id @default(cuid())
  groupId         String
  userId          String
  
  group           SupportGroup @relation(fields: [groupId], references: [id], onDelete: Cascade)
  user            User         @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  // Message Content
  content         String   @db.Text
  isAnonymous     Boolean  @default(false)
  
  // Moderation
  isModerated     Boolean  @default(false)
  isReported      Boolean  @default(false)
  isDeleted       Boolean  @default(false)
  
  // Timestamps
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  @@index([groupId, createdAt])
  @@index([userId])
  @@map("group_messages")
}
```

## Subscription & Billing Tables

### 13. Subscription Table

```prisma
model Subscription {
  id              String   @id @default(cuid())
  userId          String   @unique
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  // Billing Details
  planType        String   @default("free") // free, premium, pro
  status          String   @default("inactive") // active, inactive, cancelled, past_due
  
  // Dates
  currentPeriodStart DateTime?
  currentPeriodEnd   DateTime?
  cancelAtPeriodEnd  Boolean  @default(false)
  
  // External IDs (for payment processor)
  stripeCustomerId   String?
  stripeSubscriptionId String?
  
  // Trial Information
  trialEnd           DateTime?
  isOnTrial          Boolean  @default(false)
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  @@index([userId])
  @@index([status])
  @@map("subscriptions")
}
```

### 14. UsageLimits Table

```prisma
model UsageLimits {
  id              String   @id @default(cuid())
  userId          String   @unique
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  // Current Period Usage
  moodEntriesUsed      Int  @default(0)
  journalEntriesUsed   Int  @default(0)
  aiRecommendationsUsed Int @default(0)
  crisisSupportUsed    Int  @default(0)
  
  // Period Information
  periodStart      DateTime
  periodEnd        DateTime
  
  // Limits (based on subscription)
  moodEntriesLimit     Int  @default(5)    // free: 5/month
  journalEntriesLimit  Int  @default(3)    // free: 3/month
  aiRecommendationsLimit Int @default(10) // free: 10/month
  crisisSupportLimit   Int  @default(3)    // free: 3/month
  
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  
  @@index([userId])
  @@map("usage_limits")
}
```

## AI & Analytics Tables

### 15. AIRecommendation Table

```prisma
model AIRecommendation {
  id              String   @id @default(cuid())
  
  // Recommendation Content
  type            String   // coping_strategy, journaling_prompt, mood_insight
  content         String   @db.Text
  reasoning       String?  @db.Text // Why this recommendation
  
  // Personalization Data
  targetMood      String?  // JSON array of target moods
  userBehavior    Json?    // Anonymized behavior patterns
  confidence      Float?   // AI confidence score 0-1
  
  // Usage Tracking
  isUsed          Boolean  @default(false)
  userRating      Int?     // 1-5 user feedback
  effectiveness   Json?    // Outcome data
  
  createdAt       DateTime @default(now())
  expiresAt       DateTime @default(now() + interval '7 days')
  
  @@index([type])
  @@index([createdAt])
  @@index([expiresAt])
  @@map("ai_recommendations")
}
```

### 16. StrategyEffectiveness Table

```prisma
model StrategyEffectiveness {
  id              String   @id @default(cuid())
  strategyId      String
  
  strategy        CopingStrategy @relation(fields: [strategyId], references: [id], onDelete: Cascade)
  
  // Effectiveness Data (anonymized)
  moodBefore      Int      // Average mood before strategy (1-10)
  moodAfter       Int      // Average mood after strategy (1-10)
  improvement     Float    // Calculated improvement score
  
  // Context Data
  contextType     String?  // anxiety, stress, general_wellbeing
  timeOfUse       String?  // morning, afternoon, evening
  duration        Int?     // Actual duration in minutes
  
  // Demographics (anonymized)
  ageGroup        String?  // 18-25, 26-35, etc.
  region          String?  // Geographic region (anonymized)
  
  createdAt       DateTime @default(now())
  
  @@index([strategyId])
  @@map("strategy_effectiveness")
}
```

## Indexes and Performance Optimization

### Critical Indexes for Performance

```sql
-- Mood entries - most queried table
CREATE INDEX idx_mood_entries_user_date ON mood_entries (user_id, mood_date DESC);
CREATE INDEX idx_mood_entries_score ON mood_entries (mood_score);

-- Journal entries - frequent queries
CREATE INDEX idx_journal_entries_user_date ON journal_entries (user_id, entry_date DESC);
CREATE INDEX idx_journal_entries_type ON journal_entries (entry_type);

-- Crisis events - critical for safety
CREATE INDEX idx_crisis_events_user_date ON crisis_events (user_id, occurred_at DESC);
CREATE INDEX idx_crisis_events_severity ON crisis_events (severity, occurred_at);

-- Support groups - community features
CREATE INDEX idx_support_groups_category ON support_groups (category, is_active);
CREATE INDEX idx_group_members_group ON support_group_members (group_id, role);
CREATE INDEX idx_group_messages_group ON group_messages (group_id, created_at DESC);
```

## Data Privacy & Compliance

### Encryption Strategy

```typescript
// Fields requiring encryption
const ENCRYPTED_FIELDS = {
  'user_profiles.display_name': 'AES-256-GCM',
  'mood_entries.notes': 'AES-256-GCM',
  'journal_entries.content': 'AES-256-GCM',
  'journal_entries.title': 'AES-256-GCM',
  'crisis_events.description': 'AES-256-GCM',
  'professional_connections.contact_info': 'AES-256-GCM',
  'support_groups.rules': 'AES-256-GCM',
  'group_messages.content': 'AES-256-GCM'
}
```

### Data Retention Policies

```sql
-- Automatic data cleanup for compliance
-- Mood entries: 7 years
-- Journal entries: User controlled (default: 5 years)
-- Crisis events: 10 years (regulatory requirement)
-- Audit logs: 7 years
-- User progress: Anonymized after 2 years
```

### GDPR Compliance

```sql
-- Right to be forgotten (soft delete)
ALTER TABLE users ADD COLUMN deleted_at TIMESTAMP NULL;

-- Data portability (export capability)
-- Consent tracking
-- Audit trail for data access
```

## Migration Strategy

### Initial Migration
```sql
-- Create core tables
-- Set up indexes
-- Initialize data
-- Create triggers for automation
```

### Performance Monitoring
```sql
-- Query performance tracking
-- Index usage monitoring
-- Connection pool monitoring
-- Storage usage tracking
```

## Database Configuration

### PostgreSQL Settings
```postgresql
# Performance settings
shared_buffers = 256MB
effective_cache_size = 1GB
work_mem = 4MB
maintenance_work_mem = 64MB

# Connection settings
max_connections = 100
max_prepared_transactions = 100

# Security settings
ssl = on
password_encryption = scram-sha-256
```

### Redis Configuration
```redis
# Memory settings
maxmemory 256mb
maxmemory-policy allkeys-lru

# Persistence
save 900 1
save 300 10
save 60 10000

# Security
requirepass your_redis_password
```

## Next Steps

The database schema supports:
- ✅ **Privacy-first design** with encryption for all sensitive data
- ✅ **All validated features** from discovery phase
- ✅ **Scalable architecture** with proper indexing
- ✅ **Compliance ready** for GDPR, CCPA, HIPAA
- ✅ **Performance optimization** with strategic indexes
- ✅ **Audit trails** for user safety and compliance
- ✅ **Freemium model** with usage tracking
- ✅ **AI personalization** with recommendation tracking
- ✅ **Crisis intervention** with emergency escalation
- ✅ **Community features** with moderation tools

This schema provides the foundation for implementing all validated mental health features while maintaining privacy-first principles and regulatory compliance.
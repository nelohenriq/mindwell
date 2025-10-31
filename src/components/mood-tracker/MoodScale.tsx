'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { PrivacyIndicator } from '@/components/privacy/PrivacyIndicator'
import { Heart, Zap, Brain, Shield, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface MoodEntry {
  id?: string
  moodScore: number
  energyLevel?: number
  anxietyLevel?: number
  stressLevel?: number
  notes?: string
  triggers?: string
  activities?: string[]
  location?: string
  timeOfDay?: 'morning' | 'afternoon' | 'evening' | 'night'
  moodDate?: Date
  createdAt?: Date
}

export interface MoodScaleProps {
  onMoodSubmit: (moodData: MoodEntry) => Promise<void>
  isLoading?: boolean
  currentMood?: MoodEntry
  className?: string
  showPrivacy?: boolean
}

const moodLevels = [
  {
    value: 1,
    label: 'Very Low',
    description: 'Feeling down, struggling',
    color: 'mood-1',
    icon: Heart,
    emoji: '😢'
  },
  {
    value: 2,
    label: 'Low',
    description: 'Not feeling great',
    color: 'mood-2',
    icon: Brain,
    emoji: '😔'
  },
  {
    value: 3,
    label: 'Neutral',
    description: 'Feeling okay',
    color: 'mood-3',
    icon: Shield,
    emoji: '😐'
  },
  {
    value: 4,
    label: 'Good',
    description: 'Feeling positive',
    color: 'mood-4',
    icon: Zap,
    emoji: '😊'
  },
  {
    value: 5,
    label: 'Very Good',
    description: 'Feeling great',
    color: 'mood-5',
    icon: Sun,
    emoji: '😄'
  }
]

export function MoodScale({ 
  onMoodSubmit, 
  isLoading = false, 
  currentMood,
  className,
  showPrivacy = true 
}: MoodScaleProps) {
  const [selectedMood, setSelectedMood] = useState<number>(currentMood?.moodScore || 0)
  const [energyLevel, setEnergyLevel] = useState<number>(currentMood?.energyLevel || 0)
  const [anxietyLevel, setAnxietyLevel] = useState<number>(currentMood?.anxietyLevel || 0)
  const [stressLevel, setStressLevel] = useState<number>(currentMood?.stressLevel || 0)
  const [notes, setNotes] = useState<string>(currentMood?.notes || '')
  const [triggers, setTriggers] = useState<string>(currentMood?.triggers || '')
  const [timeOfDay, setTimeOfDay] = useState<string>(currentMood?.timeOfDay || '')
  const [isExpanded, setIsExpanded] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (selectedMood === 0) {
      return
    }

    const moodData: MoodEntry = {
      moodScore: selectedMood,
      energyLevel: energyLevel > 0 ? energyLevel : undefined,
      anxietyLevel: anxietyLevel > 0 ? anxietyLevel : undefined,
      stressLevel: stressLevel > 0 ? stressLevel : undefined,
      notes: notes.trim() || undefined,
      triggers: triggers.trim() || undefined,
      timeOfDay: timeOfDay as any || undefined,
      moodDate: new Date()
    }

    try {
      await onMoodSubmit(moodData)
      
      // Reset form after successful submission
      setSelectedMood(0)
      setEnergyLevel(0)
      setAnxietyLevel(0)
      setStressLevel(0)
      setNotes('')
      setTriggers('')
      setTimeOfDay('')
      setIsExpanded(false)
    } catch (error) {
      console.error('Failed to submit mood:', error)
    }
  }

  const getTimeOfDayIcon = (time: string) => {
    switch (time) {
      case 'morning': return '🌅'
      case 'afternoon': return '☀️'
      case 'evening': return '🌇'
      case 'night': return '🌙'
      default: return '⏰'
    }
  }

  return (
    <Card className={cn("p-6 space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">How are you feeling?</h3>
          <p className="text-sm text-muted-foreground">
            Take a moment to check in with yourself
          </p>
        </div>
        {showPrivacy && <PrivacyIndicator type="local" />}
      </div>

      {/* Main Mood Scale */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <Label className="text-sm font-medium">Your mood right now</Label>
          <div className="mood-scale">
            {moodLevels.map((level) => {
              const IconComponent = level.icon
              return (
                <button
                  key={level.value}
                  type="button"
                  onClick={() => setSelectedMood(level.value)}
                  className={cn(
                    "mood-button",
                    selectedMood === level.value && "active",
                    !isExpanded && "col-span-1"
                  )}
                  aria-label={`${level.label} - ${level.description}`}
                >
                  <div className="flex flex-col items-center space-y-2">
                    <span className="text-lg">{level.emoji}</span>
                    <IconComponent className={cn("h-4 w-4", `text-${level.color}`)} />
                    <div className="text-center">
                      <div className="text-xs font-medium">{level.label}</div>
                      <div className="text-xs text-muted-foreground">{level.description}</div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Additional Details (Expandable) */}
        <div className="space-y-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full"
          >
            {isExpanded ? 'Show Less' : 'Add More Details'}
          </Button>

          {isExpanded && (
            <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
              {/* Time of Day */}
              <div className="space-y-2">
                <Label>Time of day</Label>
                <div className="grid grid-cols-4 gap-2">
                  {['morning', 'afternoon', 'evening', 'night'].map((time) => (
                    <Button
                      key={time}
                      type="button"
                      variant={timeOfDay === time ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setTimeOfDay(time)}
                      className="text-xs"
                    >
                      {getTimeOfDayIcon(time)} {time}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Energy Level */}
              <div className="space-y-2">
                <Label>Energy level (optional)</Label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <Button
                      key={level}
                      type="button"
                      variant={energyLevel === level ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setEnergyLevel(level)}
                      className="flex-1"
                    >
                      {level}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Anxiety Level */}
              <div className="space-y-2">
                <Label>Anxiety level (optional)</Label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <Button
                      key={level}
                      type="button"
                      variant={anxietyLevel === level ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setAnxietyLevel(level)}
                      className="flex-1"
                    >
                      {level}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Stress Level */}
              <div className="space-y-2">
                <Label>Stress level (optional)</Label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <Button
                      key={level}
                      type="button"
                      variant={stressLevel === level ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setStressLevel(level)}
                      className="flex-1"
                    >
                      {level}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <Label htmlFor="notes">Additional thoughts (optional)</Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="How are you feeling? What's on your mind?"
                  className="min-h-[80px] privacy-field-textarea"
                  maxLength={500}
                />
                <div className="text-xs text-muted-foreground">
                  {notes.length}/500 characters
                </div>
              </div>

              {/* Triggers */}
              <div className="space-y-2">
                <Label htmlFor="triggers">Any triggers or context? (optional)</Label>
                <Textarea
                  id="triggers"
                  value={triggers}
                  onChange={(e) => setTriggers(e.target.value)}
                  placeholder="What might be influencing your mood?"
                  className="min-h-[60px] privacy-field-textarea"
                  maxLength={200}
                />
                <div className="text-xs text-muted-foreground">
                  {triggers.length}/200 characters
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={selectedMood === 0 || isLoading}
          className="w-full"
          size="lg"
        >
          {isLoading ? (
            <>
              <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
              Saving...
            </>
          ) : (
            'Save Mood Entry'
          )}
        </Button>

        {/* Privacy Notice */}
        {showPrivacy && (
          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            <Shield className="h-3 w-3" />
            <span>Your data is encrypted and stored securely. You have full control.</span>
          </div>
        )}

        {/* Crisis Resources */}
        {selectedMood <= 2 && (
          <div className="rounded-lg border border-destructive/20 bg-destructive/5 p-4">
            <div className="flex items-start space-x-3">
              <Heart className="h-5 w-5 text-destructive mt-0.5" />
              <div className="flex-1 space-y-2">
                <h4 className="text-sm font-medium text-destructive">
                  You don't have to face this alone
                </h4>
                <p className="text-xs text-muted-foreground">
                  If you're struggling, there are people who want to help.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">
                    📞 Crisis Text Line: 741741
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    📞 Suicide Prevention: 988
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        )}
      </form>
    </Card>
  )
}
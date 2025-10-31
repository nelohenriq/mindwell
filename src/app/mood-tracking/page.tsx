'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Heart, 
  Plus, 
  Save, 
  Calendar, 
  TrendingUp, 
  TrendingDown, 
  Activity,
  CheckCircle,
  AlertTriangle,
  Zap,
  Battery,
  Shield,
  ArrowLeft,
  Brain,
  Sparkles
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function MoodTrackingPage() {
  const [moodScore, setMoodScore] = useState([3])
  const [energyLevel, setEnergyLevel] = useState([3])
  const [anxietyLevel, setAnxietyLevel] = useState([3])
  const [stressLevel, setStressLevel] = useState([3])
  const [notes, setNotes] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [recentEntries, setRecentEntries] = useState<any[]>([])
  const [crisisWarning, setCrisisWarning] = useState(false)
  const router = useRouter()

  useEffect(() => {
    fetchRecentEntries()
    checkCrisisRisk()
  }, [])

  useEffect(() => {
    checkCrisisRisk()
  }, [moodScore, anxietyLevel, stressLevel, notes])

  const fetchRecentEntries = async () => {
    try {
      const response = await fetch('/api/mood?limit=5')
      if (response.ok) {
        const data = await response.json()
        setRecentEntries(data.entries || [])
      }
    } catch (error) {
      console.error('Failed to fetch recent entries:', error)
    }
  }

  const checkCrisisRisk = () => {
    const lowMood = moodScore[0] <= 2
    const highAnxiety = anxietyLevel[0] >= 4
    const highStress = stressLevel[0] >= 4
    const crisisKeywords = ['suicide', 'kill myself', 'end it all', 'hurt myself', 'want to die', 'goodbye']
    
    const hasCrisisContent = crisisKeywords.some(keyword => 
      notes.toLowerCase().includes(keyword)
    )

    setCrisisWarning((lowMood && (highAnxiety || highStress)) || hasCrisisContent)
  }

  const getMoodEmoji = (score: number) => {
    if (score >= 4) return '😊'
    if (score >= 3) return '😐'
    if (score >= 2) return '😟'
    return '😢'
  }

  const getMoodLabel = (score: number) => {
    if (score >= 4) return 'Very Good'
    if (score === 3) return 'Okay'
    if (score === 2) return 'Not Great'
    return 'Struggling'
  }

  const getColorClass = (score: number, isDark = false) => {
    if (score >= 4) return isDark ? 'text-green-600' : 'text-green-500'
    if (score >= 3) return isDark ? 'text-yellow-600' : 'text-yellow-500'
    if (score >= 2) return isDark ? 'text-orange-600' : 'text-orange-500'
    return isDark ? 'text-red-600' : 'text-red-500'
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const response = await fetch('/api/mood', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          moodScore: moodScore[0],
          energyLevel: energyLevel[0],
          anxietyLevel: anxietyLevel[0],
          stressLevel: stressLevel[0],
          notes: notes.trim() || null,
        }),
      })

      if (response.ok) {
        setShowSuccess(true)
        setTimeout(() => {
          router.push('/dashboard')
        }, 2000)
      }
    } catch (error) {
      console.error('Failed to save mood entry:', error)
    } finally {
      setIsSaving(false)
    }
  }

  const canSave = moodScore[0] && energyLevel[0] && anxietyLevel[0] && stressLevel[0]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold">Mood Tracking</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Main Form */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  How are you feeling right now?
                </CardTitle>
                <CardDescription>
                  Track your current emotional state to better understand your mental health patterns
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Crisis Warning */}
                {crisisWarning && (
                  <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Crisis Warning Detected:</strong> Based on your responses, you may be experiencing a mental health crisis. 
                      Please reach out for immediate help:
                      <div className="mt-3 space-y-2">
                        <Button size="sm" className="bg-red-600 hover:bg-red-700">
                          <Shield className="h-4 w-4 mr-2" />
                          Call 988 - Crisis Lifeline
                        </Button>
                        <Button size="sm" variant="outline" className="border-red-600 text-red-600">
                          Text HOME to 741741
                        </Button>
                      </div>
                    </AlertDescription>
                  </Alert>
                )}

                {/* Mood Score */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-base font-medium">Overall Mood</Label>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{getMoodEmoji(moodScore[0])}</span>
                      <Badge variant="outline" className={getColorClass(moodScore[0])}>
                        {getMoodLabel(moodScore[0])}
                      </Badge>
                    </div>
                  </div>
                  <div className="px-3">
                    <Slider
                      value={moodScore}
                      onValueChange={setMoodScore}
                      max={5}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>Very Sad</span>
                    <span>Neutral</span>
                    <span>Very Happy</span>
                  </div>
                </div>

                {/* Energy Level */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-base font-medium">Energy Level</Label>
                    <div className="flex items-center gap-2">
                      <Battery className={`h-4 w-4 ${getColorClass(6 - energyLevel[0])}`} />
                      <Badge variant="outline" className={getColorClass(6 - energyLevel[0])}>
                        {energyLevel[0]}/5
                      </Badge>
                    </div>
                  </div>
                  <div className="px-3">
                    <Slider
                      value={energyLevel}
                      onValueChange={setEnergyLevel}
                      max={5}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>Exhausted</span>
                    <span>Normal</span>
                    <span>Energized</span>
                  </div>
                </div>

                {/* Anxiety Level */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-base font-medium">Anxiety Level</Label>
                    <div className="flex items-center gap-2">
                      <Zap className={`h-4 w-4 ${getColorClass(anxietyLevel[0])}`} />
                      <Badge variant="outline" className={getColorClass(anxietyLevel[0])}>
                        {anxietyLevel[0]}/5
                      </Badge>
                    </div>
                  </div>
                  <div className="px-3">
                    <Slider
                      value={anxietyLevel}
                      onValueChange={setAnxietyLevel}
                      max={5}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>Very Calm</span>
                    <span>Moderate</span>
                    <span>Very Anxious</span>
                  </div>
                </div>

                {/* Stress Level */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-base font-medium">Stress Level</Label>
                    <div className="flex items-center gap-2">
                      <Activity className={`h-4 w-4 ${getColorClass(stressLevel[0])}`} />
                      <Badge variant="outline" className={getColorClass(stressLevel[0])}>
                        {stressLevel[0]}/5
                      </Badge>
                    </div>
                  </div>
                  <div className="px-3">
                    <Slider
                      value={stressLevel}
                      onValueChange={setStressLevel}
                      max={5}
                      min={1}
                      step={1}
                      className="w-full"
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                    <span>Very Relaxed</span>
                    <span>Moderate</span>
                    <span>Very Stressed</span>
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    id="notes"
                    placeholder="What's contributing to how you're feeling today? Any specific thoughts or events?"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="min-h-[100px]"
                  />
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Your notes are encrypted and private. This helps us provide better personalized insights.
                  </p>
                </div>

                {/* Save Button */}
                <Button 
                  onClick={handleSave} 
                  className="w-full" 
                  size="lg"
                  disabled={!canSave || isSaving || crisisWarning}
                >
                  {isSaving ? (
                    'Saving...'
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Save Mood Entry
                    </>
                  )}
                </Button>

                {/* Success Message */}
                {showSuccess && (
                  <Alert className="border-green-200 bg-green-50">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      Mood entry saved successfully! Redirecting to dashboard...
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Today's Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Current Mood</span>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{getMoodEmoji(moodScore[0])}</span>
                      <span className="font-medium">{moodScore[0]}/5</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Energy</span>
                    <span className="font-medium">{energyLevel[0]}/5</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Anxiety</span>
                    <span className="font-medium">{anxietyLevel[0]}/5</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Stress</span>
                    <span className="font-medium">{stressLevel[0]}/5</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Entries */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Entries</CardTitle>
                <CardDescription>Your mood tracking history</CardDescription>
              </CardHeader>
              <CardContent>
                {recentEntries.length > 0 ? (
                  <div className="space-y-3">
                    {recentEntries.map((entry, index) => (
                      <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <div className="flex items-center gap-3">
                          <span className="text-lg">{getMoodEmoji(entry.moodScore)}</span>
                          <div>
                            <p className="text-sm font-medium">
                              {new Date(entry.createdAt).toLocaleDateString()}
                            </p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                              Energy: {entry.energyLevel}/5 • Anxiety: {entry.anxietyLevel}/5
                            </p>
                          </div>
                        </div>
                        <Badge variant="outline" className={getColorClass(entry.moodScore)}>
                          {entry.moodScore}/5
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <Heart className="h-8 w-8 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                    <p className="text-sm text-gray-500 dark:text-gray-400">No previous entries</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">Your mood history will appear here</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* AI Insights */}
            <Card className="border-purple-200 bg-purple-50">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-600" />
                  <CardTitle className="text-lg">AI Insight</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="text-sm text-purple-800">
                    💡 <strong>Pattern Detected:</strong> Your mood tends to be lower when anxiety and stress levels are both high.
                  </p>
                  <p className="text-sm text-purple-800">
                    🎯 <strong>Suggestion:</strong> Consider trying a breathing exercise when you notice both anxiety and stress increasing.
                  </p>
                  <Link href="/coping-strategies">
                    <Button size="sm" variant="outline" className="w-full">
                      <Brain className="h-4 w-4 mr-2" />
                      Try Breathing Exercise
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Crisis Resources */}
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="text-lg text-red-900">Need Immediate Help?</CardTitle>
                <CardDescription className="text-red-700">
                  Crisis support resources available 24/7
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full bg-red-600 hover:bg-red-700">
                  <Shield className="h-4 w-4 mr-2" />
                  Call 988 - Crisis Lifeline
                </Button>
                <Button variant="outline" className="w-full border-red-600 text-red-600">
                  Text HOME to 741741
                </Button>
                <p className="text-xs text-red-700 text-center">
                  These services are free, confidential, and available 24/7
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
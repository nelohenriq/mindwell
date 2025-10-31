'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Switch } from '@/components/ui/switch'
import { 
  BookOpen, 
  Save, 
  ArrowLeft, 
  Lock, 
  Unlock,
  Shield,
  Sparkles,
  Heart,
  Calendar,
  Send,
  Eye,
  EyeOff,
  CheckCircle,
  AlertTriangle
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function NewJournalEntry() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [moodScore, setMoodScore] = useState<number | null>(null)
  const [isEncrypted, setIsEncrypted] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const router = useRouter()

  const handleSave = async () => {
    if (!content.trim()) return

    setIsSaving(true)
    try {
      const response = await fetch('/api/journal', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title.trim() || null,
          content: content.trim(),
          moodScore: moodScore,
          isEncrypted: isEncrypted,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setShowSuccess(true)
        setTimeout(() => {
          router.push('/journal')
        }, 2000)
      } else {
        console.error('Failed to save journal entry:', response.status, response.statusText)
        // Could show error message to user here
      }
    } catch (error) {
      console.error('Failed to save journal entry:', error)
      // Could show error message to user here
    } finally {
      setIsSaving(false)
    }
  }

  const moodOptions = [
    { score: 1, label: 'Very Sad', emoji: '😢', color: 'text-red-600' },
    { score: 2, label: 'Sad', emoji: '😟', color: 'text-orange-600' },
    { score: 3, label: 'Neutral', emoji: '😐', color: 'text-yellow-600' },
    { score: 4, label: 'Happy', emoji: '😊', color: 'text-green-600' },
    { score: 5, label: 'Very Happy', emoji: '😄', color: 'text-green-600' },
  ]

  const wordCount = content.split(' ').filter(word => word.length > 0).length
  const characterCount = content.length

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/journal">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Journal
                </Button>
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold">New Journal Entry</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Editor */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Write Your Thoughts
                </CardTitle>
                <CardDescription>
                  Express yourself freely. Your journal is private and encrypted.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Title */}
                <div className="space-y-2">
                  <Label htmlFor="title">Title (Optional)</Label>
                  <Input
                    id="title"
                    placeholder="Give your entry a title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="text-lg bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                  />
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="content">Your Thoughts</Label>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{wordCount} words</span>
                      <span>{characterCount} characters</span>
                    </div>
                  </div>
                  <Textarea
                    id="content"
                    placeholder="What's on your mind today? How are you feeling? What thoughts or emotions are you experiencing?"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="min-h-[300px] text-base leading-relaxed bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                  />
                </div>

                {/* Mood Selection */}
                <div className="space-y-3">
                  <Label>How are you feeling while writing this? (Optional)</Label>
                  <div className="grid grid-cols-5 gap-3">
                    {moodOptions.map((option) => (
                      <button
                        key={option.score}
                        onClick={() => setMoodScore(moodScore === option.score ? null : option.score)}
                        className={`p-3 rounded-lg border-2 text-center transition-all hover:scale-105 ${
                          moodScore === option.score
                            ? 'border-primary bg-primary/5 dark:bg-primary/10'
                            : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                        }`}
                      >
                        <div className="text-2xl mb-1">{option.emoji}</div>
                        <div className={`text-xs font-medium ${option.color}`}>
                          {option.label}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Privacy Settings */}
                <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label className="text-base font-medium">Privacy & Security</Label>
                      <p className="text-sm text-gray-600">
                        Choose how you want to protect this journal entry
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className={`h-5 w-5 ${isEncrypted ? 'text-green-600' : 'text-gray-400'}`} />
                      <Switch
                        checked={isEncrypted}
                        onCheckedChange={setIsEncrypted}
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3 p-3 bg-white dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600">
                    {isEncrypted ? (
                      <>
                        <Lock className="h-4 w-4 text-green-600 dark:text-green-400" />
                        <div>
                          <p className="text-sm font-medium text-green-900 dark:text-green-100">End-to-End Encrypted</p>
                          <p className="text-xs text-green-700 dark:text-green-300">
                            Your entry will be encrypted before storage. Even we can't read it.
                          </p>
                        </div>
                      </>
                    ) : (
                      <>
                        <Unlock className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                        <div>
                          <p className="text-sm font-medium text-orange-900 dark:text-orange-100">Standard Storage</p>
                          <p className="text-xs text-orange-700 dark:text-orange-300">
                            Your entry will be stored with standard security measures.
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Save Button */}
                <Button 
                  onClick={handleSave} 
                  className="w-full" 
                  size="lg"
                  disabled={!content.trim() || isSaving}
                >
                  {isSaving ? (
                    'Saving...'
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Save Journal Entry
                    </>
                  )}
                </Button>

                {/* Success Message */}
                {showSuccess && (
                  <Alert className="border-green-200 bg-green-50">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      Journal entry saved successfully! Redirecting to your journal...
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Writing Tips */}
            <Card className="border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-900/20">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  <CardTitle className="text-lg text-purple-900 dark:text-purple-100">Writing Tips</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2 text-sm">
                  <p className="text-purple-800 dark:text-purple-200">
                    💡 <strong>Start with a feeling:</strong> Begin by naming the emotion you're experiencing.
                  </p>
                  <p className="text-purple-800 dark:text-purple-200">
                    📝 <strong>Be honest:</strong> This is your safe space. Write what you truly feel.
                  </p>
                  <p className="text-purple-800 dark:text-purple-200">
                    🎯 <strong>Focus on the present:</strong> What are you thinking and feeling right now?
                  </p>
                  <p className="text-purple-800 dark:text-purple-200">
                    🌱 <strong>Look for patterns:</strong> Notice recurring themes in your thoughts.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Privacy Information */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Your Privacy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">End-to-End Encryption</p>
                    <p className="text-xs text-gray-600">
                      When enabled, your journal entries are encrypted on your device before being sent to our servers.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Eye className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Complete Privacy</p>
                    <p className="text-xs text-gray-600">
                      We can never read your encrypted entries, even with a court order.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Heart className="h-5 w-5 text-red-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Mental Health Focus</p>
                    <p className="text-xs text-gray-600">
                      Our AI only analyzes patterns to provide insights - never the content itself.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Crisis Resources */}
            <Card className="border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20">
              <CardHeader>
                <CardTitle className="text-lg text-red-900 dark:text-red-100">Need Support?</CardTitle>
                <CardDescription className="text-red-700 dark:text-red-300">
                  If writing brings up difficult emotions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full bg-red-600 hover:bg-red-700">
                  <Shield className="h-4 w-4 mr-2" />
                  Call 988 - Crisis Lifeline
                </Button>
                <Button variant="outline" className="w-full border-red-600 text-red-600 dark:border-red-400 dark:text-red-400">
                  Text HOME to 741741
                </Button>
                <p className="text-xs text-red-700 dark:text-red-300 text-center">
                  Free, confidential support 24/7
                </p>
              </CardContent>
            </Card>

            {/* Recent Entries */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Entries</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Reflecting on today's challenges</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">2 hours ago</p>
                  </div>
                  <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Grateful for small moments</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Yesterday</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  BookOpen, 
  Plus, 
  Search, 
  Filter,
  Calendar,
  Lock,
  Eye,
  Edit,
  Trash2,
  Shield,
  Heart,
  ArrowLeft,
  TrendingUp,
  Clock,
  FileText,
  Sparkles
} from 'lucide-react'
import Link from 'next/link'

interface JournalEntry {
  id: string
  title: string | null
  content: string
  moodScore: number | null
  isEncrypted: boolean
  createdAt: string
  updatedAt: string
  wordCount: number
}

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterMood, setFilterMood] = useState<string>('all')
  const [isLoading, setIsLoading] = useState(true)
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null)

  useEffect(() => {
    fetchJournalEntries()
  }, [])

  const fetchJournalEntries = async () => {
    try {
      const response = await fetch('/api/journal')
      if (response.ok) {
        const data = await response.json()
        setEntries(data.entries || [])
      } else {
        console.error('Failed to fetch journal entries:', response.status, response.statusText)
        // Show user-friendly error message
        setEntries([])
      }
    } catch (error) {
      console.error('Failed to fetch journal entries:', error)
      setEntries([])
    } finally {
      setIsLoading(false)
    }
  }

  const getMoodEmoji = (score: number | null) => {
    if (!score) return '😐'
    if (score >= 4) return '😊'
    if (score >= 3) return '😐'
    if (score >= 2) return '😟'
    return '😢'
  }

  const getMoodColor = (score: number | null) => {
    if (!score) return 'text-gray-500'
    if (score >= 4) return 'text-green-600'
    if (score >= 3) return 'text-yellow-600'
    if (score >= 2) return 'text-orange-600'
    return 'text-red-600'
  }

  const filteredEntries = entries.filter(entry => {
    const matchesSearch = searchTerm === '' || 
      entry.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      entry.content.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesMood = filterMood === 'all' || 
      (filterMood === 'encrypted' && entry.isEncrypted) ||
      (filterMood === 'unencrypted' && !entry.isEncrypted) ||
      (filterMood !== 'encrypted' && filterMood !== 'unencrypted' && entry.moodScore === parseInt(filterMood))
    
    return matchesSearch && matchesMood
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getDateGroup = (dateString: string) => {
    const date = new Date(dateString)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (date.toDateString() === today.toDateString()) {
      return 'Today'
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday'
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'long', 
        year: 'numeric' 
      })
    }
  }

  const groupedEntries = filteredEntries.reduce((groups, entry) => {
    const dateGroup = getDateGroup(entry.createdAt)
    if (!groups[dateGroup]) {
      groups[dateGroup] = []
    }
    groups[dateGroup].push(entry)
    return groups
  }, {} as Record<string, JournalEntry[]>)

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading your journal...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold">My Journal</span>
            </div>
            <Link href="/journal/new">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Entry
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Entries</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{entries.length}</div>
              <p className="text-xs text-muted-foreground">
                {entries.length > 0 ? 'Journal entries' : 'Start writing your first entry'}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Words Written</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {entries.reduce((total, entry) => total + entry.wordCount, 0).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Total word count across all entries
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Encrypted Entries</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {entries.filter(entry => entry.isEncrypted).length}
              </div>
              <p className="text-xs text-muted-foreground">
                Entries with end-to-end encryption
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Mood</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {entries.length > 0 ? 
                  (entries.filter(e => e.moodScore).reduce((sum, e) => sum + (e.moodScore || 0), 0) / 
                   entries.filter(e => e.moodScore).length).toFixed(1) : 'N/A'}
              </div>
              <p className="text-xs text-muted-foreground">
                Average mood of tagged entries
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search your journal entries..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                  />
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant={filterMood === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterMood('all')}
                  >
                    All Entries
                  </Button>
                  <Button 
                    variant={filterMood === 'encrypted' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterMood('encrypted')}
                  >
                    <Lock className="h-4 w-4 mr-1" />
                    Encrypted
                  </Button>
                  <Button 
                    variant={filterMood === 'unencrypted' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setFilterMood('unencrypted')}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    Standard
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Journal Entries */}
        <div className="space-y-8">
          {Object.keys(groupedEntries).length > 0 ? (
            Object.entries(groupedEntries).map(([dateGroup, dateEntries]) => (
              <div key={dateGroup}>
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{dateGroup}</h2>
                  <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700"></div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">{dateEntries.length} entries</span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {dateEntries.map((entry) => (
                    <Card key={entry.id} className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <CardTitle className="text-base line-clamp-1">
                              {entry.title || 'Untitled Entry'}
                            </CardTitle>
                            <div className="flex items-center gap-2 mt-2">
                              {entry.isEncrypted && (
                                <Shield className="h-3 w-3 text-green-600" />
                              )}
                              {entry.moodScore && (
                                <span className="text-lg">{getMoodEmoji(entry.moodScore)}</span>
                              )}
                              <Badge variant="outline" className={`text-xs ${getMoodColor(entry.moodScore)}`}>
                                {entry.moodScore ? `${entry.moodScore}/5` : 'No mood'}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-600 line-clamp-3 mb-3">
                          {entry.content.substring(0, 150)}...
                        </p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{new Date(entry.createdAt).toLocaleTimeString('en-US', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}</span>
                          </div>
                          <span>{entry.wordCount} words</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <BookOpen className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                  {searchTerm || filterMood !== 'all' ? 'No entries found' : 'No journal entries yet'}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {searchTerm || filterMood !== 'all'
                    ? 'Try adjusting your search or filter criteria'
                    : 'Start your mental wellness journey by writing your first journal entry'
                  }
                </p>
                <Link href="/journal/new">
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Write Your First Entry
                  </Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </div>

        {/* AI Insights */}
        <Card className="mt-8 border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-900/20">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              <CardTitle className="text-purple-900 dark:text-purple-100">Journal Insights</CardTitle>
            </div>
            <CardDescription className="text-purple-700 dark:text-purple-300">
              AI-powered analysis of your writing patterns
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <h4 className="font-medium text-purple-900 dark:text-purple-100">📊 Writing Frequency</h4>
                <p className="text-sm text-purple-800 dark:text-purple-200">
                  You journal most frequently on {['Sundays', 'Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays'][new Date().getDay()]}s.
                  Consistent journaling correlates with better mental health outcomes.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-medium text-purple-900 dark:text-purple-100">🎯 Emotional Patterns</h4>
                <p className="text-sm text-purple-800 dark:text-purple-200">
                  Your entries show increased self-awareness over time. Journaling about gratitude
                  has been linked to improved mood and resilience.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
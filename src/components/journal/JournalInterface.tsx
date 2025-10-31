'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PrivacyIndicator, PrivacyControl } from '@/components/privacy/PrivacyIndicator'
import { Heart, Search, Calendar, Tag, Star, Edit3, Trash2, Plus, FileText } from 'lucide-react'
import { cn, formatDate, formatMoodScore } from '@/lib/utils'

export interface JournalEntry {
  id: string
  title: string
  content: string
  entryDate: Date
  moodScore?: number
  wordCount: number
  tags: string[]
  entryType: string
  isFavorite: boolean
  hasEncryptedContent: boolean
  sentiment?: {
    sentiment: 'positive' | 'negative' | 'neutral'
    score: number
  }
}

interface JournalInterfaceProps {
  className?: string
  onMoodSelect?: (moodScore: number) => void
}

export function JournalInterface({ className, onMoodSelect }: JournalInterfaceProps) {
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [isCreating, setIsCreating] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [filterFavorite, setFilterFavorite] = useState(false)
  const [filterType, setFilterType] = useState<string>('all')

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    moodScore: 0,
    tags: '',
    entryType: 'freeform',
    isPrivate: true
  })
  const [editingId, setEditingId] = useState<string | null>(null)

  // Fetch journal entries
  useEffect(() => {
    fetchEntries()
  }, [searchTerm, selectedTags, filterFavorite, filterType])

  const fetchEntries = async () => {
    setIsLoading(true)
    try {
      const params = new URLSearchParams()
      if (searchTerm) params.set('search', searchTerm)
      if (selectedTags.length > 0) params.set('tags', selectedTags.join(','))
      if (filterFavorite) params.set('favorite', 'true')
      if (filterType !== 'all') params.set('type', filterType)

      const response = await fetch(`/api/journal?${params}`)
      if (response.ok) {
        const data = await response.json()
        setEntries(data.entries || [])
      }
    } catch (error) {
      console.error('Failed to fetch journal entries:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim() || !formData.content.trim()) return

    setIsLoading(true)
    try {
      const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(Boolean)
      
      const journalData = {
        title: formData.title.trim(),
        content: formData.content,
        moodScore: formData.moodScore > 0 ? formData.moodScore : undefined,
        tags: tagsArray,
        entryType: formData.entryType,
        isPrivate: formData.isPrivate
      }

      const url = editingId ? `/api/journal?id=${editingId}` : '/api/journal'
      const method = editingId ? 'PATCH' : 'POST'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(journalData)
      })

      if (response.ok) {
        // Reset form
        setFormData({
          title: '',
          content: '',
          moodScore: 0,
          tags: '',
          entryType: 'freeform',
          isPrivate: true
        })
        setIsCreating(false)
        setEditingId(null)
        fetchEntries()
      }
    } catch (error) {
      console.error('Failed to save journal entry:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = (entry: JournalEntry) => {
    setFormData({
      title: entry.title,
      content: entry.hasEncryptedContent ? '[Encrypted - view on client]' : entry.content,
      moodScore: entry.moodScore || 0,
      tags: entry.tags.join(', '),
      entryType: entry.entryType,
      isPrivate: true
    })
    setEditingId(entry.id)
    setIsCreating(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this journal entry?')) return

    try {
      const response = await fetch(`/api/journal?id=${id}`, { method: 'DELETE' })
      if (response.ok) {
        fetchEntries()
      }
    } catch (error) {
      console.error('Failed to delete journal entry:', error)
    }
  }

  const handleToggleFavorite = async (id: string, currentFavorite: boolean) => {
    try {
      // This would be implemented as a separate API endpoint or part of the PATCH endpoint
      // For now, we'll simulate it
      setEntries(entries.map(entry => 
        entry.id === id ? { ...entry, isFavorite: !currentFavorite } : entry
      ))
    } catch (error) {
      console.error('Failed to toggle favorite:', error)
    }
  }

  // Mood score selector for entries
  const MoodSelector = () => (
    <div className="space-y-2">
      <Label>Mood (optional)</Label>
      <div className="flex space-x-2">
        {[1, 2, 3, 4, 5].map((score) => (
          <Button
            key={score}
            type="button"
            variant={formData.moodScore === score ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFormData(prev => ({ ...prev, moodScore: score }))}
            className="flex-1"
          >
            {formatMoodScore(score).emoji} {formatMoodScore(score).label}
          </Button>
        ))}
      </div>
    </div>
  )

  // Available tags from entries
  const allTags = Array.from(new Set(entries.flatMap(entry => entry.tags)))
  const filteredEntries = entries.filter(entry => {
    if (selectedTags.length > 0) {
      return selectedTags.some(tag => entry.tags.includes(tag))
    }
    return true
  })

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <FileText className="h-6 w-6" />
            My Journal
          </h2>
          <p className="text-sm text-muted-foreground">
            Private, encrypted space for your thoughts and feelings
          </p>
        </div>
        <PrivacyIndicator type="encrypted" />
      </div>

      {/* Search and Filters */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search your entries..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex gap-2">
            <Button
              variant={filterFavorite ? "default" : "outline"}
              size="sm"
              onClick={() => setFilterFavorite(!filterFavorite)}
            >
              <Star className="h-4 w-4 mr-1" />
              Favorites
            </Button>

            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Entry Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="freeform">Freeform</SelectItem>
                <SelectItem value="structured">Structured</SelectItem>
                <SelectItem value="mood-based">Mood Based</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Tag Filter */}
        {allTags.length > 0 && (
          <div className="mt-4">
            <Label className="text-sm">Filter by tags:</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {allTags.map(tag => (
                <Badge
                  key={tag}
                  variant={selectedTags.includes(tag) ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => {
                    setSelectedTags(prev => 
                      prev.includes(tag) 
                        ? prev.filter(t => t !== tag)
                        : [...prev, tag]
                    )
                  }}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </Card>

      {/* Create New Entry Button */}
      <div className="flex justify-center">
        <Dialog open={isCreating} onOpenChange={setIsCreating}>
          <DialogTrigger asChild>
            <Button size="lg" className="gap-2">
              <Plus className="h-5 w-5" />
              New Journal Entry
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingId ? 'Edit Journal Entry' : 'New Journal Entry'}
              </DialogTitle>
              <DialogDescription>
                Your thoughts are encrypted and stored securely. You have full control over your data.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Give your entry a title..."
                  maxLength={255}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="content">Content</Label>
                <Textarea
                  id="content"
                  value={formData.content}
                  onChange={(e) => setFormData(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Write your thoughts here... This is your safe space."
                  className="min-h-[200px] privacy-field-textarea"
                  maxLength={10000}
                />
                <div className="text-xs text-muted-foreground">
                  {formData.content.length}/10,000 characters
                </div>
              </div>

              <MoodSelector />

              <div className="space-y-2">
                <Label htmlFor="tags">Tags (optional)</Label>
                <Input
                  id="tags"
                  value={formData.tags}
                  onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
                  placeholder="Separate tags with commas (e.g., work, anxiety, gratitude)"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="entryType">Entry Type</Label>
                <Select value={formData.entryType} onValueChange={(value) => setFormData(prev => ({ ...prev, entryType: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="freeform">Freeform</SelectItem>
                    <SelectItem value="structured">Structured</SelectItem>
                    <SelectItem value="mood-based">Mood Based</SelectItem>
                    <SelectItem value="gratitude">Gratitude</SelectItem>
                    <SelectItem value="reflection">Reflection</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-between items-center pt-4">
                <div className="text-xs text-muted-foreground">
                  🔒 Your entry will be encrypted and stored securely
                </div>
                <div className="space-x-2">
                  <Button type="button" variant="outline" onClick={() => setIsCreating(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? 'Saving...' : editingId ? 'Update Entry' : 'Save Entry'}
                  </Button>
                </div>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Journal Entries */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : filteredEntries.length === 0 ? (
          <Card className="p-8 text-center">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No journal entries yet</h3>
            <p className="text-muted-foreground mb-4">
              Start your journey by writing your first entry
            </p>
            <Button onClick={() => setIsCreating(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Your First Entry
            </Button>
          </Card>
        ) : (
          filteredEntries.map((entry) => (
            <Card key={entry.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1 flex-1">
                    <CardTitle className="text-lg flex items-center gap-2">
                      {entry.title}
                      {entry.isFavorite && <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(new Date(entry.entryDate))}
                      </span>
                      <span>{entry.wordCount} words</span>
                      {entry.moodScore && (
                        <span className="flex items-center gap-1">
                          {formatMoodScore(entry.moodScore).emoji} {formatMoodScore(entry.moodScore).label}
                        </span>
                      )}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <PrivacyIndicator type="encrypted" size="sm" showText={false} />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleToggleFavorite(entry.id, entry.isFavorite)}
                    >
                      <Star className={cn("h-4 w-4", entry.isFavorite && "fill-yellow-400 text-yellow-400")} />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleEdit(entry)}>
                      <Edit3 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => handleDelete(entry.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="space-y-3">
                  {entry.hasEncryptedContent ? (
                    <PrivacyControl
                      data={entry.content}
                      type="journal"
                      isRevealed={false}
                      onReveal={() => {/* Handle reveal */}}
                      onHide={() => {/* Handle hide */}}
                    />
                  ) : (
                    <p className="text-sm leading-relaxed line-clamp-3">
                      {entry.content}
                    </p>
                  )}
                  
                  {entry.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {entry.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          <Tag className="h-3 w-3 mr-1" />
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                  
                  {entry.sentiment && (
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        Sentiment: {entry.sentiment.sentiment}
                      </Badge>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
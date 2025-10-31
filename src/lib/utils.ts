import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date))
}

export function formatRelativeTime(date: Date | string) {
  const now = new Date()
  const targetDate = new Date(date)
  const diffInMs = now.getTime() - targetDate.getTime()
  const diffInMinutes = Math.floor(diffInMs / (1000 * 60))
  const diffInHours = Math.floor(diffInMinutes / 60)
  const diffInDays = Math.floor(diffInHours / 24)

  if (diffInMinutes < 1) {
    return "just now"
  } else if (diffInMinutes < 60) {
    return `${diffInMinutes}m ago`
  } else if (diffInHours < 24) {
    return `${diffInHours}h ago`
  } else if (diffInDays < 7) {
    return `${diffInDays}d ago`
  } else {
    return formatDate(date)
  }
}

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + "..."
}

export function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export function getMoodEmoji(score: number): string {
  if (score >= 4) return "😊"
  if (score >= 3) return "😐"
  if (score >= 2) return "😟"
  return "😢"
}

export function getMoodLabel(score: number): string {
  if (score >= 4) return "Very Good"
  if (score === 3) return "Okay"
  if (score === 2) return "Not Great"
  return "Struggling"
}

export function getMoodColor(score: number, variant: 'text' | 'bg' = 'text'): string {
  if (score >= 4) return variant === 'text' ? 'text-green-600' : 'bg-green-100'
  if (score >= 3) return variant === 'text' ? 'text-yellow-600' : 'bg-yellow-100'
  if (score >= 2) return variant === 'text' ? 'text-orange-600' : 'bg-orange-100'
  return variant === 'text' ? 'text-red-600' : 'bg-red-100'
}

export function calculateWordCount(text: string): number {
  return text.trim().split(/\s+/).filter(word => word.length > 0).length
}

export function calculateReadingTime(text: string): number {
  const wordsPerMinute = 200
  const words = calculateWordCount(text)
  return Math.ceil(words / wordsPerMinute)
}

export function sanitizeText(text: string): string {
  return text.trim().replace(/\s+/g, ' ')
}

export function isValidUrl(url: string): boolean {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  return function(this: any, ...args: Parameters<T>) {
    clearTimeout(timeout)
    timeout = setTimeout(() => func.apply(this, args), wait)
  }
}

export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean
  return function(this: any, ...args: Parameters<T>) {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

export function formatMoodScore(score: number): { emoji: string; label: string } {
  let emoji = '😐'
  let label = 'Neutral'

  if (score >= 4.5) {
    emoji = '😄'
    label = 'Very Good'
  } else if (score >= 3.5) {
    emoji = '😊'
    label = 'Good'
  } else if (score >= 2.5) {
    emoji = '😐'
    label = 'Okay'
  } else if (score >= 1.5) {
    emoji = '😔'
    label = 'Not Great'
  } else {
    emoji = '😢'
    label = 'Struggling'
  }

  return { emoji, label }
}

export function calculateMoodTrend(scores: number[]): 'improving' | 'declining' | 'stable' {
  if (scores.length < 2) return 'stable'
  
  const recent = scores.slice(-3)
  const older = scores.slice(-6, -3)
  
  if (older.length === 0) return 'stable'
  
  const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length
  const olderAvg = older.reduce((a, b) => a + b, 0) / older.length
  
  const diff = recentAvg - olderAvg
  
  if (diff > 0.5) return 'improving'
  if (diff < -0.5) return 'declining'
  return 'stable'
}

export function getStreakDays(entries: { createdAt: Date }[]): number {
  if (entries.length === 0) return 0
  
  const sortedEntries = entries
    .map(entry => new Date(entry.createdAt))
    .sort((a, b) => b.getTime() - a.getTime())
  
  let streak = 0
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  for (let i = 0; i < sortedEntries.length; i++) {
    const entryDate = new Date(sortedEntries[i])
    entryDate.setHours(0, 0, 0, 0)
    
    const expectedDate = new Date(today)
    expectedDate.setDate(expectedDate.getDate() - i)
    
    if (entryDate.getTime() === expectedDate.getTime()) {
      streak++
    } else {
      break
    }
  }
  
  return streak
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes}min`
  }
  
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60
  
  if (remainingMinutes === 0) {
    return `${hours}h`
  }
  
  return `${hours}h ${remainingMinutes}min`
}

export interface MoodEntry {
  id: string
  score: number
  createdAt: Date
  // other properties as needed
}

export interface CopingStrategy {
  id: string
  title: string
  description: string
  userUsage?: {
    timesUsed: number
    lastUsedAt: Date
    effectiveness?: number
    personalRating?: number
    isFavorite: boolean
  }
  // other properties as needed
}
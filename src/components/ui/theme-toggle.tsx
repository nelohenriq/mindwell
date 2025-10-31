'use client'

import { useState, useEffect } from 'react'
import { Moon, Sun, Monitor } from 'lucide-react'
import { Button } from './button'

type Theme = 'light' | 'dark' | 'system'

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('system')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem('theme') as Theme || 'system'
    setTheme(savedTheme)
    applyTheme(savedTheme)
  }, [])

  const applyTheme = (newTheme: Theme) => {
    const root = document.documentElement

    // Remove existing theme classes
    root.classList.remove('light', 'dark')

    if (newTheme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
      root.classList.add(systemTheme)
      console.log('Applied system theme:', systemTheme)
    } else {
      root.classList.add(newTheme)
      console.log('Applied theme:', newTheme)
    }

    // Force a style update to trigger re-render
    root.style.setProperty('--theme-updated', Date.now().toString())
  }

  const handleThemeChange = (newTheme: Theme) => {
    console.log('Theme change requested:', newTheme)
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    applyTheme(newTheme)

    // Force a page re-render by updating a state variable
    window.dispatchEvent(new CustomEvent('themeChange', { detail: newTheme }))
  }

  // Listen for system theme changes when theme is set to 'system'
  useEffect(() => {
    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      const handleChange = () => applyTheme('system')

      mediaQuery.addEventListener('change', handleChange)
      return () => mediaQuery.removeEventListener('change', handleChange)
    }
  }, [theme])

  if (!mounted) {
    return null // Avoid hydration mismatch
  }

  return (
    <>
      <Button
        variant={theme === 'light' ? 'default' : 'ghost'}
        size="icon"
        onClick={() => handleThemeChange('light')}
        className="h-8 w-8"
      >
        <Sun className="h-4 w-4 text-yellow-500" />
        <span className="sr-only">Light theme</span>
      </Button>

      <Button
        variant={theme === 'dark' ? 'default' : 'ghost'}
        size="icon"
        onClick={() => handleThemeChange('dark')}
        className="h-8 w-8"
      >
        <Moon className="h-4 w-4 text-blue-500" />
        <span className="sr-only">Dark theme</span>
      </Button>

      <Button
        variant={theme === 'system' ? 'default' : 'ghost'}
        size="icon"
        onClick={() => handleThemeChange('system')}
        className="h-8 w-8"
      >
        <Monitor className="h-4 w-4 text-gray-600 dark:text-gray-300" />
        <span className="sr-only">System theme</span>
      </Button>
    </>
  )
}
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Heart, LogIn, LogOut, User } from 'lucide-react'
import { ThemeToggle } from './theme-toggle'

export function GlobalHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    // Check authentication status on component mount and pathname changes
    const checkAuth = () => {
      const authenticated = localStorage.getItem('isAuthenticated') === 'true'
      setIsLoggedIn(authenticated)
    }

    checkAuth()

    // Listen for storage changes (when login/logout happens in other tabs)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'isAuthenticated') {
        checkAuth()
      }
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [pathname])

  const isActive = (path: string) => {
    if (path === '/' && pathname === '/') return true
    if (path !== '/' && pathname.startsWith(path)) return true
    return false
  }

  return (
    <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm border-b border-gray-100 dark:border-gray-700 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-800 dark:text-gray-100">MindTrack</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`transition-colors ${
                isActive('/') && pathname === '/'
                  ? 'text-blue-600 dark:text-blue-400 font-medium'
                  : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
              }`}
            >
              Home
            </Link>
            <Link
              href="/features"
              className={`transition-colors ${
                isActive('/features')
                  ? 'text-blue-600 dark:text-blue-400 font-medium'
                  : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
              }`}
            >
              Features
            </Link>
            <Link
              href="/security"
              className={`transition-colors ${
                isActive('/security')
                  ? 'text-blue-600 dark:text-blue-400 font-medium'
                  : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
              }`}
            >
              Security
            </Link>
            <Link
              href="/about"
              className={`transition-colors ${
                isActive('/about')
                  ? 'text-blue-600 dark:text-blue-400 font-medium'
                  : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
              }`}
            >
              About
            </Link>
            <Link
              href="/settings"
              className={`transition-colors ${
                isActive('/settings')
                  ? 'text-blue-600 dark:text-blue-400 font-medium'
                  : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
              }`}
            >
              Settings
            </Link>
            {isLoggedIn && (
              <Link
                href="/dashboard"
                className={`transition-colors ${
                  isActive('/dashboard')
                    ? 'text-blue-600 dark:text-blue-400 font-medium'
                    : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
                }`}
              >
                Dashboard
              </Link>
            )}
            <Link
              href="/profile"
              className={`transition-colors ${
                isActive('/profile')
                  ? 'text-blue-600 dark:text-blue-400 font-medium'
                  : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
              }`}
            >
              Profile
            </Link>
            {isLoggedIn ? (
              <button
                onClick={() => {
                  // Handle logout logic here
                  localStorage.removeItem('isAuthenticated')
                  setIsLoggedIn(false)
                  window.location.href = '/'
                }}
                className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            ) : (
              <Link
                href="/auth/login"
                className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <LogIn className="w-4 h-4" />
                <span>Login</span>
              </Link>
            )}
            <ThemeToggle />
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
              <div className="w-full h-0.5 bg-gray-600 dark:bg-gray-300 transition-all"></div>
              <div className="w-full h-0.5 bg-gray-600 dark:bg-gray-300 transition-all"></div>
              <div className="w-full h-0.5 bg-gray-600 dark:bg-gray-300 transition-all"></div>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-t border-gray-100 dark:border-gray-700">
            <div className="px-4 py-2 space-y-2">
              <Link
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className={`block py-2 transition-colors ${
                  isActive('/') && pathname === '/'
                    ? 'text-blue-600 dark:text-blue-400 font-medium'
                    : 'text-gray-600 dark:text-gray-300'
                }`}
              >
                Home
              </Link>
              <Link
                href="/features"
                onClick={() => setIsMenuOpen(false)}
                className={`block py-2 transition-colors ${
                  isActive('/features')
                    ? 'text-blue-600 dark:text-blue-400 font-medium'
                    : 'text-gray-600 dark:text-gray-300'
                }`}
              >
                Features
              </Link>
              <Link
                href="/security"
                onClick={() => setIsMenuOpen(false)}
                className={`block py-2 transition-colors ${
                  isActive('/security')
                    ? 'text-blue-600 dark:text-blue-400 font-medium'
                    : 'text-gray-600 dark:text-gray-300'
                }`}
              >
                Security
              </Link>
              <Link
                href="/about"
                onClick={() => setIsMenuOpen(false)}
                className={`block py-2 transition-colors ${
                  isActive('/about')
                    ? 'text-blue-600 dark:text-blue-400 font-medium'
                    : 'text-gray-600 dark:text-gray-300'
                }`}
              >
                About
              </Link>
              <Link
                href="/settings"
                onClick={() => setIsMenuOpen(false)}
                className={`block py-2 transition-colors ${
                  isActive('/settings')
                    ? 'text-blue-600 dark:text-blue-400 font-medium'
                    : 'text-gray-600 dark:text-gray-300'
                }`}
              >
                Settings
              </Link>
              {isLoggedIn && (
                <Link
                  href="/dashboard"
                  onClick={() => setIsMenuOpen(false)}
                  className={`block py-2 transition-colors ${
                    isActive('/dashboard')
                      ? 'text-blue-600 dark:text-blue-400 font-medium'
                      : 'text-gray-600 dark:text-gray-300'
                  }`}
                >
                  Dashboard
                </Link>
              )}
              <Link
                href="/profile"
                onClick={() => setIsMenuOpen(false)}
                className={`block py-2 transition-colors ${
                  isActive('/profile')
                    ? 'text-blue-600 dark:text-blue-400 font-medium'
                    : 'text-gray-600 dark:text-gray-300'
                }`}
              >
                Profile
              </Link>
              <div className="pt-2 border-t border-gray-100 dark:border-gray-700 space-y-2">
                {isLoggedIn ? (
                  <button
                    onClick={() => {
                      // Handle logout logic here
                      localStorage.removeItem('isAuthenticated')
                      setIsLoggedIn(false)
                      setIsMenuOpen(false)
                      window.location.href = '/'
                    }}
                    className="flex items-center space-x-2 w-full text-left text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </button>
                ) : (
                  <Link
                    href="/auth/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Login</span>
                  </Link>
                )}
                <ThemeToggle />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
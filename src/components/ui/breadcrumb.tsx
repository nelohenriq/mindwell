'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight, Home } from 'lucide-react'
import { motion } from 'framer-motion'

interface BreadcrumbItem {
  label: string
  href: string
  current?: boolean
}

interface BreadcrumbProps {
  items?: BreadcrumbItem[]
  className?: string
}

export function Breadcrumb({ items, className = '' }: BreadcrumbProps) {
  const pathname = usePathname()

  // Generate breadcrumb items based on current path if not provided
  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    if (items) return items

    const pathSegments = pathname.split('/').filter(Boolean)
    const breadcrumbs: BreadcrumbItem[] = [{ label: 'Home', href: '/' }]

    // Add current page to breadcrumbs
    let currentPath = ''
    pathSegments.forEach((segment, index) => {
      currentPath += `/${segment}`
      const isLast = index === pathSegments.length - 1
      
      // Capitalize and format segment labels
      let label = segment.charAt(0).toUpperCase() + segment.slice(1)
      if (segment === 'ai') label = 'AI Providers'
      if (segment === 'api') label = 'API Settings'
      
      breadcrumbs.push({
        label: label.replace('-', ' '),
        href: currentPath,
        current: isLast
      })
    })

    return breadcrumbs
  }

  const breadcrumbItems = generateBreadcrumbs()

  // Don't show breadcrumbs on home page
  if (pathname === '/') {
    return null
  }

  return (
    <nav className={`bg-gray-50/50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <ol className="flex items-center space-x-2 text-sm">
          {breadcrumbItems.map((item, index) => (
            <li key={item.href} className="flex items-center">
              {index > 0 && (
                <ChevronRight className="w-4 h-4 text-gray-400 dark:text-gray-500 mx-2 flex-shrink-0" />
              )}
              
              {item.current ? (
                <span className="text-gray-900 dark:text-gray-100 font-medium">
                  {index === 0 ? <Home className="w-4 h-4 inline mr-1" /> : null}
                  {item.label}
                </span>
              ) : (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link
                    href={item.href}
                    className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center"
                  >
                    {index === 0 ? <Home className="w-4 h-4 mr-1" /> : null}
                    {item.label}
                  </Link>
                </motion.div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}

// Breadcrumb configuration for specific pages
export const breadcrumbConfigs = {
  '/': [{ label: 'Home', href: '/' }],
  '/features': [
    { label: 'Home', href: '/' },
    { label: 'Features', href: '/features', current: true }
  ],
  '/security': [
    { label: 'Home', href: '/' },
    { label: 'Security', href: '/security', current: true }
  ],
  '/about': [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about', current: true }
  ],
  '/settings': [
    { label: 'Home', href: '/' },
    { label: 'Settings', href: '/settings', current: true }
  ],
  '/settings/ai': [
    { label: 'Home', href: '/' },
    { label: 'Settings', href: '/settings' },
    { label: 'AI Providers', href: '/settings/ai', current: true }
  ],
  '/profile': [
    { label: 'Home', href: '/' },
    { label: 'Profile', href: '/profile', current: true }
  ]
}
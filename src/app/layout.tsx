import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { GlobalNavigation } from '@/components/ui/global-navigation'
import { Breadcrumb } from '@/components/ui/breadcrumb'
import { Providers } from '@/components/providers'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MindTrack - Your Mental Health Companion',
  description: 'A privacy-first mental health platform for tracking, coping, and growing. Your journey to better mental wellness starts here.',
  keywords: 'mental health, mindfulness, wellness tracking, privacy-first, coping strategies',
  authors: [{ name: 'MindTrack Team' }],
  openGraph: {
    title: 'MindTrack - Your Mental Health Companion',
    description: 'A privacy-first mental health platform for tracking, coping, and growing.',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 min-h-screen transition-colors duration-300`}>
        <Providers>
          <div className="min-h-screen">
            <GlobalNavigation />
            <Breadcrumb />
            <main className="relative">
              {children}
            </main>
          </div>

          {/* Crisis Support Banner - Always Visible */}
          <div className="fixed bottom-0 left-0 right-0 bg-teal-500 text-white py-2 px-4 text-center text-sm z-50 dark:bg-teal-600">
            Need immediate support?
            <a href="/crisis-support" className="underline ml-1 hover:no-underline transition-all duration-200">
              Get Crisis Help
            </a>
            <span className="mx-2">•</span>
            <a href="/crisis-support" className="underline hover:no-underline transition-all duration-200">
              Talk to Someone
            </a>
          </div>
        </Providers>
      </body>
    </html>
  )
}

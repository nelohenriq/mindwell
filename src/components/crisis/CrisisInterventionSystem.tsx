'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
import { PrivacyIndicator } from '@/components/privacy/PrivacyIndicator'
import { 
  Heart, 
  AlertTriangle, 
  Phone, 
  MessageCircle, 
  Clock, 
  Shield,
  Users,
  Brain,
  CheckCircle,
  X,
  ExternalLink,
  MapPin,
  Globe,
  Zap
} from 'lucide-react'
import { cn } from '@/lib/utils'

export interface CrisisContact {
  id: string
  name: string
  type: 'hotline' | 'text' | 'chat' | 'emergency' | 'local'
  number?: string
  textCode?: string
  description: string
  availability: string
  languages: string[]
  specialization?: string[]
  website?: string
  isAvailable: boolean
  currentWaitTime?: number
}

export interface CrisisAlert {
  id: string
  level: 'low' | 'moderate' | 'high' | 'urgent'
  message: string
  recommendedActions: string[]
  triggeredBy: 'mood' | 'keywords' | 'user_initiated' | 'pattern'
  timestamp: Date
  isActive: boolean
}

interface CrisisInterventionSystemProps {
  className?: string
  onCrisisDetected?: (alert: CrisisAlert) => void
  currentMoodScore?: number
  recentEntries?: string[]
}

export function CrisisInterventionSystem({ 
  className, 
  onCrisisDetected,
  currentMoodScore,
  recentEntries = []
}: CrisisInterventionSystemProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeAlert, setActiveAlert] = useState<CrisisAlert | null>(null)
  const [crisisContacts, setCrisisContacts] = useState<CrisisContact[]>([])
  const [selectedContact, setSelectedContact] = useState<CrisisContact | null>(null)
  const [userInput, setUserInput] = useState('')
  const [isAssessing, setIsAssessing] = useState(false)
  const [assessmentComplete, setAssessmentComplete] = useState(false)
  const [followUpTimer, setFollowUpTimer] = useState(0)

  useEffect(() => {
    loadCrisisContacts()
    assessCrisisRisk()
  }, [currentMoodScore, recentEntries])

  useEffect(() => {
    // Follow-up timer for active alerts
    if (isOpen && activeAlert) {
      const timer = setInterval(() => {
        setFollowUpTimer(prev => prev + 1)
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [isOpen, activeAlert])

  const loadCrisisContacts = async () => {
    try {
      const response = await fetch('/api/crisis/contacts')
      if (response.ok) {
        const data = await response.json()
        setCrisisContacts(data.contacts || [])
      }
    } catch (error) {
      console.error('Failed to load crisis contacts:', error)
      // Fallback to local contacts
      setCrisisContacts(getLocalCrisisContacts())
    }
  }

  const getLocalCrisisContacts = (): CrisisContact[] => [
    {
      id: '988',
      name: 'Suicide & Crisis Lifeline',
      type: 'hotline',
      number: '988',
      description: '24/7 free and confidential support for people in distress',
      availability: '24/7',
      languages: ['English', 'Spanish'],
      specialization: ['suicide', 'crisis'],
      isAvailable: true
    },
    {
      id: 'crisis-text',
      name: 'Crisis Text Line',
      type: 'text',
      textCode: '741741',
      description: 'Free, 24/7 support from trained counselors via text',
      availability: '24/7',
      languages: ['English', 'Spanish'],
      isAvailable: true
    },
    {
      id: 'samhsa',
      name: 'SAMHSA National Helpline',
      type: 'hotline',
      number: '1-800-662-4357',
      description: 'Treatment referral and information service',
      availability: '24/7',
      languages: ['English', 'Spanish'],
      isAvailable: true
    },
    {
      id: 'trevor',
      name: 'The Trevor Project',
      type: 'chat',
      description: 'Crisis support for LGBTQ+ youth',
      availability: '24/7',
      languages: ['English'],
      website: 'https://www.thetrevorproject.org',
      isAvailable: true
    }
  ]

  const assessCrisisRisk = async () => {
    if (!currentMoodScore && recentEntries.length === 0) return

    let riskLevel: CrisisAlert['level'] = 'low'
    let triggeredBy: CrisisAlert['triggeredBy'] = 'mood'
    let message = ''
    let recommendedActions: string[] = []

    // Assess mood-based risk
    if (currentMoodScore && currentMoodScore <= 2) {
      riskLevel = currentMoodScore <= 1 ? 'urgent' : 'high'
      triggeredBy = 'mood'
      message = 'Your recent mood indicates you might benefit from additional support.'
      recommendedActions = [
        'Reach out to a trusted friend or family member',
        'Consider speaking with a mental health professional',
        'Use coping strategies from your collection',
        'If you\'re having thoughts of self-harm, please call 988 immediately'
      ]
    }

    // Assess content-based risk
    const crisisKeywords = ['suicide', 'kill myself', 'end it all', 'worthless', 'nobody cares', 'hopeless']
    const foundKeywords = recentEntries.filter(entry => 
      crisisKeywords.some(keyword => entry.toLowerCase().includes(keyword))
    )

    if (foundKeywords.length > 0) {
      riskLevel = 'urgent'
      triggeredBy = 'keywords'
      message = 'We\'re concerned about some of the language in your recent entries.'
      recommendedActions = [
        'Please reach out for immediate support',
        'Call 988 (Suicide & Crisis Lifeline)',
        'Text HOME to 741741 (Crisis Text Line)',
        'Contact a trusted person in your life'
      ]
    }

    // Create alert if risk detected
    if (riskLevel !== 'low') {
      const alert: CrisisAlert = {
        id: `alert_${Date.now()}`,
        level: riskLevel,
        message,
        recommendedActions,
        triggeredBy,
        timestamp: new Date(),
        isActive: true
      }
      
      setActiveAlert(alert)
      setIsOpen(true)
      onCrisisDetected?.(alert)
    }
  }

  const handleManualReport = () => {
    setIsOpen(true)
    setIsAssessing(true)
  }

  const handleContactSelection = (contact: CrisisContact) => {
    setSelectedContact(contact)
  }

  const handleContactAction = (contact: CrisisContact) => {
    switch (contact.type) {
      case 'hotline':
        if (contact.number) {
          window.open(`tel:${contact.number}`, '_blank')
        }
        break
      case 'text':
        if (contact.textCode) {
          window.open(`sms:${contact.textCode}`, '_blank')
        }
        break
      case 'chat':
        if (contact.website) {
          window.open(contact.website, '_blank')
        }
        break
      case 'emergency':
        window.open('tel:911', '_blank')
        break
    }
  }

  const formatWaitTime = (minutes: number): string => {
    if (minutes === 0) return 'Available now'
    if (minutes < 60) return `${minutes} min wait`
    return `${Math.floor(minutes / 60)}h ${minutes % 60}m wait`
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'urgent': return 'text-red-600 border-red-200 bg-red-50'
      case 'high': return 'text-orange-600 border-orange-200 bg-orange-50'
      case 'moderate': return 'text-yellow-600 border-yellow-200 bg-yellow-50'
      default: return 'text-blue-600 border-blue-200 bg-blue-50'
    }
  }

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'urgent': return <AlertTriangle className="h-5 w-5 text-red-500" />
      case 'high': return <Heart className="h-5 w-5 text-orange-500" />
      case 'moderate': return <Clock className="h-5 w-5 text-yellow-500" />
      default: return <Shield className="h-5 w-5 text-blue-500" />
    }
  }

  return (
    <>
      <div className={cn("space-y-6", className)}>
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              Crisis Support
            </h2>
            <p className="text-sm text-muted-foreground">
              Immediate help when you need it most, available 24/7
            </p>
          </div>
          <PrivacyIndicator type="encrypted" />
        </div>

        {/* Crisis Resources Quick Access */}
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-700">
              <AlertTriangle className="h-5 w-5" />
              Need Immediate Help?
            </CardTitle>
            <CardDescription>
              If you're having thoughts of self-harm or suicide, please reach out now
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Button
                className="h-auto p-4 justify-start bg-red-600 hover:bg-red-700"
                onClick={() => window.open('tel:988', '_blank')}
              >
                <Phone className="h-5 w-5 mr-3" />
                <div className="text-left">
                  <div className="font-semibold">Call 988</div>
                  <div className="text-xs opacity-90">Suicide & Crisis Lifeline</div>
                </div>
              </Button>
              
              <Button
                className="h-auto p-4 justify-start bg-blue-600 hover:bg-blue-700"
                onClick={() => window.open('sms:741741&body=HOME', '_blank')}
              >
                <MessageCircle className="h-5 w-5 mr-3" />
                <div className="text-left">
                  <div className="font-semibold">Text HOME to 741741</div>
                  <div className="text-xs opacity-90">Crisis Text Line</div>
                </div>
              </Button>
            </div>
            
            <div className="flex justify-center">
              <Button
                variant="outline"
                className="border-red-200 text-red-700 hover:bg-red-100"
                onClick={() => setIsOpen(true)}
              >
                <Shield className="h-4 w-4 mr-2" />
                Open Crisis Support Center
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Available Support Options */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Available Support
            </CardTitle>
            <CardDescription>
              Multiple ways to get help, all confidential and free
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {crisisContacts.slice(0, 3).map((contact) => (
                <div key={contact.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={cn("p-2 rounded-full", contact.isAvailable ? "bg-green-100" : "bg-gray-100")}>
                      {contact.type === 'hotline' && <Phone className="h-4 w-4 text-green-600" />}
                      {contact.type === 'text' && <MessageCircle className="h-4 w-4 text-green-600" />}
                      {contact.type === 'chat' && <Globe className="h-4 w-4 text-green-600" />}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{contact.name}</p>
                      <p className="text-xs text-muted-foreground">{contact.description}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    {contact.isAvailable ? (
                      <Badge variant="outline" className="text-green-600 border-green-200">
                        Available
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-gray-600">
                        Offline
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
              
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setIsOpen(true)}
              >
                View All Support Options
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Safety Planning */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              Personal Safety Plan
            </CardTitle>
            <CardDescription>
              Create a personalized plan for managing difficult moments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              A safety plan helps you identify warning signs, coping strategies, and support 
              people when you're going through a difficult time.
            </p>
            <Button variant="outline" className="w-full">
              <CheckCircle className="h-4 w-4 mr-2" />
              Create My Safety Plan
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Crisis Intervention Modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Crisis Support Center
            </DialogTitle>
            <DialogDescription>
              You are not alone. Help is available right now.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Active Alert */}
            {activeAlert && (
              <Card className={cn("border", getRiskColor(activeAlert.level))}>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2">
                    {getRiskIcon(activeAlert.level)}
                    Crisis Alert
                    <Badge className={cn(
                      "text-xs",
                      activeAlert.level === 'urgent' && "bg-red-100 text-red-800",
                      activeAlert.level === 'high' && "bg-orange-100 text-orange-800",
                      activeAlert.level === 'moderate' && "bg-yellow-100 text-yellow-800"
                    )}>
                      {activeAlert.level.toUpperCase()}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm mb-4">{activeAlert.message}</p>
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Recommended actions:</h4>
                    <ul className="text-sm space-y-1 list-disc list-inside">
                      {activeAlert.recommendedActions.map((action, index) => (
                        <li key={index}>{action}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Emergency Actions */}
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="text-red-700">Immediate Help</CardTitle>
                <CardDescription>
                  Don't wait - reach out now if you're in crisis
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  className="w-full h-auto p-4 bg-red-600 hover:bg-red-700"
                  onClick={() => handleContactAction(crisisContacts[0])}
                >
                  <Phone className="h-5 w-5 mr-3" />
                  <div className="text-left">
                    <div className="font-semibold">Call 988 - Suicide & Crisis Lifeline</div>
                    <div className="text-xs opacity-90">Free, confidential, 24/7</div>
                  </div>
                </Button>

                <Button
                  className="w-full h-auto p-4 bg-blue-600 hover:bg-blue-700"
                  onClick={() => handleContactAction(crisisContacts[1])}
                >
                  <MessageCircle className="h-5 w-5 mr-3" />
                  <div className="text-left">
                    <div className="font-semibold">Text HOME to 741741</div>
                    <div className="text-xs opacity-90">Crisis Text Line - Free 24/7</div>
                  </div>
                </Button>

                <Button
                  className="w-full h-auto p-4 bg-purple-600 hover:bg-purple-700"
                  onClick={() => window.open('tel:911', '_blank')}
                >
                  <AlertTriangle className="h-5 w-5 mr-3" />
                  <div className="text-left">
                    <div className="font-semibold">Emergency: Call 911</div>
                    <div className="text-xs opacity-90">If you're in immediate danger</div>
                  </div>
                </Button>
              </CardContent>
            </Card>

            {/* All Support Options */}
            <Card>
              <CardHeader>
                <CardTitle>All Support Options</CardTitle>
                <CardDescription>
                  Choose the type of support that feels most comfortable for you
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {crisisContacts.map((contact) => (
                    <div key={contact.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{contact.name}</h4>
                          {contact.isAvailable ? (
                            <Badge variant="outline" className="text-green-600 border-green-200">
                              Available
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="text-gray-600">
                              Offline
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{contact.description}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{contact.availability}</span>
                          <span>{contact.languages.join(', ')}</span>
                          {contact.currentWaitTime !== undefined && (
                            <span>{formatWaitTime(contact.currentWaitTime)}</span>
                          )}
                        </div>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => handleContactAction(contact)}
                        disabled={!contact.isAvailable}
                      >
                        Contact
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Privacy Notice */}
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-blue-900">Your Privacy is Protected</h4>
                    <p className="text-xs text-blue-800 leading-relaxed">
                      All crisis support is confidential and free. Your conversations with crisis 
                      counselors are private. We don't track who contacts these services, and you 
                      remain completely anonymous.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Follow-up Timer */}
            {activeAlert && (
              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span className="text-sm">Support session time: {Math.floor(followUpTimer / 60)}:{(followUpTimer % 60).toString().padStart(2, '0')}</span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsOpen(false)}
                    >
                      Close for Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
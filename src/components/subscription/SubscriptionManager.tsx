'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { PrivacyIndicator } from '@/components/privacy/PrivacyIndicator'
import { 
  Crown, 
  Check, 
  Star, 
  Sparkles, 
  Zap,
  Calendar,
  CreditCard,
  Settings,
  BarChart3,
  Users,
  Shield,
  Brain,
  Target,
  Heart,
  Download,
  Upload,
  Clock,
  AlertCircle,
  Gift,
  ArrowRight
} from 'lucide-react'
import { cn } from '@/lib/utils'

export interface SubscriptionPlan {
  id: string
  name: string
  tier: 'free' | 'premium' | 'pro'
  price: {
    monthly: number
    yearly: number
    discount?: number
  }
  features: string[]
  limits: {
    journalEntries: number | 'unlimited'
    moodEntries: number | 'unlimited'
    aiRecommendations: number | 'unlimited'
    exportFormats: string[]
    priority: boolean
  }
  popular?: boolean
  description: string
}

export interface UserSubscription {
  id: string
  userId: string
  planId: string
  status: 'active' | 'canceled' | 'past_due' | 'trialing'
  currentPeriodStart: Date
  currentPeriodEnd: Date
  cancelAtPeriodEnd: boolean
  trialEnd?: Date
  stripeSubscriptionId?: string
}

interface SubscriptionManagerProps {
  className?: string
  userId: string
  currentUserSubscription?: UserSubscription
}

export function SubscriptionManager({ className, userId, currentUserSubscription }: SubscriptionManagerProps) {
  const [plans, setPlans] = useState<SubscriptionPlan[]>([])
  const [userSubscription, setUserSubscription] = useState<UserSubscription | null>(currentUserSubscription || null)
  const [usage, setUsage] = useState<any>({})
  const [isLoading, setIsLoading] = useState(false)
  const [billingInterval, setBillingInterval] = useState<'monthly' | 'yearly'>('monthly')
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)

  useEffect(() => {
    loadPlans()
    loadUserSubscription()
    loadUsageStats()
  }, [userId])

  const loadPlans = async () => {
    try {
      const response = await fetch('/api/subscription/plans')
      if (response.ok) {
        const data = await response.json()
        setPlans(data.plans || [])
      }
    } catch (error) {
      console.error('Failed to load plans:', error)
      // Fallback plans
      setPlans(getDefaultPlans())
    }
  }

  const loadUserSubscription = async () => {
    try {
      const response = await fetch(`/api/subscription/user/${userId}`)
      if (response.ok) {
        const data = await response.json()
        setUserSubscription(data.subscription)
      }
    } catch (error) {
      console.error('Failed to load subscription:', error)
    }
  }

  const loadUsageStats = async () => {
    try {
      const response = await fetch(`/api/usage/${userId}`)
      if (response.ok) {
        const data = await response.json()
        setUsage(data.usage || {})
      }
    } catch (error) {
      console.error('Failed to load usage:', error)
    }
  }

  const getDefaultPlans = (): SubscriptionPlan[] => [
    {
      id: 'free',
      name: 'Free',
      tier: 'free',
      price: { monthly: 0, yearly: 0 },
      features: [
        'Basic mood tracking',
        'Simple journaling (5 entries/month)',
        'Basic coping strategies',
        'Crisis support resources',
        'Local data storage'
      ],
      limits: {
        journalEntries: 5,
        moodEntries: 'unlimited',
        aiRecommendations: 0,
        exportFormats: [],
        priority: false
      },
      description: 'Get started with basic mental health tracking'
    },
    {
      id: 'premium',
      name: 'Premium',
      tier: 'premium',
      price: { 
        monthly: 9.99, 
        yearly: 99.99, 
        discount: 17 
      },
      features: [
        'Unlimited mood tracking',
        'Unlimited journal entries',
        'AI-powered recommendations',
        'Advanced analytics & insights',
        'Personal safety planning',
        'Data export (PDF, JSON)',
        'Priority customer support',
        'Custom coping strategies'
      ],
      limits: {
        journalEntries: 'unlimited',
        moodEntries: 'unlimited',
        aiRecommendations: 50,
        exportFormats: ['pdf', 'json', 'csv'],
        priority: false
      },
      popular: true,
      description: 'Advanced features for comprehensive mental wellness'
    },
    {
      id: 'pro',
      name: 'Pro',
      tier: 'pro',
      price: { 
        monthly: 19.99, 
        yearly: 199.99, 
        discount: 17 
      },
      features: [
        'Everything in Premium',
        'Professional therapist matching',
        'Crisis intervention support',
        'Advanced AI predictions',
        'Custom wellness programs',
        'Team/therapist collaboration',
        'API access',
        'White-label options',
        '24/7 priority support'
      ],
      limits: {
        journalEntries: 'unlimited',
        moodEntries: 'unlimited',
        aiRecommendations: 'unlimited',
        exportFormats: ['pdf', 'json', 'csv', 'xlsx', 'xml'],
        priority: true
      },
      description: 'Professional-grade tools for serious mental health management'
    }
  ]

  const handlePlanUpgrade = async (planId: string) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/subscription/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          planId, 
          userId, 
          interval: billingInterval 
        })
      })

      if (response.ok) {
        const data = await response.json()
        // Redirect to Stripe Checkout
        window.location.href = data.checkoutUrl
      }
    } catch (error) {
      console.error('Failed to start checkout:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubscriptionCancel = async () => {
    if (!userSubscription) return

    try {
      const response = await fetch(`/api/subscription/${userSubscription.id}/cancel`, {
        method: 'POST'
      })

      if (response.ok) {
        // Update local state
        setUserSubscription({
          ...userSubscription,
          cancelAtPeriodEnd: true
        })
      }
    } catch (error) {
      console.error('Failed to cancel subscription:', error)
    }
  }

  const formatPrice = (plan: SubscriptionPlan, interval: 'monthly' | 'yearly') => {
    const price = plan.price[interval]
    if (price === 0) return 'Free'
    
    const symbol = interval === 'monthly' ? '/mo' : '/yr'
    const displayPrice = interval === 'yearly' ? (price / 12).toFixed(0) : price.toFixed(0)
    return `$${displayPrice}${symbol}`
  }

  const getUsagePercentage = (current: number, limit: number | 'unlimited') => {
    if (limit === 'unlimited') return 0
    return Math.min((current / limit) * 100, 100)
  }

  const getCurrentPlan = () => {
    if (!userSubscription) return plans.find(p => p.tier === 'free')
    return plans.find(p => p.id === userSubscription.planId)
  }

  const getUpgradePlan = () => {
    const currentPlan = getCurrentPlan()
    if (!currentPlan) return plans.find(p => p.tier === 'premium')
    
    const tiers = ['free', 'premium', 'pro']
    const currentTierIndex = tiers.indexOf(currentPlan.tier)
    const nextTierIndex = Math.min(currentTierIndex + 1, tiers.length - 1)
    return plans.find(p => p.tier === tiers[nextTierIndex])
  }

  const currentPlan = getCurrentPlan()
  const upgradePlan = getUpgradePlan()
  const isOnTrial = userSubscription?.status === 'trialing'
  const trialDaysLeft = userSubscription?.trialEnd ? 
    Math.max(0, Math.ceil((userSubscription.trialEnd.getTime() - Date.now()) / (1000 * 60 * 60 * 24))) : 0

  return (
    <div className={cn("space-y-6", className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Crown className="h-6 w-6 text-primary" />
            Subscription & Billing
          </h2>
          <p className="text-sm text-muted-foreground">
            Manage your subscription and unlock premium features
          </p>
        </div>
        <PrivacyIndicator type="encrypted" />
      </div>

      {/* Current Plan Status */}
      {currentPlan && (
        <Card className={cn(
          "border-2",
          currentPlan.tier === 'premium' && "border-primary/20 bg-primary/5",
          currentPlan.tier === 'pro' && "border-purple-200 bg-purple-50"
        )}>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {currentPlan.tier !== 'free' && <Star className="h-5 w-5" />}
                <span className={cn(
                  "capitalize",
                  currentPlan.tier === 'premium' && "text-primary",
                  currentPlan.tier === 'pro' && "text-purple-600"
                )}>
                  {currentPlan.name} Plan
                </span>
                {isOnTrial && (
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                    <Gift className="h-3 w-3 mr-1" />
                    Trial: {trialDaysLeft} days left
                  </Badge>
                )}
              </div>
              <Badge variant="outline">
                {formatPrice(currentPlan, 'monthly')}
              </Badge>
            </CardTitle>
            <CardDescription>
              {currentPlan.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Usage Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Journal Entries</span>
                  <span>{usage.journalEntries || 0} / {currentPlan.limits.journalEntries === 'unlimited' ? '∞' : currentPlan.limits.journalEntries}</span>
                </div>
                <Progress 
                  value={getUsagePercentage(usage.journalEntries || 0, currentPlan.limits.journalEntries)} 
                  className="h-2"
                />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Mood Entries</span>
                  <span>{usage.moodEntries || 0} / {currentPlan.limits.moodEntries === 'unlimited' ? '∞' : currentPlan.limits.moodEntries}</span>
                </div>
                <Progress 
                  value={getUsagePercentage(usage.moodEntries || 0, currentPlan.limits.moodEntries)} 
                  className="h-2"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>AI Recommendations</span>
                  <span>{usage.aiRecommendations || 0} / {currentPlan.limits.aiRecommendations === 'unlimited' ? '∞' : currentPlan.limits.aiRecommendations}</span>
                </div>
                <Progress 
                  value={getUsagePercentage(usage.aiRecommendations || 0, currentPlan.limits.aiRecommendations)} 
                  className="h-2"
                />
              </div>
            </div>

            {/* Upgrade Prompt */}
            {upgradePlan && (currentPlan.tier === 'free' || 
              (usage.journalEntries && currentPlan.limits.journalEntries !== 'unlimited' && 
               usage.journalEntries >= (currentPlan.limits.journalEntries as number) * 0.8)) && (
              <div className="bg-gradient-to-r from-primary/10 to-purple-50 border border-primary/20 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <div>
                      <h4 className="font-medium">Unlock more features</h4>
                      <p className="text-sm text-muted-foreground">
                        Upgrade to {upgradePlan.name} for unlimited access
                      </p>
                    </div>
                  </div>
                  <Button 
                    onClick={() => setShowUpgradeModal(true)}
                    className="gap-2"
                  >
                    Upgrade <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Subscription Management */}
      <Tabs defaultValue="plans" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="plans">Plans & Pricing</TabsTrigger>
          <TabsTrigger value="billing">Billing History</TabsTrigger>
          <TabsTrigger value="usage">Usage Details</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="plans" className="space-y-6">
          {/* Plan Comparison */}
          <div className="space-y-6">
            {/* Billing Interval Toggle */}
            <div className="flex justify-center">
              <div className="bg-muted p-1 rounded-lg">
                <div className="flex gap-1">
                  <Button
                    variant={billingInterval === 'monthly' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setBillingInterval('monthly')}
                  >
                    Monthly
                  </Button>
                  <Button
                    variant={billingInterval === 'yearly' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setBillingInterval('yearly')}
                  >
                    Yearly
                    <Badge className="ml-1 bg-green-100 text-green-800">Save 17%</Badge>
                  </Button>
                </div>
              </div>
            </div>

            {/* Plan Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {plans.map((plan) => {
                const isCurrentPlan = currentPlan?.id === plan.id
                return (
                  <Card key={plan.id} className={cn(
                    "relative",
                    plan.popular && "border-primary/50 shadow-lg scale-105",
                    isCurrentPlan && "ring-2 ring-primary"
                  )}>
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <Badge className="bg-primary">
                          <Sparkles className="h-3 w-3 mr-1" />
                          Most Popular
                        </Badge>
                      </div>
                    )}
                    
                    <CardHeader className="text-center pb-4">
                      <CardTitle className="flex items-center justify-center gap-2">
                        {plan.tier !== 'free' && <Star className="h-5 w-5 text-primary" />}
                        {plan.name}
                      </CardTitle>
                      <div className="space-y-1">
                        <div className="text-3xl font-bold">
                          {formatPrice(plan, billingInterval)}
                        </div>
                        {billingInterval === 'yearly' && plan.price.discount && (
                          <div className="text-sm text-green-600">
                            Save {plan.price.discount}% annually
                          </div>
                        )}
                      </div>
                      <CardDescription>{plan.description}</CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      {/* Features List */}
                      <ul className="space-y-2">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Action Button */}
                      <div className="pt-4">
                        {isCurrentPlan ? (
                          <Button variant="outline" className="w-full" disabled>
                            <Check className="h-4 w-4 mr-2" />
                            Current Plan
                          </Button>
                        ) : (
                          <Button 
                            className="w-full gap-2"
                            onClick={() => handlePlanUpgrade(plan.id)}
                            disabled={isLoading}
                          >
                            {currentPlan?.tier === 'free' && plan.tier !== 'free' && 'Start Free Trial'}
                            {currentPlan?.tier === 'premium' && plan.tier === 'pro' && 'Upgrade to Pro'}
                            {currentPlan?.tier === 'free' && plan.tier === 'free' && 'Downgrade to Free'}
                            <ArrowRight className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="billing" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Billing History
              </CardTitle>
              <CardDescription>
                View and download your past invoices
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <CreditCard className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  Billing history will appear here once you have an active subscription
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="usage" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Current Usage</CardTitle>
                <CardDescription>Your monthly usage across all features</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Journal Entries</span>
                    <span className="text-sm font-medium">
                      {usage.journalEntries || 0} / {currentPlan?.limits.journalEntries === 'unlimited' ? 'Unlimited' : currentPlan?.limits.journalEntries}
                    </span>
                  </div>
                  <Progress value={getUsagePercentage(usage.journalEntries || 0, currentPlan?.limits.journalEntries || 0)} />
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Mood Tracking</span>
                    <span className="text-sm font-medium">
                      {usage.moodEntries || 0} / {currentPlan?.limits.moodEntries === 'unlimited' ? 'Unlimited' : currentPlan?.limits.moodEntries}
                    </span>
                  </div>
                  <Progress value={getUsagePercentage(usage.moodEntries || 0, currentPlan?.limits.moodEntries || 0)} />
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">AI Recommendations</span>
                    <span className="text-sm font-medium">
                      {usage.aiRecommendations || 0} / {currentPlan?.limits.aiRecommendations === 'unlimited' ? 'Unlimited' : currentPlan?.limits.aiRecommendations}
                    </span>
                  </div>
                  <Progress value={getUsagePercentage(usage.aiRecommendations || 0, currentPlan?.limits.aiRecommendations || 0)} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Premium Features</CardTitle>
                <CardDescription>Available in your current plan</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {currentPlan?.features.slice(0, 5).map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full mt-4">
                    View All Features
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Subscription Settings
              </CardTitle>
              <CardDescription>
                Manage your subscription preferences and billing settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {userSubscription && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Auto-renewal</p>
                      <p className="text-sm text-muted-foreground">
                        {userSubscription.cancelAtPeriodEnd ? 
                          'Your subscription will end on ' + userSubscription.currentPeriodEnd.toLocaleDateString() :
                          'Your subscription will automatically renew'
                        }
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      {userSubscription.cancelAtPeriodEnd ? 'Resume Auto-Renewal' : 'Cancel at Period End'}
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Payment Method</p>
                      <p className="text-sm text-muted-foreground">
                        Update your billing information
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      Update Payment Method
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Invoices</p>
                      <p className="text-sm text-muted-foreground">
                        Download past invoices
                      </p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download Invoices
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Upgrade Modal */}
      <Dialog open={showUpgradeModal} onOpenChange={setShowUpgradeModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Upgrade to Premium</DialogTitle>
            <DialogDescription>
              Unlock unlimited access to all mental health features
            </DialogDescription>
          </DialogHeader>
          
          {upgradePlan && (
            <div className="space-y-6">
              <Card className="border-primary/20 bg-primary/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <Star className="h-5 w-5" />
                    {upgradePlan.name} Plan
                  </CardTitle>
                  <div className="text-2xl font-bold">
                    {formatPrice(upgradePlan, billingInterval)}
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {upgradePlan.features.slice(0, 4).map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-green-500" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setShowUpgradeModal(false)}>
                  Not Now
                </Button>
                <Button 
                  className="flex-1"
                  onClick={() => handlePlanUpgrade(upgradePlan.id)}
                  disabled={isLoading}
                >
                  {isLoading ? 'Processing...' : 'Start Free Trial'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
'use client'

import { Shield, Lock, Eye, EyeOff } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

export interface PrivacyIndicatorProps {
  type: 'local' | 'encrypted' | 'anonymized' | 'deleted' | 'exported'
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
  className?: string
}

const privacyConfig = {
  local: {
    icon: Shield,
    label: 'Local Data',
    description: 'Your data stays on this device',
    color: 'success',
    bgColor: 'bg-success/10',
    textColor: 'text-success',
  },
  encrypted: {
    icon: Lock,
    label: 'Encrypted',
    description: 'Your data is encrypted end-to-end',
    color: 'success',
    bgColor: 'bg-success/10',
    textColor: 'text-success',
  },
  anonymized: {
    icon: Eye,
    label: 'Anonymized',
    description: 'Data has been anonymized for analytics',
    color: 'warning',
    bgColor: 'bg-warning/10',
    textColor: 'text-warning',
  },
  deleted: {
    icon: EyeOff,
    label: 'Deleted',
    description: 'Data has been permanently removed',
    color: 'destructive',
    bgColor: 'bg-destructive/10',
    textColor: 'text-destructive',
  },
  exported: {
    icon: Eye,
    label: 'Exported',
    description: 'Data has been exported and downloaded',
    color: 'primary',
    bgColor: 'bg-primary/10',
    textColor: 'text-primary',
  },
}

export function PrivacyIndicator({ 
  type, 
  size = 'sm', 
  showText = true, 
  className 
}: PrivacyIndicatorProps) {
  const config = privacyConfig[type]
  const IconComponent = config.icon

  const sizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  }

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <div 
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1",
              config.bgColor,
              config.textColor,
              className
            )}
          >
            <IconComponent 
              className={cn(sizeClasses[size])} 
              aria-hidden="true"
            />
            {showText && (
              <span className={cn("font-medium", textSizes[size])}>
                {config.label}
              </span>
            )}
          </div>
        </TooltipTrigger>
        <TooltipContent>
          <p className="max-w-xs">{config.description}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}

// Privacy status for components
export interface PrivacyStatusProps {
  data: any
  className?: string
}

export function PrivacyStatus({ data, className }: PrivacyStatusProps) {
  if (!data) return null

  const privacyIndicators: JSX.Element[] = []

  // Check if data is encrypted
  if (typeof data === 'string' && data.includes(':encrypted:')) {
    privacyIndicators.push(
      <PrivacyIndicator
        key="encrypted"
        type="encrypted"
        size="sm"
        showText={false}
      />
    )
  }

  // Check if data is anonymized
  if (data.anonymized || data.userIdHash) {
    privacyIndicators.push(
      <PrivacyIndicator
        key="anonymized"
        type="anonymized"
        size="sm"
        showText={false}
      />
    )
  }

  // Check if data is deleted
  if (data.deletedAt) {
    privacyIndicators.push(
      <PrivacyIndicator
        key="deleted"
        type="deleted"
        size="sm"
        showText={false}
      />
    )
  }

  // Check if data is local (recently created, not synced to server)
  if (data.createdAt && new Date(data.createdAt) > new Date(Date.now() - 60000)) {
    privacyIndicators.push(
      <PrivacyIndicator
        key="local"
        type="local"
        size="sm"
        showText={false}
      />
    )
  }

  if (privacyIndicators.length === 0) return null

  return (
    <div className={cn("flex items-center gap-1", className)}>
      {privacyIndicators}
    </div>
  )
}

// Data retention indicator
export function DataRetentionIndicator({ 
  createdAt, 
  retentionDays = 2555 // 7 years default
}: { 
  createdAt: Date
  retentionDays?: number 
}) {
  const now = new Date()
  const daysOld = Math.floor((now.getTime() - new Date(createdAt).getTime()) / (1000 * 60 * 60 * 24))
  const daysRemaining = retentionDays - daysOld

  let type: PrivacyIndicatorProps['type'] = 'encrypted'
  let description = `Your data will be automatically deleted in ${daysRemaining} days`

  if (daysRemaining <= 30) {
    type = 'deleted'
    description = `Data will be deleted in ${daysRemaining} days`
  } else if (daysRemaining <= 90) {
    type = 'anonymized'
    description = `Data will be anonymized in ${daysRemaining} days`
  }

  return (
    <PrivacyIndicator
      type={type}
      size="sm"
      showText={false}
      className="ml-2"
    />
  )
}

// Privacy control for sensitive data
export interface PrivacyControlProps {
  data: string
  onReveal: () => void
  onHide: () => void
  isRevealed: boolean
  type: 'journal' | 'mood-notes' | 'crisis-description' | 'sensitive-text'
  className?: string
}

export function PrivacyControl({ 
  data, 
  onReveal, 
  onHide, 
  isRevealed, 
  type,
  className 
}: PrivacyControlProps) {
  const getTypeLabel = () => {
    switch (type) {
      case 'journal': return 'Journal Entry'
      case 'mood-notes': return 'Mood Notes'
      case 'crisis-description': return 'Crisis Description'
      case 'sensitive-text': return 'Sensitive Text'
      default: return 'Sensitive Data'
    }
  }

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-medium">{getTypeLabel()}</h4>
        <PrivacyIndicator type="encrypted" size="sm" showText={false} />
      </div>

      <div className="relative">
        {isRevealed ? (
          <div className="space-y-2">
            <div className="p-3 bg-muted/30 rounded-lg border border-border/60">
              <p className="text-sm">{data}</p>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-xs text-muted-foreground">
                🔒 Click "Hide" to protect your privacy
              </p>
              <button
                onClick={onHide}
                className="text-xs text-primary hover:text-primary/80 underline"
              >
                Hide
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="p-3 bg-muted/10 rounded-lg border border-border/30 blur-sm select-none">
              <div className="space-y-1">
                {Array.from({ length: Math.min(3, Math.ceil(data.length / 50)) }).map((_, i) => (
                  <div key={i} className="h-2 bg-muted/40 rounded w-full" />
                ))}
              </div>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-xs text-muted-foreground">
                🔒 Click "Reveal" to view content
              </p>
              <button
                onClick={onReveal}
                className="text-xs text-primary hover:text-primary/80 underline"
              >
                Reveal
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
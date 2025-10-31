import * as React from "react"

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "destructive"
}

export interface AlertDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

function Alert({ className, variant = "default", ...props }: AlertProps) {
  const baseClasses = "relative w-full rounded-lg border p-4"
  
  const variantClasses = {
    default: "border-border bg-background text-foreground",
    destructive: "border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive"
  }

  return (
    <div role="alert" className={`${baseClasses} ${variantClasses[variant]} ${className || ""}`} {...props} />
  )
}

function AlertDescription({ className, ...props }: AlertDescriptionProps) {
  return (
    <div className={`text-sm [&_p]:leading-relaxed ${className || ""}`} {...props} />
  )
}

export { Alert, AlertDescription }
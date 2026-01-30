"use client"

import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import type { ReactNode } from "react"

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  trend?: "up" | "down" | "neutral"
  trendValue?: string
  icon?: ReactNode
  variant?: "default" | "success" | "warning" | "critical" | "info"
  size?: "sm" | "md" | "lg"
  className?: string
  glowing?: boolean
}

export function StatCard({
  title,
  value,
  subtitle,
  trend,
  trendValue,
  icon,
  variant = "default",
  size = "md",
  className,
  glowing = false,
}: StatCardProps) {
  const variantStyles = {
    default: "border-border/50",
    success: "border-success/30",
    warning: "border-warning/30",
    critical: "border-critical/30",
    info: "border-info/30",
  }

  const glowStyles = {
    default: "",
    success: "glow-success",
    warning: "glow-warning",
    critical: "glow-critical",
    info: "glow-info",
  }

  const valueColors = {
    default: "text-foreground",
    success: "text-success",
    warning: "text-warning",
    critical: "text-critical",
    info: "text-info",
  }

  const iconBg = {
    default: "bg-secondary",
    success: "bg-success/20",
    warning: "bg-warning/20",
    critical: "bg-critical/20",
    info: "bg-info/20",
  }

  const sizes = {
    sm: { padding: "p-4", value: "text-2xl", title: "text-[10px]", icon: "h-8 w-8" },
    md: { padding: "p-6", value: "text-4xl", title: "text-xs", icon: "h-10 w-10" },
    lg: { padding: "p-8", value: "text-6xl", title: "text-sm", icon: "h-14 w-14" },
  }

  return (
    <div
      className={cn(
        "glass-card relative rounded-xl transition-all duration-300",
        variantStyles[variant],
        glowing && glowStyles[variant],
        sizes[size].padding,
        className
      )}
    >
      {/* Animated scan line effect */}
      <div className="absolute inset-0 overflow-hidden rounded-xl pointer-events-none">
        <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent animate-scan-line" />
      </div>
      
      <div className="relative flex items-start justify-between gap-4">
        <div className="space-y-2 flex-1">
          <p className={cn(
            "font-semibold text-muted-foreground uppercase tracking-[0.15em]",
            sizes[size].title
          )}>
            {title}
          </p>
          <p
            className={cn(
              "font-bold font-mono tracking-tight animate-count-up",
              valueColors[variant],
              sizes[size].value
            )}
          >
            {value}
          </p>
          {subtitle && (
            <p className="text-sm text-muted-foreground/80">{subtitle}</p>
          )}
        </div>
        {icon && (
          <div className={cn(
            "rounded-xl flex items-center justify-center shrink-0",
            iconBg[variant],
            sizes[size].icon
          )}>
            {icon}
          </div>
        )}
      </div>
      
      {trend && trendValue && (
        <div className="mt-4 flex items-center gap-2 pt-3 border-t border-border/30">
          {trend === "up" && (
            <div className="flex items-center gap-1.5 text-success">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm font-medium">{trendValue}</span>
            </div>
          )}
          {trend === "down" && (
            <div className="flex items-center gap-1.5 text-critical">
              <TrendingDown className="h-4 w-4" />
              <span className="text-sm font-medium">{trendValue}</span>
            </div>
          )}
          {trend === "neutral" && (
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Minus className="h-4 w-4" />
              <span className="text-sm font-medium">{trendValue}</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

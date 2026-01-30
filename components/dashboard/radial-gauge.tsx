"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface RadialGaugeProps {
  value: number
  max: number
  label: string
  sublabel?: string
  variant?: "info" | "success" | "warning" | "critical"
  size?: "sm" | "md" | "lg"
  showAnimation?: boolean
}

export function RadialGauge({
  value,
  max,
  label,
  sublabel,
  variant = "info",
  size = "md",
  showAnimation = true,
}: RadialGaugeProps) {
  const [animatedValue, setAnimatedValue] = useState(0)
  const percentage = Math.min((value / max) * 100, 100)
  
  useEffect(() => {
    if (showAnimation) {
      const timer = setTimeout(() => setAnimatedValue(percentage), 100)
      return () => clearTimeout(timer)
    }
    setAnimatedValue(percentage)
  }, [percentage, showAnimation])

  const sizes = {
    sm: { container: "w-24 h-24", stroke: 6, text: "text-xl", label: "text-[10px]", inner: "w-14 h-14" },
    md: { container: "w-36 h-36", stroke: 8, text: "text-3xl", label: "text-xs", inner: "w-20 h-20" },
    lg: { container: "w-48 h-48", stroke: 10, text: "text-5xl", label: "text-sm", inner: "w-28 h-28" },
  }

  const colors = {
    info: { stroke: "stroke-info", glow: "drop-shadow-[0_0_10px_var(--info-glow)]", text: "text-info" },
    success: { stroke: "stroke-success", glow: "drop-shadow-[0_0_10px_var(--success-glow)]", text: "text-success" },
    warning: { stroke: "stroke-warning", glow: "drop-shadow-[0_0_10px_var(--warning-glow)]", text: "text-warning" },
    critical: { stroke: "stroke-critical", glow: "drop-shadow-[0_0_10px_var(--critical-glow)]", text: "text-critical" },
  }

  const { container, stroke, text, label: labelSize } = sizes[size]
  const { stroke: strokeColor, glow, text: textColor } = colors[variant]
  
  const radius = size === "sm" ? 42 : size === "md" ? 62 : 86
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (animatedValue / 100) * circumference

  return (
    <div className={cn("flex flex-col items-center", "") }>
      <div className={cn("relative flex items-center justify-center", container)}>
      {/* Background glow */}
      <div className={cn(
        "absolute inset-0 rounded-full opacity-20 blur-xl",
        variant === "info" && "bg-info",
        variant === "success" && "bg-success",
        variant === "warning" && "bg-warning",
        variant === "critical" && "bg-critical"
      )} />
      
      <svg className={cn("w-full h-full transform -rotate-90", glow)} viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet">
        {/* Track */}
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-secondary"
        />
        {/* Progress */}
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          className={cn(strokeColor, "transition-all duration-1000 ease-out")}
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: strokeDashoffset,
          }}
        />
        {/* Gradient overlay */}
        <defs>
          <linearGradient id={`gauge-gradient-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="0.3" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Center number inside the circle */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className={cn("font-mono font-bold animate-count-up leading-none", text, textColor, "select-none")}>{value}</span>
      </div>
      </div>

      {/* Label(s) below the circle */}
      <div className="mt-2 text-center">
        <div className={cn("font-medium text-muted-foreground uppercase tracking-wider", labelSize)}>{label}</div>
        {sublabel && (
          <div className="text-[10px] text-muted-foreground/70 mt-0.5">{sublabel}</div>
        )}
      </div>
    </div>
  )
}

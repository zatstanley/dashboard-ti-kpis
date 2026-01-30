"use client"

import { useEffect, useState } from "react"
import { Activity, Calendar, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

interface DashboardHeaderProps {
  currentView: "daily" | "monthly"
}

export function DashboardHeader({ currentView }: DashboardHeaderProps) {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("pt-BR", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    })
  }

  return (
    <header className="relative flex items-center justify-between px-8 py-4 border-b border-border/50 bg-card/50 backdrop-blur-sm">
      {/* Linha decorativa */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      {/* Logo e titulo */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className="absolute inset-0 rounded-xl bg-primary/20 blur-lg" />
          <div className="relative h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Activity className="h-6 w-6 text-primary-foreground" />
          </div>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            Central de Operações TI
          </h1>
          <p className="text-sm text-muted-foreground">
            {currentView === "daily" ? "Desempenho de Hoje" : "Visão Mensal"}
          </p>
        </div>
      </div>

      {/* Indicador de view e hora */}
      <div className="flex items-center gap-8">
        {/* Abas de view */}
        <div className="flex items-center rounded-full bg-secondary/50 p-1">
          <div
            className={cn(
              "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300",
              currentView === "daily" 
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                : "text-muted-foreground"
            )}
          >
            Diário
          </div>
          <div
            className={cn(
              "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300",
              currentView === "monthly" 
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                : "text-muted-foreground"
            )}
          >
            Mensal
          </div>
        </div>
        
        {/* Separador */}
        <div className="h-10 w-px bg-border/50" />
        
        {/* Data e hora */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span className="text-sm font-medium">{formatDate(currentTime)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-primary" />
            <span className="text-3xl font-mono font-bold text-foreground tabular-nums tracking-tight">
              {formatTime(currentTime)}
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}

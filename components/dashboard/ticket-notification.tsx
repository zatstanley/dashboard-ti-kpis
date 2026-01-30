"use client"

import { useEffect, useState } from "react"
import { AlertTriangle, Ticket, X, Bell } from "lucide-react"
import { cn } from "@/lib/utils"

interface TicketNotificationProps {
  ticket: {
    id: string
    title: string
    priority: "low" | "medium" | "high" | "critical"
    timestamp: Date
  } | null
  onDismiss: () => void
}

const priorityLabels = {
  low: "baixa",
  medium: "media",
  high: "alta",
  critical: "critica",
}

export function TicketNotification({ ticket, onDismiss }: TicketNotificationProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    if (ticket) {
      setIsExiting(false)
      setIsVisible(true)
      
      // Tocar sequência de áudios: alert -> chamado -> alert
      const playAudioSequence = async () => {
        try {
          // 1. Tocar alert primeiro
          const alertAudio1 = new Audio("/alert.mp3")
          alertAudio1.volume = 0.7
          await alertAudio1.play().catch(() => {
            console.log("Áudio de notificação bloqueado pelo navegador")
          })
          
          // Aguardar o áudio terminar (aproximadamente 1 segundo)
          await new Promise(resolve => setTimeout(resolve, 1000))
          
          // 2. Tocar o chamado.mp3
          const voiceAudio = new Audio("/chamado.mp3")
          voiceAudio.volume = 0.8
          await voiceAudio.play().catch(() => {
            console.log("Áudio de voz bloqueado pelo navegador")
          })
          
          // Aguardar o áudio de voz terminar (aproximadamente 3 segundos)
          await new Promise(resolve => setTimeout(resolve, 3000))
          
          // 3. Tocar alert novamente
          const alertAudio2 = new Audio("/alert.mp3")
          alertAudio2.volume = 0.7
          await new Promise((resolve) => {
            alertAudio2.play().catch(() => {
              console.log("Áudio de notificação bloqueado pelo navegador")
            })
            alertAudio2.onended = resolve
            // Fallback caso onended não funcione (timeout de 2 segundos)
            setTimeout(resolve, 2000)
          })
          
          // 4. Tocar alert mais uma vez
          const alertAudio3 = new Audio("/alert.mp3")
          alertAudio3.volume = 0.7
          await new Promise((resolve) => {
            alertAudio3.play().catch(() => {
              console.log("Áudio de notificação bloqueado pelo navegador")
            })
            alertAudio3.onended = resolve
            // Fallback caso onended não funcione (timeout de 2 segundos)
            setTimeout(resolve, 2000)
          })
        } catch (error) {
          console.log("Erro ao reproduzir áudios", error)
        }
      }
      
      playAudioSequence()
      
      // Gerenciar overflow do body
      document.body.style.overflow = 'hidden'
      
      // Dispensar automaticamente apos 10 segundos
      const timer = setTimeout(() => {
        handleDismiss()
      }, 10000)
      
      return () => {
        clearTimeout(timer)
        document.body.style.overflow = 'unset'
      }
    }
  }, [ticket])

  const handleDismiss = () => {
    setIsExiting(true)
    setTimeout(() => {
      setIsVisible(false)
      onDismiss()
    }, 500)
  }

  if (!ticket || !isVisible) return null

  const priorityConfig = {
    low: { 
      bg: "bg-info/10 backdrop-blur-xl", 
      border: "border-info/40",
      glow: "shadow-[0_0_40px_var(--info-glow)]",
      badge: "bg-info text-primary-foreground",
      icon: Ticket,
      iconBg: "bg-info/20"
    },
    medium: { 
      bg: "bg-warning/10 backdrop-blur-xl", 
      border: "border-warning/40",
      glow: "shadow-[0_0_40px_var(--warning-glow)]",
      badge: "bg-warning text-background",
      icon: Bell,
      iconBg: "bg-warning/20"
    },
    high: { 
      bg: "bg-critical/10 backdrop-blur-xl", 
      border: "border-critical/40",
      glow: "shadow-[0_0_40px_var(--critical-glow)]",
      badge: "bg-critical text-destructive-foreground",
      icon: AlertTriangle,
      iconBg: "bg-critical/20"
    },
    critical: { 
      bg: "bg-critical/15 backdrop-blur-xl", 
      border: "border-critical/60",
      glow: "shadow-[0_0_60px_var(--critical-glow)] animate-pulse-glow",
      badge: "bg-critical text-destructive-foreground animate-pulse",
      icon: AlertTriangle,
      iconBg: "bg-critical/30"
    },
  }

  const config = priorityConfig[ticket.priority]
  const Icon = config.icon

  return (
    <>
      {/* Overlay blur */}
      {isVisible && !isExiting && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-md z-40 transition-opacity duration-500"
          onClick={handleDismiss}
        />
      )}
      
      <div
        className={cn(
          "fixed top-1/2 left-1/2 z-50 transition-all duration-500 ease-out",
          isExiting 
            ? "-translate-x-1/2 -translate-y-1/2 opacity-0 scale-95" 
            : "-translate-x-1/2 -translate-y-1/2 opacity-100 scale-100"
        )}
      >
        <div
          className={cn(
            "relative flex items-center gap-8 rounded-3xl border-2 px-12 py-8 min-w-[900px]",
            config.bg,
            config.border,
            config.glow
          )}
        >
        {/* Efeito de borda animada */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />
        </div>
        
        {/* Icone */}
        <div className={cn(
          "relative flex h-20 w-20 items-center justify-center rounded-2xl shrink-0",
          config.iconBg
        )}>
          <Icon className={cn(
            "h-10 w-10",
            ticket.priority === "critical" || ticket.priority === "high" 
              ? "text-critical" 
              : ticket.priority === "medium"
                ? "text-warning"
                : "text-info"
          )} />
        </div>
        
        {/* Conteudo */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-4 mb-2">
            <span className="text-sm font-bold uppercase tracking-[0.15em] text-muted-foreground">
              Novo Chamado
            </span>
            <span className={cn(
              "rounded-full px-3 py-1 text-sm font-bold uppercase tracking-wider",
              config.badge
            )}>
              {priorityLabels[ticket.priority]}
            </span>
          </div>
          <p className="text-3xl font-bold text-foreground truncate pr-4">
            {ticket.title}
          </p>
          <p className="text-base text-muted-foreground mt-2">
            <span className="font-mono">{ticket.id}</span>
            <span className="mx-2">•</span>
            {ticket.timestamp.toLocaleTimeString("pt-BR")}
          </p>
        </div>
        
        {/* Botao fechar */}
        <button
          onClick={handleDismiss}
          className="absolute top-3 right-3 rounded-lg p-2 hover:bg-secondary/50 transition-colors"
          aria-label="Dispensar notificacao"
        >
          <X className="h-5 w-5 text-muted-foreground" />
        </button>
        
        {/* Barra de progresso para auto-dispensa */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-secondary/50 rounded-b-2xl overflow-hidden">
          <div 
            className={cn(
              "h-full transition-all duration-[10000ms] ease-linear",
              ticket.priority === "critical" || ticket.priority === "high" 
                ? "bg-critical" 
                : ticket.priority === "medium"
                  ? "bg-warning"
                  : "bg-info"
            )}
            style={{
              width: isExiting ? "0%" : "100%",
              animation: !isExiting ? "shrink 10s linear forwards" : "none"
            }}
          />
        </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes shrink {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </>
  )
}

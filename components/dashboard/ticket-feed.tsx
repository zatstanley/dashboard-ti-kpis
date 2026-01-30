"use client"

import { cn } from "@/lib/utils"
import { Ticket, Clock, AlertCircle, CheckCircle2, Loader2 } from "lucide-react"

interface TicketItem {
  id: string
  title: string
  priority: "low" | "medium" | "high" | "critical"
  status: "open" | "in-progress" | "resolved"
  createdAt: Date
}

interface TicketFeedProps {
  tickets: TicketItem[]
  maxItems?: number
  compact?: boolean
}

export function TicketFeed({ tickets = [], maxItems = 5, compact = false }: TicketFeedProps) {
  const displayTickets = tickets.slice(0, maxItems)

  const priorityConfig = {
    low: { 
      bg: "bg-info/10", 
      border: "border-info/30",
      text: "text-info",
      dot: "bg-info"
    },
    medium: { 
      bg: "bg-warning/10", 
      border: "border-warning/30",
      text: "text-warning",
      dot: "bg-warning"
    },
    high: { 
      bg: "bg-critical/10", 
      border: "border-critical/30",
      text: "text-critical",
      dot: "bg-critical"
    },
    critical: { 
      bg: "bg-critical/20", 
      border: "border-critical/50",
      text: "text-critical",
      dot: "bg-critical animate-pulse"
    },
  }

  const statusIcons = {
    open: <AlertCircle className="h-3.5 w-3.5 text-info" />,
    "in-progress": <Loader2 className="h-3.5 w-3.5 text-warning animate-spin" />,
    resolved: <CheckCircle2 className="h-3.5 w-3.5 text-success" />,
  }

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    
    if (minutes < 1) return "Just now"
    if (minutes < 60) return `${minutes}m`
    if (hours < 24) return `${hours}h`
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  }

  return (
    <div className="glass-card rounded-xl p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-info/20 flex items-center justify-center">
            <Ticket className="h-5 w-5 text-info" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Últimos Chamados</h3>
            <p className="text-xs text-muted-foreground">
              {tickets.filter(t => t.status === "open").length} chamados abertos
            </p>
          </div>
        </div>
      </div>
      
      <div className={cn("flex-1 space-y-3 overflow-hidden", compact && "space-y-2")}>
        {displayTickets.map((ticket, index) => (
          <div
            key={ticket.id}
            className={cn(
              "relative rounded-lg border p-3 transition-all duration-300",
              "hover:translate-x-1",
              priorityConfig[ticket.priority].bg,
              priorityConfig[ticket.priority].border,
              index === 0 && "animate-count-up"
            )}
          >
            {/* Priority indicator */}
            <div className={cn(
              "absolute left-0 top-0 bottom-0 w-1 rounded-l-lg",
              priorityConfig[ticket.priority].dot
            )} />
            
            <div className="flex items-start gap-3 pl-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  {statusIcons[ticket.status]}
                  <span className="text-[10px] font-mono text-muted-foreground">
                    {ticket.id}
                  </span>
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded",
                    priorityConfig[ticket.priority].bg,
                    priorityConfig[ticket.priority].text
                  )}>
                    {ticket.priority}
                  </span>
                </div>
                <p className={cn(
                  "font-medium text-foreground truncate",
                  compact ? "text-sm" : "text-sm"
                )}>
                  {ticket.title}
                </p>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                <Clock className="h-3 w-3" />
                {formatTime(ticket.createdAt)}
              </div>
            </div>
          </div>
        ))}
        
        {displayTickets.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-muted-foreground py-8">
            <CheckCircle2 className="h-8 w-8 mb-2 text-success" />
            <span className="text-sm">Sem Chamados!</span>
          </div>
        )}
      </div>
    </div>
  )
}

"use client"

import { cn } from "@/lib/utils"
import { 
  Wifi, 
  Printer, 
  HardDrive, 
  Shield, 
  Monitor, 
  Mail,
  Server,
  Headphones,
  LayoutGrid
} from "lucide-react"

interface TicketType {
  type: string
  count: number
  icon: "network" | "printer" | "hardware" | "security" | "software" | "email" | "server" | "support" | "other"
  trend?: number // variacao percentual
}

interface TicketsByTypeProps {
  data: TicketType[]
  title?: string
}

const iconMap = {
  network: Wifi,
  printer: Printer,
  hardware: HardDrive,
  security: Shield,
  software: Monitor,
  email: Mail,
  server: Server,
  support: Headphones,
  other: LayoutGrid,
}

const colorMap = {
  network: { bg: "bg-blue-500/20", text: "text-blue-400", bar: "from-blue-500 to-blue-400" },
  printer: { bg: "bg-purple-500/20", text: "text-purple-400", bar: "from-purple-500 to-purple-400" },
  hardware: { bg: "bg-orange-500/20", text: "text-orange-400", bar: "from-orange-500 to-orange-400" },
  security: { bg: "bg-red-500/20", text: "text-red-400", bar: "from-red-500 to-red-400" },
  software: { bg: "bg-cyan-500/20", text: "text-cyan-400", bar: "from-cyan-500 to-cyan-400" },
  email: { bg: "bg-green-500/20", text: "text-green-400", bar: "from-green-500 to-green-400" },
  server: { bg: "bg-amber-500/20", text: "text-amber-400", bar: "from-amber-500 to-amber-400" },
  support: { bg: "bg-pink-500/20", text: "text-pink-400", bar: "from-pink-500 to-pink-400" },
  other: { bg: "bg-slate-500/20", text: "text-slate-400", bar: "from-slate-500 to-slate-400" },
}

export function TicketsByType({ data, title = "Chamados por Tipo" }: TicketsByTypeProps) {
  const totalTickets = data.reduce((sum, item) => sum + item.count, 0)
  const maxCount = Math.max(...data.map(d => d.count))

  return (
    <div className="glass-card rounded-xl p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-info/20 flex items-center justify-center">
            <LayoutGrid className="h-4 w-4 text-info" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">{title}</h3>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
              Distribuicao por categoria
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold font-mono text-foreground">{totalTickets}</p>
          <p className="text-[10px] text-muted-foreground">Total</p>
        </div>
      </div>

      <div className="flex-1 space-y-2 overflow-hidden">
        {data.map((item, index) => {
          const Icon = iconMap[item.icon]
          const colors = colorMap[item.icon]
          const percentage = totalTickets > 0 ? Math.round((item.count / totalTickets) * 100) : 0
          const barWidth = maxCount > 0 ? (item.count / maxCount) * 100 : 0

          return (
            <div
              key={item.type}
              className={cn(
                "flex items-center gap-3 p-2.5 rounded-lg transition-all duration-300",
                "hover:bg-secondary/30 group"
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className={cn(
                "h-9 w-9 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-110",
                colors.bg
              )}>
                <Icon className={cn("h-4 w-4", colors.text)} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-foreground truncate">
                    {item.type}
                  </span>
                  <div className="flex items-center gap-2 shrink-0 ml-2">
                    <span className="text-xs text-muted-foreground">
                      {percentage}%
                    </span>
                    <span className={cn("font-mono font-bold text-base", colors.text)}>
                      {item.count}
                    </span>
                  </div>
                </div>
                <div className="h-1.5 rounded-full bg-secondary/50 overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full bg-gradient-to-r transition-all duration-700",
                      colors.bar
                    )}
                    style={{ width: `${barWidth}%` }}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

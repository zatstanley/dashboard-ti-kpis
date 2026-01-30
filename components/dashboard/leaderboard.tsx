"use client"

import { cn } from "@/lib/utils"
import { Trophy, Medal, Award, TrendingUp } from "lucide-react"

interface LeaderboardUser {
  name: string
  ticketCount: number
  trend?: "up" | "down" | "stable"
}

interface LeaderboardProps {
  users: LeaderboardUser[]
  title?: string
  maxItems?: number
}

export function Leaderboard({ users, title = "Top Performers", maxItems = 5 }: LeaderboardProps) {
  const displayUsers = users.slice(0, maxItems)
  const maxTickets = Math.max(...displayUsers.map(u => u.ticketCount))

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0:
        return (
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/30">
            <Trophy className="h-4 w-4 text-amber-950" />
          </div>
        )
      case 1:
        return (
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-slate-300 to-slate-500 flex items-center justify-center shadow-lg shadow-slate-400/30">
            <Medal className="h-4 w-4 text-slate-800" />
          </div>
        )
      case 2:
        return (
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-orange-400 to-orange-700 flex items-center justify-center shadow-lg shadow-orange-500/30">
            <Award className="h-4 w-4 text-orange-950" />
          </div>
        )
      default:
        return (
          <div className="h-8 w-8 rounded-lg bg-secondary/50 flex items-center justify-center">
            <span className="text-sm font-bold text-muted-foreground">{index + 1}</span>
          </div>
        )
    }
  }

  const getBarColor = (index: number) => {
    switch (index) {
      case 0:
        return "from-amber-500/80 to-amber-400/60"
      case 1:
        return "from-slate-400/80 to-slate-300/60"
      case 2:
        return "from-orange-500/80 to-orange-400/60"
      default:
        return "from-primary/60 to-primary/40"
    }
  }

  return (
    <div className="glass-card rounded-xl p-5 h-full flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-9 w-9 rounded-lg bg-amber-500/20 flex items-center justify-center">
          <Trophy className="h-4 w-4 text-amber-500" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-foreground">{title}</h3>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
            Mais chamados resolvidos
          </p>
        </div>
      </div>

      <div className="flex-1 space-y-2.5 overflow-hidden">
        {displayUsers.map((user, index) => {
          const barWidth = (user.ticketCount / maxTickets) * 100

          return (
            <div
              key={user.name}
              className={cn(
                "flex items-center gap-3 p-2 rounded-lg transition-all duration-300",
                "hover:bg-secondary/30",
                index === 0 && "bg-amber-500/5 border border-amber-500/20"
              )}
            >
              {getRankIcon(index)}
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className={cn(
                    "font-medium truncate",
                    index === 0 ? "text-amber-400 text-sm" : "text-foreground text-sm"
                  )}>
                    {user.name}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0 ml-2">
                    {user.trend === "up" && (
                      <TrendingUp className="h-3 w-3 text-success" />
                    )}
                    <span className={cn(
                      "font-mono font-bold",
                      index === 0 ? "text-amber-400 text-lg" : "text-foreground text-base"
                    )}>
                      {user.ticketCount}
                    </span>
                  </div>
                </div>
                <div className="h-1.5 rounded-full bg-secondary/50 overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full bg-gradient-to-r transition-all duration-700",
                      getBarColor(index)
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

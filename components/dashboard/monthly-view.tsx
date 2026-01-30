"use client"

import { useState, useEffect } from "react"
import { RadialGauge } from "./radial-gauge"
import { StatCard } from "./stat-card"
import { LiveChart } from "./live-chart"
import { Leaderboard } from "./leaderboard"
import { TicketsByType } from "./tickets-by-type"
import { 
  Monitor, 
  HardDrive, 
  Ticket, 
  CheckCircle, 
  AlertTriangle,
  Clock,
  TrendingUp,
} from "lucide-react"

interface MonthlyViewProps {
  data: {
    totalCleanups: number
    totalInventory: number
    totalTickets: number
    resolvedTickets: number
    avgResolutionTime: string
    criticalIncidents: number
    activeUsers: number
    systemUptime: string
    chartData: Array<{
      time: string
      cleanups: number
      inventory: number
      tickets: number
    }>
    leaderboard: Array<{
      name: string
      ticketCount: number
      trend?: "up" | "down" | "stable"
    }>
    topCleaners: Array<{
      name: string
      cleanups: number
    }>
    topInventory: Array<{
      name: string
      inventory: number
    }>
    topTickets: Array<{
      name: string
      tickets: number
    }>
    topPrinterInventory: Array<{
      name: string
      printers: number
    }>
    ticketsByType: Array<{
      type: string
      count: number
      icon: "network" | "printer" | "hardware" | "security" | "software" | "email" | "server" | "support" | "other"
    }>
  }
}

export function MonthlyView({ data }: MonthlyViewProps) {
  const [activeLeaderboard, setActiveLeaderboard] = useState(0)
  
  const leaderboards = [
    {
      title: "Top Limpezas",
      users: data.topCleaners.map((item) => ({
        name: item.name,
        ticketCount: item.cleanups,
      })),
    },
    {
      title: "Top Inventário",
      users: data.topInventory.map((item) => ({
        name: item.name,
        ticketCount: item.inventory,
      })),
    },
    {
      title: "Top Chamados",
      users: data.topTickets.map((item) => ({
        name: item.name,
        ticketCount: item.tickets,
      })),
    },
    {
      title: "Top Impressoras",
      users: data.topPrinterInventory.map((item) => ({
        name: item.name,
        ticketCount: item.printers,
      })),
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLeaderboard((prev) => (prev + 1) % leaderboards.length)
    }, 30000)
    return () => clearInterval(interval)
  }, [leaderboards.length])

  const resolutionRate = data.totalTickets > 0 
    ? Math.round((data.resolvedTickets / data.totalTickets) * 100) 
    : 0


  return (
    <div className="flex-1 overflow-hidden p-6 grid-pattern">
      {/* Grid de conteudo principal */}
      <div className="grid grid-cols-12 gap-5 h-full">
        {/* Coluna esquerda - Gauges de metricas chave e Quadro de Lideres */}
        <div className="col-span-3 flex flex-col gap-5">
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-[0.15em] mb-6">
              Métricas Chave
            </h3>
            <div className="flex flex-col items-center gap-6">
              <RadialGauge
                value={resolutionRate}
                max={100}
                label="Resolução"
                sublabel="Taxa %"
                variant={resolutionRate >= 90 ? "success" : resolutionRate >= 70 ? "warning" : "critical"}
                size="lg"
              />
              <div className="grid grid-cols-2 gap-4 w-full">
                <RadialGauge
                  value={data.criticalIncidents}
                  max={10}
                  label="Criticos"
                  variant={data.criticalIncidents > 5 ? "critical" : "success"}
                  size="sm"
                />
                <RadialGauge
                  value={data.activeUsers}
                  max={30}
                  label="Equipe"
                  variant="info"
                  size="sm"
                />
              </div>
            </div>
          </div>

          {/* Quadro de Lideres */}
          <div className="flex-1">
            <Leaderboard 
              users={data.leaderboard}
              title="Top Performances"
              maxItems={5}
            />
          </div>
        </div>

        {/* Coluna central - Stats e Grafico */}
        <div className="col-span-6 flex flex-col gap-5">
          {/* Linha de stats superior - Numeros grandes */}
          <div className="grid grid-cols-3 gap-4">
            <StatCard
              title="Limpezas de Maquinas"
              value={data.totalCleanups.toLocaleString("pt-BR")}
              trend="up"
              trendValue="+12%"
              icon={<Monitor className="h-6 w-6 text-info" />}
              variant="info"
              size="md"
            />
            <StatCard
              title="Inventário Processado"
              value={data.totalInventory.toLocaleString("pt-BR")}
              trend="up"
              trendValue="+8%"
              icon={<HardDrive className="h-6 w-6 text-success" />}
              variant="success"
              size="md"
            />
            <StatCard
              title="Total de Chamados"
              value={data.totalTickets.toLocaleString("pt-BR")}
              trend="down"
              trendValue="-5%"
              icon={<Ticket className="h-6 w-6 text-warning" />}
              variant="warning"
              size="md"
            />
          </div>

          {/* Linha de stats inferior */}
          <div className="grid grid-cols-4 gap-4">
            <StatCard
              title="Resolvidos"
              value={data.resolvedTickets}
              icon={<CheckCircle className="h-5 w-5 text-success" />}
              variant="success"
              size="sm"
            />
            <StatCard
              title="Tempo Medio"
              value={`${data.avgResolutionTime}h`}
              icon={<Clock className="h-5 w-5 text-info" />}
              variant="info"
              size="sm"
            />
            <StatCard
              title="Atribuidos"
              value={data.totalTickets - data.resolvedTickets}
              icon={<Clock className="h-5 w-5 text-info" />}
              variant="info"
              size="sm"
            />
            <StatCard
              title="Chamados em Aberto"
              value={data.totalTickets - data.resolvedTickets}
              icon={<AlertTriangle className="h-5 w-5 text-warning" />}
              variant="warning"
              size="sm"
            />
          </div>

          {/* Quadro de Lideres Rotativo */}
          <div className="glass-card rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground">{leaderboards[activeLeaderboard].title}</h3>
                <p className="text-xs text-muted-foreground">Top 3 do mês</p>
              </div>
              <div className="flex gap-2">
                {leaderboards.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveLeaderboard(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeLeaderboard ? "w-6 bg-primary" : "w-2 bg-secondary"
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-3">
              {leaderboards[activeLeaderboard].users.map((user, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                    <span className="text-sm font-bold text-primary">#{idx + 1}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{user.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-primary">{user.ticketCount}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Grafico de atividade */}
          <div className="flex-1">
            <LiveChart 
              data={data.chartData} 
              title="Tendencias Semanais" 
              subtitle="Comparacao de 4 semanas"
            />
          </div>
        </div>

        {/* Coluna direita - Desempenho e Chamados por Tipo */}
        <div className="col-span-3 flex flex-col gap-5">
          {/* Destaques de desempenho */}
          <div className="glass-card rounded-xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-10 w-10 rounded-xl bg-success/20 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-success" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">Desempenho</h3>
                <p className="text-xs text-muted-foreground">Destaques do mês</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Taxa de Resolução</span>
                <span className="text-sm font-bold text-success">{resolutionRate}%</span>
              </div>
              <div className="h-2 rounded-full bg-secondary overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-success to-accent transition-all duration-1000"
                  style={{ width: `${resolutionRate}%` }}
                />
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-lg bg-secondary/30 p-3 text-center">
                  <p className="text-2xl font-bold text-info font-mono">{data.activeUsers}</p>
                  <p className="text-xs text-muted-foreground">Membros da Equipe</p>
                </div>
                <div className="rounded-lg bg-secondary/30 p-3 text-center">
                  <p className="text-2xl font-bold text-success font-mono">{data.systemUptime}</p>
                  <p className="text-xs text-muted-foreground">Uptime</p>
                </div>
              </div>
            </div>
          </div>

          {/* Chamados por Tipo */}
          <div className="flex-1">
            <TicketsByType 
              data={data.ticketsByType}
              title="Chamados por Tipo"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

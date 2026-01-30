"use client"

import { RadialGauge } from "./radial-gauge"
import { StatCard } from "./stat-card"
import { LiveChart } from "./live-chart"
import { Leaderboard } from "./leaderboard"
import { TicketsByType } from "./tickets-by-type"
import { SystemStatus } from "./system-status"
import { TicketFeed } from "./ticket-feed"
import { 
  Monitor, 
  HardDrive, 
  Ticket, 
  CheckCircle, 
  Clock,
  AlertTriangle,
  Zap,
  Printer
} from "lucide-react"

interface DailyViewProps {
  data: {
    todayCleanups: number
    todayInventory: number
    todayTickets: number
    openTickets: number
    inProgressTickets: number
    resolvedToday: number
    totalMachines: number
    totalPrinters: number
    cleanupTarget: number
    inventoryTarget: number
    serverHealth: number
    networkStatus: "healthy" | "degraded" | "critical"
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
    ticketsByType: Array<{
      type: string
      count: number
      icon: "network" | "printer" | "hardware" | "security" | "software" | "email" | "server" | "support" | "other"
    }>
    recentTickets: Array<{
      id: string
      title: string
      status: "open" | "in-progress" | "resolved"
      priority: "low" | "medium" | "high" | "critical"
      createdAt: Date
    }>
  }
}

export function DailyView({ data }: DailyViewProps) {
  return (
    <div className="flex-1 overflow-hidden p-6 grid-pattern">
      {/* Grid de conteudo principal */}
      <div className="grid grid-cols-12 gap-5 h-full">
        {/* Coluna esquerda - Gauges e Quadro de Lideres */}
        <div className="col-span-3 flex flex-col gap-5">
          {/* Gauges principais */}
          <div className="glass-card rounded-xl p-6">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-[0.15em] mb-6">
              Progresso da Meta
            </h3>
            <div className="flex flex-col items-center gap-6">
              <RadialGauge
                value={data.todayCleanups}
                max={data.cleanupTarget}
                label="Limpezas"
                sublabel={`de ${data.cleanupTarget}`}
                variant="info"
                size="lg"
              />
              <RadialGauge
                value={data.todayInventory}
                max={data.inventoryTarget}
                label="Inventário"
                sublabel={`de ${data.inventoryTarget}`}
                variant="success"
                size="lg"
              />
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
          {/* Linha de stats superior */}
          <div className="grid grid-cols-4 gap-4">
            <StatCard
              title="Total de Chamados"
              value={data.todayTickets}
              icon={<Ticket className="h-5 w-5 text-warning" />}
              variant="warning"
              size="sm"
            />
            <StatCard
              title="Em Aberto"
              value={data.openTickets}
              icon={<AlertTriangle className="h-5 w-5 text-warning" />}
              variant={data.openTickets > 10 ? "critical" : "warning"}
              size="sm"
              glowing={data.openTickets > 10}
            />
            <StatCard
              title="Atribuídos"
              value={data.inProgressTickets}
              icon={<Clock className="h-5 w-5 text-info" />}
              variant="info"
              size="sm"
            />
            <StatCard
              title="Pendentes"
              value={data.openTickets}
              icon={<AlertTriangle className="h-5 w-5 text-warning" />}
              variant="warning"
              size="sm"
            />
          </div>

          {/* Linha de stats inferior */}
          <div className="grid grid-cols-4 gap-4">
            <StatCard
              title="Limpezas"
              value={data.todayCleanups}
              icon={<Monitor className="h-5 w-5 text-info" />}
              variant="info"
              size="sm"
            />
            <StatCard
              title="Inventário"
              value={data.todayInventory}
              icon={<HardDrive className="h-5 w-5 text-success" />}
              variant="success"
              size="sm"
            />
            <StatCard
              title="Total de Máquinas"
              value={data.totalMachines ?? 156}
              icon={<Monitor className="h-5 w-5 text-info" />}
              variant="info"
              size="sm"
            />
            <StatCard
              title="Total de Impressoras"
              value={data.totalPrinters ?? 64}
              icon={<Printer className="h-5 w-5 text-warning" />}
              variant="warning"
              size="sm"
            />
          </div>

          {/* Grafico de atividade */}
          <div className="h-96">
            <LiveChart 
              data={data.chartData} 
              title="Linha do Tempo" 
              subtitle="Divisão por hora"
            />
          </div>

          {/* Ticket feed */}
          <div className="flex-1">
            <TicketFeed 
              tickets={data.recentTickets}
              maxItems={4}
              compact
            />
          </div>
        </div>

        {/* Coluna direita - Chamados por Tipo e Status */}
        <div className="col-span-3 flex flex-col gap-5">
          {/* Status do sistema */}
          <SystemStatus
            serverHealth={data.serverHealth}
            networkStatus={data.networkStatus}
          />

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

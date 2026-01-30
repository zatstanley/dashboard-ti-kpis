"use client"

import { useEffect, useState, useCallback } from "react"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { MonthlyView } from "@/components/dashboard/monthly-view"
import { DailyView } from "@/components/dashboard/daily-view"
import { TicketNotification } from "@/components/dashboard/ticket-notification"
import { cn } from "@/lib/utils"

// Titulos de chamados para demonstracao
const TICKET_TITLES = [
  "Problema de conectividade de rede no Predio A",
  "Impressora nao responde - Andar 3",
  "Latencia detectada no servidor de email",
  "Conexao VPN falhando para usuarios remotos",
  "Limite de aviso do storage atingido",
  "Backup falhou no Servidor-DB-01",
  "Usuario nao consegue acessar pasta compartilhada",
  "Aplicativo travando na estacao WS-142",
  "Patch de seguranca precisa ser aplicado",
  "Monitor piscando na estacao WS-087",
]

const PRIORITIES: Array<"low" | "medium" | "high" | "critical"> = [
  "low",
  "medium",
  "medium",
  "high",
  "critical",
]

// Gerar um chamado aleatorio
function generateTicket() {
  const id = `CHM-${String(Math.floor(Math.random() * 9000) + 1000)}`
  const title = TICKET_TITLES[Math.floor(Math.random() * TICKET_TITLES.length)]
  const priority = PRIORITIES[Math.floor(Math.random() * PRIORITIES.length)]
  return {
    id,
    title,
    priority,
    timestamp: new Date(),
  }
}

// Dados do quadro de lideres
const TEAM_MEMBERS = [
  "Carlos Silva",
  "Ana Rodrigues",
  "Pedro Santos",
  "Julia Oliveira",
  "Lucas Ferreira",
  "Mariana Costa",
  "Rafael Almeida",
  "Camila Souza",
]

// Tipos de chamados
const TICKET_TYPES: Array<{
  type: string
  icon: "network" | "printer" | "hardware" | "security" | "software" | "email" | "server" | "support" | "other"
}> = [
  { type: "Rede", icon: "network" },
  { type: "Impressora", icon: "printer" },
  { type: "Hardware", icon: "hardware" },
  { type: "Seguranca", icon: "security" },
  { type: "Software", icon: "software" },
  { type: "Email", icon: "email" },
  { type: "Servidor", icon: "server" },
  { type: "Suporte", icon: "support" },
]

// Gerar dados de demonstracao
function generateMockData() {
  // Gerar dados por hora para a visao diaria
  const dailyChartData = Array.from({ length: 12 }, (_, i) => {
    const hour = 7 + i
    return {
      time: `${hour}:00`,
      cleanups: Math.floor(Math.random() * 15) + 5,
      inventory: Math.floor(Math.random() * 20) + 8,
      tickets: Math.floor(Math.random() * 8) + 2,
    }
  })

  // Gerar dados semanais para a visao mensal
  const monthlyChartData = ["Semana 1", "Semana 2", "Semana 3", "Semana 4"].map((week) => ({
    time: week,
    cleanups: Math.floor(Math.random() * 200) + 150,
    inventory: Math.floor(Math.random() * 300) + 200,
    tickets: Math.floor(Math.random() * 100) + 50,
  }))

  // Gerar quadro de lideres - diario
  const dailyLeaderboard = TEAM_MEMBERS
    .map(name => ({
      name,
      ticketCount: Math.floor(Math.random() * 15) + 3,
      trend: (["up", "down", "stable"] as const)[Math.floor(Math.random() * 3)],
    }))
    .sort((a, b) => b.ticketCount - a.ticketCount)
    .slice(0, 5)

  // Gerar quadro de lideres - mensal
  const monthlyLeaderboard = TEAM_MEMBERS
    .map(name => ({
      name,
      ticketCount: Math.floor(Math.random() * 80) + 20,
      trend: (["up", "down", "stable"] as const)[Math.floor(Math.random() * 3)],
    }))
    .sort((a, b) => b.ticketCount - a.ticketCount)
    .slice(0, 5)

  // Gerar chamados por tipo - diario
  const dailyTicketsByType = TICKET_TYPES.map(t => ({
    ...t,
    count: Math.floor(Math.random() * 8) + 1,
  })).sort((a, b) => b.count - a.count)

  // Gerar chamados por tipo - mensal
  const monthlyTicketsByType = TICKET_TYPES.map(t => ({
    ...t,
    count: Math.floor(Math.random() * 40) + 5,
  })).sort((a, b) => b.count - a.count)

  return {
    monthly: {
      totalCleanups: 847,
      totalInventory: 1234,
      totalTickets: 156,
      resolvedTickets: 142,
      avgResolutionTime: "4.2",
      criticalIncidents: 3,
      activeUsers: 24,
      systemUptime: "99.7%",
      topCleaners: [
        { name: "Carlos Silva", cleanups: 156 },
        { name: "Ana Rodrigues", cleanups: 142 },
        { name: "Pedro Santos", cleanups: 128 },
      ],
      topInventory: [
        { name: "Julia Oliveira", inventory: 234 },
        { name: "Lucas Ferreira", inventory: 198 },
        { name: "Mariana Costa", inventory: 187 },
      ],
      topTickets: [
        { name: "Rafael Almeida", tickets: 89 },
        { name: "Camila Souza", tickets: 76 },
        { name: "Carlos Silva", tickets: 63 },
      ],
      topPrinterInventory: [
        { name: "Mariana Costa", printers: 45 },
        { name: "Julia Oliveira", printers: 38 },
        { name: "Lucas Ferreira", printers: 32 },
      ],
      chartData: monthlyChartData,
      leaderboard: monthlyLeaderboard,
      ticketsByType: monthlyTicketsByType,
    },
    daily: {
      todayCleanups: 42,
      todayInventory: 67,
      todayTickets: 18,
      openTickets: 7,
      inProgressTickets: 5,
      resolvedToday: 12,
      cleanupTarget: 50,
      inventoryTarget: 80,
      serverHealth: 98,
      networkStatus: "healthy" as const,
      chartData: dailyChartData,
      leaderboard: dailyLeaderboard,
      ticketsByType: dailyTicketsByType,
    },
  }
}

export default function Dashboard() {
  const [currentView, setCurrentView] = useState<"daily" | "monthly">("daily")
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [newTicket, setNewTicket] = useState<{
    id: string
    title: string
    priority: "low" | "medium" | "high" | "critical"
    timestamp: Date
  } | null>(null)
  const [mockData, setMockData] = useState(generateMockData())

  // Rotacionar views automaticamente a cada 30 segundos com transicao
  useEffect(() => {
    const rotationInterval = setInterval(() => {
      setIsTransitioning(true)
      setTimeout(() => {
        setCurrentView((prev) => (prev === "daily" ? "monthly" : "daily"))
        setIsTransitioning(false)
      }, 300)
    }, 30000)

    return () => clearInterval(rotationInterval)
  }, [])

  // Simular novos chamados chegando aleatoriamente (a cada 45-90 segundos para demo)
  useEffect(() => {
    const scheduleNextTicket = () => {
      const delay = Math.random() * 45000 + 45000 // 45-90 segundos
      return setTimeout(() => {
        const ticket = generateTicket()
        setNewTicket(ticket)
        
        // Adicionar aos chamados recentes
        setMockData((prev) => ({
          ...prev,
          daily: {
            ...prev.daily,
            todayTickets: prev.daily.todayTickets + 1,
            openTickets: prev.daily.openTickets + 1,
          },
          monthly: {
            ...prev.monthly,
            totalTickets: prev.monthly.totalTickets + 1,
          },
        }))
        
        scheduleNextTicket()
      }, delay)
    }

    const timeoutId = scheduleNextTicket()
    return () => clearTimeout(timeoutId)
  }, [])

  // Atualizar dados periodicamente para simular atividade
  useEffect(() => {
    const updateInterval = setInterval(() => {
      setMockData((prev) => ({
        ...prev,
        daily: {
          ...prev.daily,
          todayCleanups: Math.min(
            prev.daily.todayCleanups + Math.floor(Math.random() * 2),
            prev.daily.cleanupTarget
          ),
          todayInventory: Math.min(
            prev.daily.todayInventory + Math.floor(Math.random() * 3),
            prev.daily.inventoryTarget
          ),
        },
      }))
    }, 15000)

    return () => clearInterval(updateInterval)
  }, [])

  const handleDismissNotification = useCallback(() => {
    setNewTicket(null)
  }, [])

  return (
    <main className="flex h-screen flex-col bg-background overflow-hidden relative">
      {/* Efeitos de fundo ambiente */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Brilho superior esquerdo */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        {/* Brilho inferior direito */}
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        {/* Grade sutil */}
        <div className="absolute inset-0 grid-pattern opacity-30" />
      </div>
      
      <div className="relative z-10 flex flex-col h-full">
        <DashboardHeader currentView={currentView} />
        
        <TicketNotification
          ticket={newTicket}
          onDismiss={handleDismissNotification}
        />

        {/* Conteudo da view com transicao */}
        <div className={cn(
          "flex-1 transition-all duration-300",
          isTransitioning ? "opacity-0 scale-[0.98]" : "opacity-100 scale-100"
        )}>
          {currentView === "daily" ? (
            <DailyView data={mockData.daily} />
          ) : (
            <MonthlyView data={mockData.monthly} />
          )}
        </div>

        {/* Indicador de pagina - mais estilizado */}
        <div className="flex items-center justify-center gap-3 py-4 border-t border-border/30 bg-card/30 backdrop-blur-sm">
          <button
            onClick={() => {
              setIsTransitioning(true)
              setTimeout(() => {
                setCurrentView("daily")
                setIsTransitioning(false)
              }, 300)
            }}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              currentView === "daily" 
                ? "w-10 bg-primary shadow-[0_0_10px_var(--primary)]" 
                : "w-4 bg-muted hover:bg-muted-foreground/50"
            )}
            aria-label="Ver KPIs diários"
          />
          <button
            onClick={() => {
              setIsTransitioning(true)
              setTimeout(() => {
                setCurrentView("monthly")
                setIsTransitioning(false)
              }, 300)
            }}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              currentView === "monthly" 
                ? "w-10 bg-primary shadow-[0_0_10px_var(--primary)]" 
                : "w-4 bg-muted hover:bg-muted-foreground/50"
            )}
            aria-label="Ver KPIs mensais"
          />
          <span className="ml-4 text-xs text-muted-foreground/70 font-medium">
            Rotação automática - 30s
          </span>
        </div>
      </div>
    </main>
  )
}

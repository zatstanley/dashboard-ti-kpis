"use client"

import { cn } from "@/lib/utils"
import { Server, Database, Wifi, Shield, Cpu } from "lucide-react"

interface SystemStatusProps {
  serverHealth: number
  networkStatus: "healthy" | "degraded" | "critical"
  dbStatus?: "online" | "maintenance" | "offline"
  securityStatus?: "secure" | "warning" | "breach"
}

export function SystemStatus({ 
  serverHealth, 
  networkStatus,
  dbStatus = "online",
  securityStatus = "secure"
}: SystemStatusProps) {
  const systems = [
    {
      name: "Servidores",
      icon: Server,
      status: serverHealth >= 90 ? "healthy" : serverHealth >= 70 ? "degraded" : "critical",
      value: `${serverHealth}%`,
    },
    {
      name: "Rede",
      icon: Wifi,
      status: networkStatus,
      value: networkStatus === "healthy" ? "Online" : networkStatus === "degraded" ? "Lento" : "Offline",
    },
    {
      name: "Banco de Dados",
      icon: Database,
      status: dbStatus === "online" ? "healthy" : dbStatus === "maintenance" ? "degraded" : "critical",
      value: dbStatus === "online" ? "Online" : dbStatus === "maintenance" ? "Manut." : "Offline",
    },
    {
      name: "Segurança",
      icon: Shield,
      status: securityStatus === "secure" ? "healthy" : securityStatus === "warning" ? "degraded" : "critical",
      value: securityStatus === "secure" ? "Seguro" : securityStatus === "warning" ? "Alerta" : "Violacao",
    },
  ]

  const statusConfig = {
    healthy: { 
      dot: "bg-success", 
      text: "text-success",
      glow: "shadow-[0_0_8px_var(--success-glow)]"
    },
    degraded: { 
      dot: "bg-warning", 
      text: "text-warning",
      glow: "shadow-[0_0_8px_var(--warning-glow)]"
    },
    critical: { 
      dot: "bg-critical animate-pulse", 
      text: "text-critical",
      glow: "shadow-[0_0_8px_var(--critical-glow)]"
    },
  }

  const overallStatus = systems.some(s => s.status === "critical") 
    ? "critical" 
    : systems.some(s => s.status === "degraded") 
      ? "degraded" 
      : "healthy"

  return (
    <div className="glass-card rounded-xl p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className={cn(
            "h-10 w-10 rounded-xl flex items-center justify-center",
            overallStatus === "healthy" && "bg-success/20",
            overallStatus === "degraded" && "bg-warning/20",
            overallStatus === "critical" && "bg-critical/20"
          )}>
            <Cpu className={cn(
              "h-5 w-5",
              statusConfig[overallStatus].text
            )} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Status do Sistema</h3>
            <p className={cn(
              "text-xs font-medium capitalize",
              statusConfig[overallStatus].text
            )}>
              {overallStatus === "healthy" ? "Todos os Sistemas Operacionais" : 
               overallStatus === "degraded" ? "Desempenho Degradado" : 
               "Problemas Criticos Detectados"}
            </p>
          </div>
        </div>
        <div className={cn(
          "h-3 w-3 rounded-full",
          statusConfig[overallStatus].dot,
          statusConfig[overallStatus].glow
        )} />
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        {systems.map((system) => (
          <div
            key={system.name}
            className={cn(
              "flex flex-col items-center gap-2 rounded-lg bg-secondary/30 p-3 border text-center",
              system.status === "critical" && "border-critical/30",
              system.status === "degraded" && "border-warning/30",
              system.status === "healthy" && "border-transparent"
            )}
          >
            <system.icon className={cn(
              "h-5 w-5",
              statusConfig[system.status].text
            )} />
            <div className="flex-1 min-w-0 w-full">
              <p className={cn(
                "text-xs font-semibold uppercase tracking-wide",
                statusConfig[system.status].text
              )}>
                {system.name}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {system.value}
              </p>
            </div>
            <div className={cn(
              "h-2 w-2 rounded-full",
              statusConfig[system.status].dot
            )} />
          </div>
        ))}
      </div>
    </div>
  )
}

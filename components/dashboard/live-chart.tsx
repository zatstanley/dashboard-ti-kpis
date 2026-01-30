"use client"

import { 
  Area, 
  AreaChart, 
  ResponsiveContainer, 
  XAxis, 
  YAxis, 
  Tooltip,
  CartesianGrid 
} from "recharts"

interface LiveChartProps {
  data: Array<{
    time: string
    cleanups: number
    inventory: number
    tickets: number
  }>
  title: string
  subtitle?: string
}

export function LiveChart({ data, title, subtitle }: LiveChartProps) {
  return (
    <div className="glass-card rounded-xl p-6 h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          {subtitle && (
            <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs text-muted-foreground">Ao Vivo</span>
        </div>
      </div>
      
      <div className="h-[220px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="chart-cleanups" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.7 0.16 195)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="oklch(0.7 0.16 195)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="chart-inventory" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.65 0.18 165)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="oklch(0.65 0.18 165)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="chart-tickets" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.75 0.18 85)" stopOpacity={0.4} />
                <stop offset="100%" stopColor="oklch(0.75 0.18 85)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="oklch(0.25 0 0)" 
              vertical={false}
            />
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: "oklch(0.5 0 0)", fontSize: 11 }}
              dy={10}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: "oklch(0.5 0 0)", fontSize: 11 }}
              dx={-10}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(0.15 0.01 260 / 0.95)",
                border: "1px solid oklch(0.3 0.02 260 / 0.5)",
                borderRadius: "12px",
                color: "oklch(0.95 0 0)",
                backdropFilter: "blur(8px)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
              }}
              labelStyle={{ color: "oklch(0.6 0 0)", marginBottom: "8px" }}
              cursor={{ stroke: "oklch(0.4 0 0)", strokeDasharray: "4 4" }}
            />
            <Area
              type="monotone"
              dataKey="cleanups"
              stroke="oklch(0.7 0.16 195)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#chart-cleanups)"
              name="Limpezas"
              dot={false}
              activeDot={{ r: 6, fill: "oklch(0.7 0.16 195)", stroke: "oklch(0.08 0 0)", strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="inventory"
              stroke="oklch(0.65 0.18 165)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#chart-inventory)"
              name="Inventário"
              dot={false}
              activeDot={{ r: 6, fill: "oklch(0.65 0.18 165)", stroke: "oklch(0.08 0 0)", strokeWidth: 2 }}
            />
            <Area
              type="monotone"
              dataKey="tickets"
              stroke="oklch(0.75 0.18 85)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#chart-tickets)"
              name="Chamados"
              dot={false}
              activeDot={{ r: 6, fill: "oklch(0.75 0.18 85)", stroke: "oklch(0.08 0 0)", strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      {/* Legenda */}
      <div className="flex items-center justify-center gap-8 mt-4 pt-4 border-t border-border/30">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-info" />
          <span className="text-xs text-muted-foreground">Limpezas</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-success" />
          <span className="text-xs text-muted-foreground">Inventário</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-warning" />
          <span className="text-xs text-muted-foreground">Chamados</span>
        </div>
      </div>
    </div>
  )
}

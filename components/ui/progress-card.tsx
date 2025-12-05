"use client"

import type { ReactNode } from "react"

interface ProgressCardProps {
  title: string
  value: number | string
  unit?: string
  icon?: ReactNode
  description?: string
  trend?: "up" | "down"
}

export function ProgressCard({ title, value, unit, icon, description, trend }: ProgressCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{title}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-foreground">{value}</span>
            {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
          </div>
        </div>
        {icon && <div className="text-primary">{icon}</div>}
      </div>
      {description && <p className="text-xs text-muted-foreground">{description}</p>}
    </div>
  )
}

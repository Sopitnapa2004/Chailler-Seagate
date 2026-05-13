'use client'

// ============================================================
//  components/StatSection.tsx — KPI Stats Bar
// ============================================================
import { Activity, AlertTriangle, Gauge, Thermometer } from 'lucide-react'
import type { Building } from '@/types'

interface StatSectionProps {
  buildings: Building[]
  activeBuildingId: number
  lag: { label: string; severity: 'green' | 'yellow' | 'red' }
}

export default function StatSection({ buildings, activeBuildingId, lag }: StatSectionProps) {
  const activeBuilding = buildings.find((b) => b.id === activeBuildingId) ?? buildings[buildings.length - 1]

  const allSystems = activeBuilding.systems
  const totalSystems = allSystems.length
  const warningSystems = allSystems.filter((s) => s.status === 'Warning').length
  const avgCop = allSystems.length > 0
    ? allSystems.reduce((sum, s) => sum + s.cop, 0) / allSystems.length
    : 0

  return (
    <div className="stats stats-vertical lg:stats-horizontal shadow w-full">
      <div className="stat">
        <div className="stat-figure text-primary">
          <Activity className="inline-block w-8 h-8 stroke-current" />
        </div>
        <div className="stat-title">Active Systems</div>
        <div className="stat-value">{totalSystems}</div>
        <div className="stat-desc">Chillers online</div>
      </div>

      <div className="stat">
        <div className="stat-figure text-warning">
          <AlertTriangle className="inline-block w-8 h-8 stroke-current" />
        </div>
        <div className="stat-title">Warnings</div>
        <div className="stat-value">{warningSystems}</div>
        <div className="stat-desc">Systems with issues</div>
      </div>

      <div className="stat">
        <div className="stat-figure text-info">
          <Gauge className="inline-block w-8 h-8 stroke-current" />
        </div>
        <div className="stat-title">Avg COP</div>
        <div className="stat-value">{avgCop.toFixed(1)}</div>
        <div className="stat-desc">Efficiency metric</div>
      </div>

      <div className="stat">
        <div className="stat-figure text-secondary">
          <Thermometer className="inline-block w-8 h-8 stroke-current" />
        </div>
        <div className="stat-title">Data Lag</div>
        <div className="stat-value text-base">{lag.label}</div>
        <div className={`stat-desc ${lag.severity === 'red' ? 'text-error' : lag.severity === 'yellow' ? 'text-warning' : 'text-success'}`}>
          {lag.severity === 'red' ? 'Stale' : lag.severity === 'yellow' ? 'Delayed' : 'Fresh'}
        </div>
      </div>
    </div>
  )
}

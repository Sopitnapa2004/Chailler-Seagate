'use client'

// ============================================================
//  components/BuildingGrid.tsx — 6-Building Selector Grid
// ============================================================
import { Building2, AlertTriangle, CheckCircle, XCircle } from 'lucide-react'
import type { Building } from '@/types'

interface BuildingGridProps {
  buildings: Building[]
  onCardClick: (building: Building) => void
}

const STATUS_STYLE: Record<string, { bg: string; text: string; icon: React.ComponentType<any> }> = {
  Offline: { bg: 'bg-gray-100', text: 'text-gray-600', icon: XCircle },
  Normal: { bg: 'bg-green-100', text: 'text-green-600', icon: CheckCircle },
  Warning: { bg: 'bg-yellow-100', text: 'text-yellow-600', icon: AlertTriangle },
}

export default function BuildingGrid({ buildings, onCardClick }: BuildingGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
      {buildings.map((building) => {
        const style = STATUS_STYLE[building.status] || STATUS_STYLE.Offline
        const Icon = style.icon
        return (
          <div
            key={building.id}
            className={`card cursor-pointer bg-base-100 shadow-xl transition-all hover:shadow-2xl ${building.hasData ? 'hover:scale-105' : 'cursor-not-allowed opacity-50'}`}
            onClick={() => building.hasData && onCardClick(building)}
          >
            <div className="card-body items-center text-center">
              <div className={`rounded-full p-3 ${style.bg}`}>
                <Icon className={`h-6 w-6 ${style.text}`} />
              </div>
              <h3 className="card-title text-sm">{building.name}</h3>
              <p className="text-xs text-base-content/70">{building.status}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}




'use client'

// ============================================================
//  components/SystemCard.tsx — Chiller Card with COP Gauge
// ============================================================
import { ArrowUpRight, ShieldAlert } from 'lucide-react'
import type { ChillerSystem, ChillerParam } from '@/types'

interface SystemCardProps {
  system: ChillerSystem
  onParameterClick?: (system: ChillerSystem, param: ChillerParam) => void
  onOpenIssueModal?: (system: ChillerSystem) => void
}

const STATUS_STYLE: Record<string, { wrapper: string; dot: string; label: string }> = {
  ok: {
    wrapper: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
    dot: 'bg-emerald-500',
    label: 'In spec',
  },
  trend: {
    wrapper: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
    dot: 'bg-amber-500',
    label: 'Trend',
  },
  out: {
    wrapper: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200',
    dot: 'bg-rose-500',
    label: 'Out of spec',
  },
}

function COPGauge({ cop, target }: { cop: number; target: number }) {
  const pct = Math.min(100, (cop / target) * 100)
  const strokeDash = 2 * Math.PI * 40
  const strokeDashOffset = strokeDash - (pct / 100) * strokeDash

  return (
    <div className="relative flex h-20 w-20 items-center justify-center">
      <svg className="absolute inset-0 h-full w-full -rotate-90 transform">
        <circle
          cx="50%"
          cy="50%"
          r="40"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-base-300"
        />
        <circle
          cx="50%"
          cy="50%"
          r="40"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          strokeDasharray={strokeDash}
          strokeDashoffset={strokeDashOffset}
          strokeLinecap="round"
          className="text-primary"
        />
      </svg>
      <div className="text-center">
        <div className="text-lg font-bold">{cop.toFixed(1)}</div>
        <div className="text-xs text-base-content/70">COP</div>
      </div>
    </div>
  )
}

function ParamRow({ param, onClick }: { param: ChillerParam; onClick?: () => void }) {
  const style = STATUS_STYLE[param.status] || STATUS_STYLE.ok

  return (
    <tr className="hover:bg-base-200 cursor-pointer" onClick={onClick}>
      <td className="px-4 py-2">
        <div className="flex items-center gap-2">
          <div className={`h-2 w-2 rounded-full ${style.dot}`} />
          <span className="font-medium">{param.label}</span>
        </div>
      </td>
      <td className="px-4 py-2 text-right font-mono">
        {param.value.toFixed(1)} {param.unit}
      </td>
      <td className="px-4 py-2">
        <div className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${style.wrapper}`}>
          {style.label}
        </div>
      </td>
    </tr>
  )
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
}

export default function SystemCard({ system, onParameterClick, onOpenIssueModal }: SystemCardProps) {
  const abnormalParams = system.params.filter((p) => p.status !== 'ok')
  const hasIssues = abnormalParams.length > 0

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="card-title">{system.name}</h3>
            <p className="text-sm text-base-content/70">{system.id}</p>
          </div>
          <div className="flex items-center gap-2">
            <div className={`badge ${system.status === 'Warning' ? 'badge-warning' : 'badge-success'}`}>
              {system.status}
            </div>
            {hasIssues && (
              <button
                className="btn btn-circle btn-ghost btn-sm"
                onClick={() => onOpenIssueModal?.(system)}
              >
                <ShieldAlert className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <COPGauge cop={system.cop} target={5.5} />
            <div>
              <div className="text-sm font-medium">Load</div>
              <div className="text-lg font-bold">{system.loadPercent}%</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium">Last Updated</div>
            <div className="text-xs text-base-content/70">
              {formatTime(system.lastUpdated)}
            </div>
          </div>
        </div>

        <div className="divider" />

        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Parameter</th>
                <th className="text-right">Value</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {system.params.map((param) => (
                <ParamRow
                  key={param.id}
                  param={param}
                  onClick={() => onParameterClick?.(system, param)}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

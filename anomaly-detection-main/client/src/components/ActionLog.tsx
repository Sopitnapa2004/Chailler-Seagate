'use client'

// ============================================================
//  components/ActionLog.tsx — Alert Action Log Display
// ============================================================
import { CheckCircle, XCircle, AlertTriangle } from 'lucide-react'
import type { AlertLog } from '@/types'

interface ActionLogProps {
  log: AlertLog[]
}

const ACTION_STYLE: Record<string, { icon: React.ComponentType<any>; color: string; bg: string }> = {
  remove: { icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-100' },
  ignore: { icon: XCircle, color: 'text-gray-600', bg: 'bg-gray-100' },
  view_trend: { icon: AlertTriangle, color: 'text-cyan-600', bg: 'bg-cyan-100' },
  acknowledge: { icon: CheckCircle, color: 'text-blue-600', bg: 'bg-blue-100' },
  escalate: { icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-100' },
}

function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  return `${hours}h ago`
}

export default function ActionLog({ log }: ActionLogProps) {
  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h3 className="card-title">Action Log</h3>
        <div className="space-y-2">
          {log.map((entry) => {
            const style = ACTION_STYLE[entry.action] || ACTION_STYLE.ignore
            const Icon = style.icon
            return (
              <div key={entry.id} className="flex items-start gap-3 rounded-lg bg-base-200 p-3">
                <div className={`rounded-full p-2 ${style.bg}`}>
                  <Icon className={`h-4 w-4 ${style.color}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{entry.user}</span>
                    <span className="text-xs text-base-content/70">{timeAgo(entry.timestamp)}</span>
                  </div>
                  <p className="text-sm text-base-content/70">
                    {entry.action === 'ignore' && `Ignored ${entry.paramLabel}`}
                    {entry.action === 'acknowledge' && `Acknowledged ${entry.paramLabel}`}
                    {entry.action === 'escalate' && `Escalated ${entry.paramLabel}`}
                    {' '}({entry.value} {entry.unit}) on {entry.systemId}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
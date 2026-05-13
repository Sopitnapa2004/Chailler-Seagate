'use client';

import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Bell } from 'lucide-react';
import { mockChillerAlerts, ChillerAlert } from './mock-chiller-data';

interface AcknowledgeAlertButtonProps {
  alertId: number;
  acknowledged: boolean;
  onAcknowledge: (id: number) => void;
  size?: 'sm' | 'md';
}

export function AcknowledgeAlertButton({
  alertId,
  acknowledged,
  onAcknowledge,
  size = 'sm',
}: AcknowledgeAlertButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (acknowledged || loading) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 400));
    onAcknowledge(alertId);
    setLoading(false);
  };

  if (acknowledged) {
    return (
      <span className={`flex items-center gap-1 text-success font-medium ${size === 'sm' ? 'text-xs' : 'text-sm'}`}>
        <CheckCircle2 size={size === 'sm' ? 13 : 15} />
        Acknowledged
      </span>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={`btn btn-ghost btn-outline border-base-300 text-base-content/70 hover:border-primary hover:text-primary ${
        size === 'sm' ? 'btn-xs' : 'btn-sm'
      }`}
    >
      {loading ? (
        <span className="loading loading-spinner loading-xs" />
      ) : (
        <CheckCircle2 size={size === 'sm' ? 12 : 14} />
      )}
      Acknowledge
    </button>
  );
}

const SEV_STYLES = {
  Critical: { badge: 'badge-error',   icon: 'text-error',   bg: 'bg-error/5   border-error/20'   },
  Warning:  { badge: 'badge-warning', icon: 'text-warning', bg: 'bg-warning/5 border-warning/20' },
  Normal:   { badge: 'badge-success', icon: 'text-success', bg: 'bg-base-100  border-base-200'   },
};

export default function ChillerAlertFeed() {
  const [alerts, setAlerts] = useState<ChillerAlert[]>(mockChillerAlerts);

  const acknowledge = (id: number) =>
    setAlerts(prev => prev.map(a => (a.id === id ? { ...a, acknowledged: true } : a)));

  const acknowledgeAll = () =>
    setAlerts(prev => prev.map(a => ({ ...a, acknowledged: true })));

  const pending = alerts.filter(a => !a.acknowledged).length;

  return (
    <div className="card bg-base-100 shadow-md border border-base-200">
      <div className="card-body">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <h3 className="card-title text-base">Alerts</h3>
            {pending > 0 && (
              <span className="badge badge-error badge-sm">{pending} pending</span>
            )}
          </div>
          {pending > 0 && (
            <button
              onClick={acknowledgeAll}
              className="btn btn-ghost btn-xs text-base-content/50 hover:text-base-content"
            >
              <CheckCircle2 size={13} /> Acknowledge all
            </button>
          )}
        </div>

        {alerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-base-content/30">
            <Bell size={28} />
            <p className="text-sm mt-2">No alerts</p>
          </div>
        ) : (
          <div className="space-y-2">
            {alerts.map(alert => {
              const s = SEV_STYLES[alert.severity];
              return (
                <div
                  key={alert.id}
                  className={`flex items-start gap-3 border rounded-lg px-3 py-2.5 transition-opacity ${s.bg} ${
                    alert.acknowledged ? 'opacity-50' : ''
                  }`}
                >
                  <AlertTriangle size={15} className={`${s.icon} mt-0.5 shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`badge badge-outline badge-xs ${s.badge}`}>{alert.severity}</span>
                      <span className="font-medium text-sm truncate">{alert.unitId}</span>
                    </div>
                    <p className="text-sm text-base-content/80 mt-0.5">{alert.message}</p>
                    <p className="text-xs text-base-content/40 mt-0.5">{alert.group} · {alert.time}</p>
                  </div>
                  <AcknowledgeAlertButton
                    alertId={alert.id}
                    acknowledged={alert.acknowledged}
                    onAcknowledge={acknowledge}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

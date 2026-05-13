'use client';

import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';
import { mockAlerts, Alert } from '@/lib/mock-data';

const STORAGE_KEY = 'facility-alerts-v1';
const CURRENT_USER = 'Engineer';

type StoredAlert = Alert & {
  acknowledgedBy?: string;
  acknowledgedAt?: string;
  assignedTo?: string;
};

function parseStoredAlert(alert: any): StoredAlert {
  return {
    ...alert,
    timestamp: new Date(alert.timestamp),
    status: alert.status ?? 'Open',
    acknowledged: Boolean(alert.acknowledged),
  };
}

function loadAlerts(): StoredAlert[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = mockAlerts.map(alert => ({
        ...alert,
        acknowledged: alert.acknowledged ?? false,
        status: alert.status ?? 'Open',
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }

    return JSON.parse(raw).map(parseStoredAlert);
  } catch {
    return mockAlerts.map(alert => ({
      ...alert,
      timestamp: new Date(alert.timestamp),
      acknowledged: alert.acknowledged ?? false,
      status: alert.status ?? 'Open',
    }));
  }
}

function saveAlerts(alerts: StoredAlert[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(alerts));
  } catch {
    // ignore write failures
  }
}

export default function CriticalAlertBanner() {
  const [alerts, setAlerts] = useState<StoredAlert[]>([]);
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    const loaded = loadAlerts();
    setAlerts(loaded);
    setShowBanner(loaded.some(alert => alert.severity === 'Critical' && alert.status !== 'Resolved'));
  }, []);

  const criticalAlerts = useMemo(
    () => alerts.filter(alert => alert.severity === 'Critical' && alert.status !== 'Resolved'),
    [alerts]
  );

  const acknowledgeAll = () => {
    const next = alerts.map(alert =>
      alert.severity === 'Critical' && alert.status !== 'Resolved'
        ? {
            ...alert,
            acknowledged: true,
            acknowledgedBy: CURRENT_USER,
            acknowledgedAt: new Date().toISOString(),
            status: 'In Progress' as const,
          }
        : alert
    ) as StoredAlert[];
    saveAlerts(next);
    setAlerts(next);
    setShowBanner(false);
  };

  if (!showBanner || criticalAlerts.length === 0) return null;

  return (
    <div className="card bg-base-100 border border-error/20 shadow-sm rounded-3xl mb-6">
      <div className="card-body p-4 md:p-5 space-y-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-3">
            <div className="rounded-full bg-error/10 p-3 text-error">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-base-content">Critical Alerts Detected</h3>
              <p className="text-sm text-base-content/70 mt-1">
                {criticalAlerts.length} critical issue{criticalAlerts.length === 1 ? '' : 's'} need attention.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 justify-end">
            <button
              onClick={() => setShowBanner(false)}
              className="btn btn-sm btn-outline"
              aria-label="Dismiss critical alert banner"
            >
              <X size={16} />
            </button>
            <button
              onClick={acknowledgeAll}
              className="btn btn-sm btn-error"
            >
              Acknowledge All
            </button>
          </div>
        </div>

        <div className="grid gap-3">
          {criticalAlerts.map((alert) => (
            <div key={alert.id} className="rounded-2xl border border-base-200 bg-base-200 p-4">
              <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-sm font-semibold text-base-content">
                    {alert.system} — {alert.parameter ?? 'Unknown parameter'}
                  </p>
                  <p className="text-sm text-base-content/70">{alert.message}</p>
                </div>
                <div className="flex flex-col gap-1 text-xs text-base-content/60 mt-3 md:mt-0 md:text-right">
                  <span>Building: {alert.buildingId}</span>
                  <span>Confidence: {(alert.confidence * 100).toFixed(1)}%</span>
                  <span>{alert.timestamp.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

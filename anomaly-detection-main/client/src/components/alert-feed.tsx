'use client';

import { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import StatusBadge from '@/components/status-badge';
import { mockAlerts, Alert } from '@/lib/mock-data';

const STORAGE_KEY = 'facility-alerts-v1';
const ASSIGN_OPTIONS = ['PM Team', 'Operations Team', 'Electrical Team', 'Facility Contractor'] as const;
const CURRENT_USER = 'Engineer';

type AlertStatus = 'Open' | 'In Progress' | 'Resolved';

interface StoredAlert extends Alert {
  acknowledged: boolean;
  acknowledgedBy?: string;
  acknowledgedAt?: string;
  status: AlertStatus;
  assignedTo?: string;
}

function seedAlerts(): StoredAlert[] {
  return mockAlerts.map(alert => ({
    ...alert,
    acknowledged: alert.acknowledged ?? alert.status === 'Resolved',
    status: alert.status ?? 'Open',
  }));
}

function parseStoredAlert(alert: any): StoredAlert {
  return {
    ...alert,
    timestamp: new Date(alert.timestamp),
    status: alert.status ?? 'Open',
    acknowledged: Boolean(alert.acknowledged),
  };
}

function loadFromStorage(): StoredAlert[] {
  if (typeof window === 'undefined') return seedAlerts();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = seedAlerts();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }

    const stored: StoredAlert[] = JSON.parse(raw).map(parseStoredAlert);
    const storedIds = new Set(stored.map(alert => alert.id));
    const newAlerts = mockAlerts
      .filter(alert => !storedIds.has(alert.id))
      .map(alert => ({
        ...alert,
        acknowledged: alert.acknowledged ?? false,
        status: alert.status ?? 'Open',
      }));

    if (newAlerts.length > 0) {
      const merged = [...newAlerts, ...stored];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
      return merged;
    }

    return stored;
  } catch {
    return seedAlerts();
  }
}

function saveToStorage(alerts: StoredAlert[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(alerts));
  } catch {
    // ignore
  }
}

interface AlertFeedProps {
  buildingId?: string;
  equipmentId?: string;
  maxItems?: number;
  title?: string;
}

export default function AlertFeed({ buildingId, equipmentId, maxItems = 10, title = 'Alerts' }: AlertFeedProps) {
  const [alerts, setAlerts] = useState<StoredAlert[]>([]);
  const [filter, setFilter] = useState<'open' | 'all' | 'mine'>('open');
  const [assignTarget, setAssignTarget] = useState<string | null>(null);
  const [assignValue, setAssignValue] = useState('');

  const reload = useCallback(() => {
    let data = loadFromStorage();
    if (buildingId) data = data.filter(alert => alert.buildingId === buildingId);
    if (equipmentId) data = data.filter(alert => alert.equipmentId === equipmentId);
    data.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
    setAlerts(data);
  }, [buildingId, equipmentId]);

  useEffect(() => {
    reload();
  }, [reload]);

  const mutate = useCallback((id: string, patch: Partial<StoredAlert>) => {
    const all = loadFromStorage();
    const next = all.map(alert => (alert.id === id ? { ...alert, ...patch } : alert));
    saveToStorage(next);
    reload();
  }, [reload]);

  const handleAcknowledge = (id: string) => {
    mutate(id, {
      acknowledged: true,
      acknowledgedBy: CURRENT_USER,
      acknowledgedAt: new Date().toISOString(),
      status: 'In Progress',
    });
  };

  const handleAssign = (id: string) => {
    if (!assignValue) return;
    mutate(id, {
      assignedTo: assignValue,
      status: 'In Progress',
      acknowledged: true,
      acknowledgedBy: CURRENT_USER,
      acknowledgedAt: new Date().toISOString(),
    });
    setAssignTarget(null);
    setAssignValue('');
  };

  const handleResolve = (id: string) => mutate(id, { status: 'Resolved' });
  const handleReopen = (id: string) => mutate(id, {
    status: 'Open',
    acknowledged: false,
    acknowledgedBy: undefined,
    acknowledgedAt: undefined,
    assignedTo: undefined,
  });

  const openCount = alerts.filter(alert => alert.status !== 'Resolved').length;
  const criticalCount = alerts.filter(alert => alert.severity === 'Critical' && alert.status !== 'Resolved').length;

  const displayed = alerts
    .filter(alert => {
      if (filter === 'open') return alert.status !== 'Resolved';
      if (filter === 'mine') return alert.assignedTo === CURRENT_USER || alert.acknowledgedBy === CURRENT_USER;
      return true;
    })
    .slice(0, maxItems);

  const relativeTime = (timestamp: Date) => {
    const diff = Date.now() - timestamp.getTime();
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    if (hours > 0) return `${hours} hours ago`;
    if (minutes > 0) return `${minutes} minutes ago`;
    return 'just now';
  };

  return (
    <div className="card bg-base-100 shadow-md border border-base-200">
      <div className="card-body p-0">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-base-200">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <h3 className="card-title text-lg">{title}</h3>
              {criticalCount > 0 && <span className="badge badge-error badge-sm">{criticalCount} Critical</span>}
              {openCount > 0 && <span className="badge badge-warning badge-sm">{openCount} Open</span>}
            </div>
            <div className="flex items-center gap-2 text-sm text-base-content/70">
              {buildingId && <span>Building: {buildingId}</span>}
              {equipmentId && <span>Equipment ID: {equipmentId}</span>}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={reload} className="btn btn-ghost btn-xs gap-1">
              <RefreshCw size={14} /> Refresh
            </button>
            <div className="join">
              <button className={`btn btn-xs ${filter === 'open' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setFilter('open')}>Open</button>
              <button className={`btn btn-xs ${filter === 'mine' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setFilter('mine')}>Mine</button>
              <button className={`btn btn-xs ${filter === 'all' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setFilter('all')}>All</button>
            </div>
          </div>
        </div>

        <div className="divide-y divide-base-200">
          {displayed.length === 0 ? (
            <div className="p-6 text-center text-sm text-base-content/60">No alerts match the current filter.</div>
          ) : displayed.map(alert => (
            <div key={alert.id} className={`p-4 sm:p-5 ${alert.status === 'Resolved' ? 'bg-base-200/70' : alert.severity === 'Critical' ? 'bg-error/5' : alert.severity === 'Warning' ? 'bg-warning/5' : ''} ${alert.status !== 'Resolved' ? 'border-l-4' : ''} ${alert.severity === 'Critical' ? 'border-error' : alert.severity === 'Warning' ? 'border-warning' : 'border-success'}`}>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={alert.status === 'Resolved' ? 'Normal' : alert.severity} />
                    <span className="font-medium text-sm">{alert.message}</span>
                    <span className="badge badge-outline badge-sm">{alert.status}</span>
                  </div>
                  <div className="mt-2 text-xs text-base-content/60 flex flex-wrap gap-3">
                    <span>{alert.system}</span>
                    <span>{alert.buildingId}</span>
                    {alert.parameter && <span>{alert.parameter}</span>}
                    <span>{relativeTime(alert.timestamp)}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {alert.assignedTo && <span className="badge badge-outline badge-info badge-sm">Assigned: {alert.assignedTo}</span>}
                  {alert.acknowledgedBy && <span className="badge badge-outline badge-success badge-sm">By {alert.acknowledgedBy}</span>}
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
                <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
                  {assignTarget === alert.id ? (
                    <div className="flex items-center gap-2">
                      <select className="select select-bordered w-full" value={assignValue} onChange={e => setAssignValue(e.target.value)}>
                        <option value="">Select a team</option>
                        {ASSIGN_OPTIONS.map(option => <option key={option} value={option}>{option}</option>)}
                      </select>
                      <button className="btn btn-sm btn-primary" onClick={() => handleAssign(alert.id)}>Assign</button>
                      <button className="btn btn-sm btn-ghost" onClick={() => setAssignTarget(null)}>Cancel</button>
                    </div>
                  ) : (
                    <button className="btn btn-sm btn-outline" onClick={() => setAssignTarget(alert.id)}>
                      Assign Team
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 justify-end">
                  {alert.status !== 'Resolved' && (
                    <button className="btn btn-sm btn-success" onClick={() => handleResolve(alert.id)}>
                      Resolve
                    </button>
                  )}
                  {alert.status === 'Resolved' ? (
                    <button className="btn btn-sm btn-ghost" onClick={() => handleReopen(alert.id)}>
                      Reopen
                    </button>
                  ) : (
                    <button className="btn btn-sm btn-outline" onClick={() => handleAcknowledge(alert.id)}>
                      Acknowledge
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

'use client';

import { useEffect, useMemo, useState } from 'react';
import { Download, Filter, Calendar } from 'lucide-react';
import StatusBadge from '@/components/status-badge';
import { Alert, mockAlerts } from '@/lib/mock-data';

const STORAGE_KEY = 'facility-alerts-v1';
const SYSTEMS = ['All', 'AHU', 'Chiller'];
const SEVERITIES = ['All', 'Critical', 'Warning', 'Normal'];

type StoredAlert = Alert & {
  acknowledgedBy?: string;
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

function loadAlertHistory(): StoredAlert[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = mockAlerts.map(alert => ({
        ...alert,
        timestamp: new Date(alert.timestamp),
        status: alert.status ?? 'Open',
        acknowledged: alert.acknowledged ?? false,
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }

    return JSON.parse(raw).map(parseStoredAlert);
  } catch {
    return mockAlerts.map(alert => ({
      ...alert,
      timestamp: new Date(alert.timestamp),
      status: alert.status ?? 'Open',
      acknowledged: alert.acknowledged ?? false,
    }));
  }
}

export default function AlertHistoryPage() {
  const [alerts, setAlerts] = useState<StoredAlert[]>([]);
  const [system, setSystem] = useState('All');
  const [severity, setSeverity] = useState('All');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [page, setPage] = useState(1);
  const PER_PAGE = 10;

  useEffect(() => {
    setAlerts(loadAlertHistory());
  }, []);

  const filtered = useMemo(() => {
    return alerts.filter(alert => {
      const matchesSystem = system === 'All' || alert.system === system;
      const matchesSeverity = severity === 'All' || alert.severity === severity;
      const matchesStartDate = !startDate || new Date(alert.timestamp) >= new Date(startDate);
      const matchesEndDate = !endDate || new Date(alert.timestamp) <= new Date(endDate + 'T23:59:59');
      return matchesSystem && matchesSeverity && matchesStartDate && matchesEndDate;
    });
  }, [alerts, system, severity, startDate, endDate]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const paged = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const exportCSV = () => {
    const header = 'ID,System,Severity,Confidence,Message,Status,Building,Assigned To,Acknowledged,Timestamp';
    const rows = filtered.map(alert =>
      `${alert.id},${alert.system},${alert.severity},${alert.confidence},"${alert.message}",${alert.status},${alert.buildingId},${alert.assignedTo ?? ''},${alert.acknowledged ? 'Yes' : 'No'},"${alert.timestamp.toISOString()}"`
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `alert-history-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const clearFilters = () => {
    setSystem('All');
    setSeverity('All');
    setStartDate('');
    setEndDate('');
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <h1 className="text-3xl font-bold">Alert History</h1>
        <div className="badge badge-primary badge-outline">Local Storage</div>
      </div>

      <div className="card bg-base-100 shadow-md border border-base-200">
        <div className="card-body p-4">
          <div className="flex flex-wrap items-center gap-4 mb-3">
            <Filter size={16} className="text-base-content/50" />
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">System:</span>
              <select className="select select-bordered select-sm"
                value={system}
                onChange={(e) => { setSystem(e.target.value); setPage(1); }}
              >
                {SYSTEMS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Severity:</span>
              <select className="select select-bordered select-sm"
                value={severity}
                onChange={(e) => { setSeverity(e.target.value); setPage(1); }}
              >
                {SEVERITIES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={14} className="text-base-content/50" />
              <span className="text-sm font-medium">Date:</span>
              <input
                type="date"
                className="input input-bordered input-sm"
                value={startDate}
                onChange={(e) => { setStartDate(e.target.value); setPage(1); }}
              />
              <span className="text-sm">to</span>
              <input
                type="date"
                className="input input-bordered input-sm"
                value={endDate}
                onChange={(e) => { setEndDate(e.target.value); setPage(1); }}
              />
            </div>
            <button onClick={clearFilters} className="btn btn-ghost btn-sm">
              Clear Filters
            </button>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-base-content/50">
              Showing {paged.length} of {filtered.length} alerts
            </span>
            <button onClick={exportCSV} className="btn btn-outline btn-sm gap-2">
              <Download size={14} /> Export CSV
            </button>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 shadow-md border border-base-200">
        <div className="card-body p-0">
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr className="bg-base-200">
                  <th>Severity</th>
                  <th>System</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Building</th>
                  <th>Assigned To</th>
                  <th className="text-center">Confidence</th>
                  <th>Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {paged.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-8 text-base-content/50">
                      No alerts found matching the current filters
                    </td>
                  </tr>
                ) : (
                  paged.map(alert => (
                    <tr key={alert.id} className="hover:bg-base-200/50">
                      <td><StatusBadge status={alert.severity} /></td>
                      <td className="font-medium">{alert.system}</td>
                      <td className="text-sm max-w-md">
                        <div className="truncate" title={alert.message}>
                          {alert.message}
                        </div>
                        {alert.parameter && (
                          <div className="text-xs text-base-content/60 mt-1">
                            Parameter: {alert.parameter}
                          </div>
                        )}
                      </td>
                      <td className="font-medium">{alert.status}</td>
                      <td>{alert.buildingId}</td>
                      <td>{alert.assignedTo ?? '-'}</td>
                      <td className="text-center">
                        <div className="flex flex-col items-center gap-1">
                          <progress
                            className={`progress w-20 ${
                              alert.confidence > 0.8 ? 'progress-success' :
                              alert.confidence > 0.6 ? 'progress-warning' : 'progress-error'
                            }`}
                            value={alert.confidence}
                            max="1"
                          />
                          <span className="text-xs font-mono">
                            {(alert.confidence * 100).toFixed(1)}%
                          </span>
                        </div>
                      </td>
                      <td className="text-sm">
                        <div>{alert.timestamp.toLocaleDateString('en-US')}</div>
                        <div className="text-xs text-base-content/60">
                          {alert.timestamp.toLocaleTimeString('en-US', { hour12: false })}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-base-content/60">
            Page {page} of {totalPages} ({filtered.length} total alerts)
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="btn btn-sm btn-outline"
            >
              Previous
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNum = Math.max(1, Math.min(totalPages - 4, page - 2)) + i;
              if (pageNum > totalPages) return null;
              return (
                <button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`btn btn-sm ${page === pageNum ? 'btn-primary' : 'btn-outline'}`}
                >
                  {pageNum}
                </button>
              );
            })}
            <button
              onClick={() => setPage(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
              className="btn btn-sm btn-outline"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

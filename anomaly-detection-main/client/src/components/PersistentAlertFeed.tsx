'use client';

import { useEffect, useState, useCallback } from 'react';
import { AlertTriangle, CheckCircle, RotateCcw, Clock, User } from 'lucide-react';
import StatusBadge from '@/components/status-badge';
import { AlertRecord, loadAlerts, acknowledgeAlert, updateAlertStatus } from '@/lib/mock-data-full';

const ENGINEER_NAME = 'วิศวกร';
const ASSIGN_OPTIONS = ['ทีม PM', 'ทีม Operations', 'ทีม Electrical', 'ผู้รับเหมา'];

interface PersistentAlertFeedProps {
  buildingId?: string;
  equipmentId?: string;
  maxItems?: number;
}

export default function PersistentAlertFeed({ buildingId, equipmentId, maxItems }: PersistentAlertFeedProps) {
  const [alerts, setAlerts] = useState<AlertRecord[]>([]);
  const [filter, setFilter] = useState<'all' | 'open' | 'mine'>('open');
  const [assignTarget, setAssignTarget] = useState<string | null>(null);
  const [assignValue, setAssignValue] = useState('');

  const reload = useCallback(() => {
    let data = loadAlerts();
    if (buildingId) data = data.filter(a => a.buildingId === buildingId);
    if (equipmentId) data = data.filter(a => a.equipmentId === equipmentId);
    data.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    setAlerts(data);
  }, [buildingId, equipmentId]);

  useEffect(() => { reload(); }, [reload]);

  const handleAcknowledge = (id: string) => {
    const updated = acknowledgeAlert(id, ENGINEER_NAME);
    setAlerts(buildingId ? updated.filter(a => a.buildingId === buildingId) : updated);
  };

  const handleStatusChange = (id: string, status: AlertRecord['status']) => {
    const updated = updateAlertStatus(id, status);
    setAlerts(buildingId ? updated.filter(a => a.buildingId === buildingId) : updated);
  };

  const handleAssign = (id: string) => {
    if (!assignValue) return;
    const updated = updateAlertStatus(id, 'In Progress', assignValue);
    setAlerts(buildingId ? updated.filter(a => a.buildingId === buildingId) : updated);
    setAssignTarget(null);
    setAssignValue('');
  };

  const displayed = alerts.filter(a => {
    if (filter === 'open') return a.status !== 'Resolved';
    if (filter === 'mine') return a.assignedTo === ENGINEER_NAME || a.acknowledgedBy === ENGINEER_NAME;
    return true;
  }).slice(0, maxItems);

  const openCount = alerts.filter(a => a.status === 'Open').length;
  const criticalCount = alerts.filter(a => a.severity === 'Critical' && a.status !== 'Resolved').length;

  const severityIcon = (s: AlertRecord['severity']) =>
    s === 'Critical' ? <AlertTriangle size={14} className="text-error" />
    : s === 'Warning' ? <AlertTriangle size={14} className="text-warning" />
    : <CheckCircle size={14} className="text-success" />;

  const statusColor = (s: AlertRecord['status']) =>
    s === 'Open' ? 'badge-error' : s === 'In Progress' ? 'badge-warning' : 'badge-success';

  const relativeTime = (iso: string) => {
    const diff = Date.now() - new Date(iso).getTime();
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    return h > 0 ? `${h} ชม.ที่แล้ว` : `${m} นาทีที่แล้ว`;
  };

  return (
    <div className="card bg-base-100 shadow-md border border-base-200">
      <div className="card-body p-0">
        {/* Header */}
        <div className="flex items-center justify-between p-5 pb-3 border-b border-base-200">
          <div className="flex items-center gap-3">
            <h3 className="card-title text-lg">Alerts</h3>
            {criticalCount > 0 && (
              <span className="badge badge-error gap-1 animate-pulse">
                <AlertTriangle size={10} /> {criticalCount} Critical
              </span>
            )}
            {openCount > 0 && (
              <span className="badge badge-outline">{openCount} Open</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={reload} className="btn btn-ghost btn-xs gap-1">
              <RotateCcw size={12} /> Refresh
            </button>
            <div className="join">
              {(['open','all','mine'] as const).map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`btn btn-xs join-item ${filter === f ? 'btn-primary' : 'btn-outline'}`}>
                  {f === 'open' ? 'เปิดอยู่' : f === 'all' ? 'ทั้งหมด' : 'ของฉัน'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Alert list */}
        <div className="divide-y divide-base-200">
          {displayed.length === 0 ? (
            <div className="py-12 text-center">
              <CheckCircle size={32} className="text-success mx-auto mb-2" />
              <p className="text-sm text-base-content/50">ไม่มี alert ในตอนนี้</p>
            </div>
          ) : displayed.map(alert => (
            <div key={alert.id} className={`p-4 hover:bg-base-50 transition-colors ${
              alert.severity === 'Critical' && alert.status !== 'Resolved' ? 'border-l-4 border-error' :
              alert.severity === 'Warning' && alert.status !== 'Resolved' ? 'border-l-4 border-warning' : ''
            }`}>
              <div className="flex items-start gap-3">
                <div className="pt-0.5">{severityIcon(alert.severity)}</div>
                <div className="flex-1 min-w-0">
                  {/* Top row */}
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-medium text-sm truncate">{alert.equipmentName}</span>
                    <span className={`badge badge-xs ${statusColor(alert.status)}`}>{alert.status}</span>
                    <StatusBadge status={alert.severity as any} />
                    <span className="text-xs font-mono text-base-content/50 ml-auto">
                      {(alert.confidence * 100).toFixed(0)}% confidence
                    </span>
                  </div>
                  {/* Message */}
                  <p className="text-sm text-base-content/80 mb-2">{alert.message}</p>
                  {/* Parameter + time */}
                  <div className="flex flex-wrap items-center gap-3 text-xs text-base-content/50 mb-2">
                    <span className="font-mono bg-base-200 px-1.5 py-0.5 rounded">{alert.parameter}</span>
                    <span className="flex items-center gap-1"><Clock size={10} /> {relativeTime(alert.timestamp)}</span>
                    {alert.acknowledgedBy && (
                      <span className="flex items-center gap-1"><User size={10} /> รับรู้โดย {alert.acknowledgedBy}</span>
                    )}
                    {alert.assignedTo && (
                      <span className="flex items-center gap-1 text-primary"><User size={10} /> มอบหมาย: {alert.assignedTo}</span>
                    )}
                  </div>

                  {/* Assign dropdown */}
                  {assignTarget === alert.id && (
                    <div className="flex items-center gap-2 mb-2">
                      <select className="select select-bordered select-xs flex-1"
                        value={assignValue} onChange={e => setAssignValue(e.target.value)}>
                        <option value="">เลือกทีม...</option>
                        {ASSIGN_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                      </select>
                      <button onClick={() => handleAssign(alert.id)} className="btn btn-primary btn-xs" disabled={!assignValue}>ยืนยัน</button>
                      <button onClick={() => setAssignTarget(null)} className="btn btn-ghost btn-xs">ยกเลิก</button>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex flex-wrap gap-2">
                    {!alert.acknowledged && (
                      <button onClick={() => handleAcknowledge(alert.id)} className="btn btn-primary btn-xs">
                        รับรู้
                      </button>
                    )}
                    {alert.status === 'Open' && alert.acknowledged && (
                      <>
                        <button onClick={() => setAssignTarget(alert.id)} className="btn btn-outline btn-xs">
                          มอบหมาย
                        </button>
                        <button onClick={() => handleStatusChange(alert.id, 'In Progress')} className="btn btn-warning btn-xs">
                          กำลังดำเนิน
                        </button>
                      </>
                    )}
                    {alert.status === 'In Progress' && (
                      <button onClick={() => handleStatusChange(alert.id, 'Resolved')} className="btn btn-success btn-xs">
                        แก้ไขแล้ว
                      </button>
                    )}
                    {alert.status === 'Resolved' && (
                      <span className="badge badge-success">ปิดแล้ว</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

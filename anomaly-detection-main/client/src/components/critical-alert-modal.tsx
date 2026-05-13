'use client';

import { useState, useEffect } from 'react';
import { AlertTriangle, X, ExternalLink } from 'lucide-react';
import { Alert } from '@/lib/mock-data';
import Link from 'next/link';

interface CriticalAlertModalProps {
  alerts: Alert[];
}

export default function CriticalAlertModal({ alerts }: CriticalAlertModalProps) {
  const criticals = alerts.filter(a => a.severity === 'Critical');
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (criticals.length > 0 && !dismissed) {
      const timer = setTimeout(() => setOpen(true), 800);
      return () => clearTimeout(timer);
    }
  }, [criticals.length, dismissed]);

  if (criticals.length === 0 || !open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.55)' }}
      onClick={e => { if (e.target === e.currentTarget) { setOpen(false); setDismissed(true); } }}
    >
      <div className="card bg-base-100 border border-error/40 shadow-2xl w-full max-w-lg animate-in fade-in zoom-in-95 duration-200">
        <div className="card-body p-0">
          <div className="flex items-center gap-3 bg-error/10 border-b border-error/20 px-5 py-4 rounded-t-2xl">
            <span className="relative flex h-9 w-9 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-error opacity-40" />
              <span className="relative inline-flex h-9 w-9 rounded-full bg-error/15 items-center justify-center">
                <AlertTriangle size={18} className="text-error" />
              </span>
            </span>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-base text-error">Critical Anomaly Detected</h3>
              <p className="text-xs text-base-content/60 mt-0.5">
                {criticals.length} critical alert{criticals.length > 1 ? 's' : ''} require immediate attention
              </p>
            </div>
            <button
              onClick={() => { setOpen(false); setDismissed(true); }}
              className="btn btn-ghost btn-xs btn-square text-base-content/40 hover:text-base-content"
            >
              <X size={16} />
            </button>
          </div>

          <div className="px-5 py-4 space-y-3 max-h-72 overflow-y-auto">
            {criticals.map(alert => (
              <div
                key={alert.id}
                className="flex items-start gap-3 bg-error/5 border border-error/15 rounded-xl px-4 py-3"
              >
                <AlertTriangle size={14} className="text-error mt-0.5 shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium leading-snug">{alert.message}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="badge badge-outline badge-error badge-xs">{alert.system}</span>
                    <span className="text-xs text-base-content/50">
                      Confidence: {(alert.confidence * 100).toFixed(0)}%
                    </span>
                    <span className="text-xs text-base-content/40">
                      {alert.timestamp.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 px-5 py-4 border-t border-base-200 rounded-b-2xl">
            <button
              onClick={() => { setOpen(false); setDismissed(true); }}
              className="btn btn-ghost btn-sm text-base-content/50"
            >
              Dismiss
            </button>
            <Link
              href="/alert-history"
              onClick={() => setOpen(false)}
              className="btn btn-error btn-sm gap-2"
            >
              <ExternalLink size={14} />
              View Alert History
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

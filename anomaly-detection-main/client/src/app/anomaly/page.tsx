'use client';
import Link from 'next/link';
import { Building2, AlertTriangle, CheckCircle } from 'lucide-react';

const BUILDINGS = [
  { id: 'B1', name: 'Building 1', chillers: 3, ahus: 12, critical: 0, warning: 1 },
  { id: 'B2', name: 'Building 2', chillers: 2, ahus: 8, critical: 1, warning: 0 },
  { id: 'B3', name: 'Building 3', chillers: 4, ahus: 16, critical: 0, warning: 2 },
  { id: 'B4', name: 'Building 4', chillers: 2, ahus: 6, critical: 0, warning: 0 },
  { id: 'B5', name: 'Building 5', chillers: 3, ahus: 10, critical: 0, warning: 1 },
  { id: 'B6', name: 'Building 6', chillers: 2, ahus: 8, critical: 2, warning: 1 },
];

export default function AnomalyPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <h1 className="text-3xl font-bold">Anomaly Detection</h1>
        <div className="badge badge-primary badge-outline animate-pulse">Live</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {BUILDINGS.map(b => {
          const hasCritical = b.critical > 0;
          const hasWarning = b.warning > 0;
          const statusColor = hasCritical ? 'border-error' : hasWarning ? 'border-warning' : 'border-success';

          return (
            <Link key={b.id} href={`/anomaly/${b.id}`}>
              <div className={`card bg-base-100 shadow-md border-2 ${statusColor} cursor-pointer hover:shadow-lg transition-shadow`}>
                <div className="card-body p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Building2 size={24} className="text-primary" />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold">{b.name}</h2>
                        <p className="text-sm text-base-content/60">
                          {b.chillers} Chillers · {b.ahus} AHUs
                        </p>
                      </div>
                    </div>
                    {hasCritical ? (
                      <div className="badge badge-error gap-1">
                        <AlertTriangle size={12} /> {b.critical} Critical
                      </div>
                    ) : hasWarning ? (
                      <div className="badge badge-warning gap-1">
                        <AlertTriangle size={12} /> {b.warning} Warning
                      </div>
                    ) : (
                      <div className="badge badge-success gap-1">
                        <CheckCircle size={12} /> Normal
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

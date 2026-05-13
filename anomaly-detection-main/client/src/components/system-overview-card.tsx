'use client';

import { mockSystemStatus } from '@/lib/mock-data';

export default function SystemOverviewCard() {
  const { totalSystems, normal, warning, critical } = mockSystemStatus;

  const normalPercent = (normal / totalSystems) * 100;
  const warningPercent = (warning / totalSystems) * 100;
  const criticalPercent = (critical / totalSystems) * 100;

  return (
    <div className="card bg-base-100 shadow-md border border-base-200">
      <div className="card-body">
        <div className="flex items-center justify-between">
          <h3 className="card-title text-lg">System Overview</h3>
          <div className="badge badge-success badge-outline animate-pulse">Live</div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-base-content">{totalSystems}</div>
            <div className="text-sm text-base-content/70">Total Systems</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">{normal}</div>
            <div className="text-sm text-base-content/70">Normal</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning">{warning}</div>
            <div className="text-sm text-base-content/70">Warning</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-error">{critical}</div>
            <div className="text-sm text-base-content/70">Critical</div>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-sm font-medium mb-2">Health Distribution</p>
          <div className="flex h-4 rounded-full overflow-hidden bg-base-200">
            <div
              className="bg-success transition-all duration-300"
              style={{ width: `${normalPercent}%` }}
            ></div>
            <div
              className="bg-warning transition-all duration-300"
              style={{ width: `${warningPercent}%` }}
            ></div>
            <div
              className="bg-error transition-all duration-300"
              style={{ width: `${criticalPercent}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs mt-1 text-base-content/60">
            <span>Normal {normalPercent.toFixed(0)}%</span>
            <span>Warning {warningPercent.toFixed(0)}%</span>
            <span>Critical {criticalPercent.toFixed(0)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
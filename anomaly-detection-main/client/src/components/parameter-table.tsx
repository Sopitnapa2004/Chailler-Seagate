'use client';

import StatusBadge from './status-badge';
import { mockChillerParameters } from '@/lib/mock-data';

export default function ParameterTable() {
  return (
    <div className="card bg-base-100 shadow-md border border-base-200">
      <div className="card-body">
        <div className="flex items-center justify-between">
          <h3 className="card-title text-lg">Chiller Parameters</h3>
          <div className="badge badge-primary badge-outline animate-pulse">Live</div>
        </div>

        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr className="bg-base-200">
                <th className="text-left">Parameter</th>
                <th className="text-right">Value</th>
                <th className="text-center">Threshold</th>
                <th className="text-center">Status</th>
                <th className="text-center">Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {mockChillerParameters.map(param => (
                <tr key={param.id} className="hover:bg-base-200/50">
                  <td className="font-medium">{param.name}</td>
                  <td className="text-right font-mono">
                    {param.value} <span className="text-sm text-base-content/70">{param.unit}</span>
                  </td>
                  <td className="text-center text-sm">
                    {param.threshold.min} - {param.threshold.max} <span className="text-xs text-base-content/70">{param.unit}</span>
                  </td>
                  <td className="text-center">
                    <StatusBadge status={param.status} />
                  </td>
                  <td className="text-center text-sm text-base-content/60">
                    {param.lastUpdated.toLocaleTimeString('en-US', { hour12: false })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
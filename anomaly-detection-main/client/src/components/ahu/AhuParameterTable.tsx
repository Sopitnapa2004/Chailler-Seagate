'use client';

import { useMemo } from 'react';
import { mockAHUChannels } from '@/lib/mock-data';
import StatusBadge from '@/components/status-badge';

const DEFAULT_THRESHOLDS: Record<string, { min: number; max: number; unit: string }> = {
  ahu_sat: { min: 22,   max: 26,   unit: '°C'   },
  ahu_rat: { min: 22,   max: 25,   unit: '°C'   },
  ahu_oat: { min: 25,   max: 38,   unit: '°C'   },
  ahu_sah: { min: 45,   max: 60,   unit: '%'    },
  ahu_rah: { min: 45,   max: 65,   unit: '%'    },
  ahu_saf: { min: 1100, max: 1300, unit: 'CFM'  },
  ahu_raf: { min: 1050, max: 1250, unit: 'CFM'  },
  ahu_fpd: { min: 0.30, max: 0.50, unit: 'inWC' },
};

interface AhuParameterTableProps {
  unitId?: string;
}

export default function AhuParameterTable({ unitId }: AhuParameterTableProps) {
  const thresholds = useMemo<Record<string, { min: number; max: number; unit: string }>>(() => {
    if (typeof window === 'undefined') return DEFAULT_THRESHOLDS;
    try {
      const raw = localStorage.getItem('facility-thresholds-v1');
      if (!raw) return DEFAULT_THRESHOLDS;
      const cfg = JSON.parse(raw);
      return {
        ahu_sat: { ...DEFAULT_THRESHOLDS.ahu_sat, max: cfg.ahuSupplyTempMax ?? DEFAULT_THRESHOLDS.ahu_sat.max },
        ahu_rat: { ...DEFAULT_THRESHOLDS.ahu_rat, max: cfg.ahuReturnTempMax ?? DEFAULT_THRESHOLDS.ahu_rat.max },
        ahu_oat: DEFAULT_THRESHOLDS.ahu_oat,
        ahu_sah: DEFAULT_THRESHOLDS.ahu_sah,
        ahu_rah: DEFAULT_THRESHOLDS.ahu_rah,
        ahu_saf: DEFAULT_THRESHOLDS.ahu_saf,
        ahu_raf: DEFAULT_THRESHOLDS.ahu_raf,
        ahu_fpd: { ...DEFAULT_THRESHOLDS.ahu_fpd, max: cfg.ahuFilterDpMax ?? DEFAULT_THRESHOLDS.ahu_fpd.max },
      };
    } catch {
      return DEFAULT_THRESHOLDS;
    }
  }, []);

  const criticalCount = mockAHUChannels.filter(ch => ch.status === 'Critical').length;
  const warningCount = mockAHUChannels.filter(ch => ch.status === 'Warning').length;

  return (
    <div className="card bg-base-100 shadow-md border border-base-200">
      <div className="card-body">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <h3 className="card-title text-lg">AHU Sensor Values</h3>
            {unitId && <span className="badge badge-primary badge-outline text-xs">{unitId}</span>}
          </div>

          <div className="flex items-center gap-2">
            {criticalCount > 0 && <span className="badge badge-error badge-sm">{criticalCount} Critical</span>}
            {warningCount > 0 && <span className="badge badge-warning badge-sm">{warningCount} Warning</span>}
            <div className="badge badge-primary badge-outline animate-pulse">Live</div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="table table-zebra w-full text-sm">
            <thead>
              <tr className="bg-base-200">
                <th>Parameter</th>
                <th className="text-right">ค่าปัจจุบัน</th>
                <th className="text-center">Min threshold</th>
                <th className="text-center">Max threshold</th>
                <th className="text-center">Status</th>
                <th className="text-center">อัปเดต</th>
              </tr>
            </thead>
            <tbody>
              {mockAHUChannels.map(ch => {
                const thresh = thresholds[ch.id];
                const outOfRange = thresh && (ch.value < thresh.min || ch.value > thresh.max);
                return (
                  <tr key={ch.id} className={`hover:bg-base-200/50 ${ch.status === 'Critical' ? 'bg-error/5' : ch.status === 'Warning' ? 'bg-warning/5' : ''}`}>
                    <td className="font-medium">{ch.name}</td>
                    <td className="text-right font-mono">
                      <span className={outOfRange ? 'text-error font-bold' : ''}>{ch.value}</span>
                      <span className="text-xs text-base-content/50"> {ch.unit}</span>
                    </td>
                    <td className="text-center font-mono text-xs text-base-content/60">
                      {thresh ? `${thresh.min} ${thresh.unit}` : '—'}
                    </td>
                    <td className="text-center font-mono text-xs text-base-content/60">
                      {thresh ? `${thresh.max} ${thresh.unit}` : '—'}
                    </td>
                    <td className="text-center">
                      <StatusBadge status={ch.status} />
                    </td>
                    <td className="text-center text-xs text-base-content/50">
                      {ch.lastUpdated.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

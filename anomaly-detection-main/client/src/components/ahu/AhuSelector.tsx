'use client';

import { mockAHUUnits } from '@/lib/mock-data';

const STATUS_COLOR = {
  Normal:   'btn-success',
  Warning:  'btn-warning',
  Critical: 'btn-error',
} as const;

interface AhuSelectorProps {
  selected: string;
  onSelect: (unitId: string) => void;
}

export default function AhuSelector({ selected, onSelect }: AhuSelectorProps) {
  return (
    <div className="card bg-base-100 shadow-md border border-base-200">
      <div className="card-body p-4">
        <h3 className="card-title text-base mb-1">AHU Unit Selector</h3>
        <div className="flex flex-wrap gap-2">
          {mockAHUUnits.map(unit => (
            <button
              key={unit.id}
              onClick={() => onSelect(unit.id)}
              title={unit.location}
              className={`btn btn-sm ${
                selected === unit.id
                  ? STATUS_COLOR[unit.status]
                  : 'btn-outline border-base-300'
              }`}
            >
              {unit.id}
              {unit.status !== 'Normal' && (
                <span className={`ml-1 inline-block w-2 h-2 rounded-full ${
                  unit.status === 'Critical' ? 'bg-error' : 'bg-warning'
                }`} />
              )}
            </button>
          ))}
        </div>
        <p className="text-xs text-base-content/40 mt-2">
          {mockAHUUnits.find(u => u.id === selected)?.location}
        </p>
      </div>
    </div>
  );
}

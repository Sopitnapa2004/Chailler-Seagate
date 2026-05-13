'use client';

import { mockChillerUnits, ChillerUnit } from '@/components/chiller/mock-chiller-data';

const STATUS_STYLES = {
  Normal:   { btn: 'btn-success',  dot: 'bg-success'  },
  Warning:  { btn: 'btn-warning',  dot: 'bg-warning'  },
  Critical: { btn: 'btn-error',    dot: 'bg-error'    },
} as const;

interface ChillerSelectorProps {
  selected: string | null;
  onSelect: (id: string | null) => void;
}

function UnitGroup({
  label,
  units,
  selected,
  onSelect,
}: {
  label: string;
  units: ChillerUnit[];
  selected: string | null;
  onSelect: (id: string | null) => void;
}) {
  return (
    <div>
      <p className="text-xs text-base-content/50 uppercase tracking-wide mb-2">{label}</p>
      <div className="flex flex-wrap gap-2">
        {units.map(u => {
          const isSelected = selected === u.id;
          const s = STATUS_STYLES[u.status];
          return (
            <button
              key={u.id}
              onClick={() => onSelect(isSelected ? null : u.id)}
              title={`${u.status} — ${u.load}% load`}
              className={`btn btn-sm gap-1 ${isSelected ? s.btn : 'btn-outline border-base-300'}`}
            >
              {u.status !== 'Normal' && (
                <span className={`w-1.5 h-1.5 rounded-full ${s.dot} ${u.status === 'Critical' ? 'animate-pulse' : ''}`} />
              )}
              {u.id}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ChillerSelector({ selected, onSelect }: ChillerSelectorProps) {
  const hvac    = mockChillerUnits.filter(u => u.group === 'B6 HVAC');
  const process = mockChillerUnits.filter(u => u.group === 'B6 Process');

  const selectedUnit = mockChillerUnits.find(u => u.id === selected);

  return (
    <div className="card bg-base-100 shadow-md border border-base-200">
      <div className="card-body p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="card-title text-base">Chiller Selector</h3>
          {selected && (
            <button
              onClick={() => onSelect(null)}
              className="btn btn-ghost btn-xs text-base-content/40 hover:text-base-content"
            >
              Clear
            </button>
          )}
        </div>

        <UnitGroup label="B6 HVAC"    units={hvac}    selected={selected} onSelect={onSelect} />
        <UnitGroup label="B6 Process" units={process} selected={selected} onSelect={onSelect} />

        {selectedUnit && (
          <div className="flex flex-wrap gap-6 text-sm bg-base-200/60 rounded-xl px-4 py-3">
            <div>
              <span className="text-xs text-base-content/50 block">Unit</span>
              <span className="font-semibold">{selectedUnit.id}</span>
            </div>
            <div>
              <span className="text-xs text-base-content/50 block">Group</span>
              <span>{selectedUnit.group}</span>
            </div>
            <div>
              <span className="text-xs text-base-content/50 block">Status</span>
              <span className={`font-medium ${
                selectedUnit.status === 'Normal'   ? 'text-success' :
                selectedUnit.status === 'Warning'  ? 'text-warning' : 'text-error'
              }`}>{selectedUnit.status}</span>
            </div>
            <div>
              <span className="text-xs text-base-content/50 block">Capacity</span>
              <span>{selectedUnit.capacity.toLocaleString()} tons</span>
            </div>
            <div>
              <span className="text-xs text-base-content/50 block">Load</span>
              <span>{selectedUnit.load}%</span>
            </div>
            <div>
              <span className="text-xs text-base-content/50 block">Power input</span>
              <span>{selectedUnit.kwInput.toLocaleString()} kW</span>
            </div>
          </div>
        )}

        <div className="flex items-center gap-4 text-xs text-base-content/50">
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-success" />Normal</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-warning" />Warning</span>
          <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-error animate-pulse" />Critical</span>
        </div>
      </div>
    </div>
  );
}

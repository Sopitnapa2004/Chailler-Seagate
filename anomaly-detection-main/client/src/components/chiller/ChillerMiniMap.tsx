'use client';

import { useState } from 'react';
import { mockChillerUnits, ChillerUnit, ChillerStatus } from './mock-chiller-data';

const STATUS_COLOR: Record<ChillerStatus, string> = {
  Normal:   'bg-success',
  Warning:  'bg-warning',
  Critical: 'bg-error',
};

const STATUS_TEXT: Record<ChillerStatus, string> = {
  Normal:   'text-success',
  Warning:  'text-warning',
  Critical: 'text-error',
};

const STATUS_BORDER: Record<ChillerStatus, string> = {
  Normal:   'border-success/40',
  Warning:  'border-warning/40',
  Critical: 'border-error/40',
};

function UnitCard({ unit, selected, onClick }: { unit: ChillerUnit; selected: boolean; onClick: () => void }) {
  const kwPerTon = unit.load > 0 ? (unit.kwInput / (unit.capacity * unit.load / 100)).toFixed(2) : '—';

  return (
    <button
      onClick={onClick}
      className={`
        text-left border rounded-xl p-3 transition-all duration-150 cursor-pointer w-full
        ${selected
          ? 'border-primary bg-primary/5 shadow-sm'
          : `border-base-200 hover:border-base-300 bg-base-100 ${STATUS_BORDER[unit.status]}`}
      `}
    >
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] font-medium text-base-content/50 uppercase tracking-wide">
          {unit.group.replace('B6 ', '')}
        </span>
        <span className={`inline-block w-2 h-2 rounded-full ${STATUS_COLOR[unit.status]}`} />
      </div>

      <div className="font-semibold text-sm text-base-content mb-1">{unit.id}</div>

      <div className={`text-lg font-bold ${STATUS_TEXT[unit.status]}`}>
        {unit.capacity.toLocaleString()}
        <span className="text-[10px] font-normal text-base-content/40 ml-0.5">T</span>
      </div>

      <div className="mt-2 h-1.5 w-full bg-base-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${STATUS_COLOR[unit.status]}`}
          style={{ width: `${unit.load}%` }}
        />
      </div>
      <div className="flex justify-between text-[10px] text-base-content/40 mt-0.5">
        <span>{unit.load}% load</span>
        <span>{kwPerTon} kW/T</span>
      </div>
    </button>
  );
}

export default function ChillerMiniMap() {
  const [selected, setSelected] = useState<string | null>(null);

  const counts = {
    Normal:   mockChillerUnits.filter(u => u.status === 'Normal').length,
    Warning:  mockChillerUnits.filter(u => u.status === 'Warning').length,
    Critical: mockChillerUnits.filter(u => u.status === 'Critical').length,
  };

  const selectedUnit = mockChillerUnits.find(u => u.id === selected);

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4 text-xs text-base-content/60">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-success inline-block" />Normal ({counts.Normal})
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-warning inline-block" />Warning ({counts.Warning})
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-error inline-block" />Critical ({counts.Critical})
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {mockChillerUnits.map(unit => (
          <UnitCard
            key={unit.id}
            unit={unit}
            selected={selected === unit.id}
            onClick={() => setSelected(selected === unit.id ? null : unit.id)}
          />
        ))}
      </div>

      {selectedUnit && (
        <div className="card bg-base-100 border border-primary/30 shadow-sm">
          <div className="card-body p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold">{selectedUnit.id} — {selectedUnit.group}</h4>
              <span className={`badge badge-outline badge-sm ${
                selectedUnit.status === 'Normal' ? 'badge-success' :
                selectedUnit.status === 'Warning' ? 'badge-warning' : 'badge-error'
              }`}>{selectedUnit.status}</span>
            </div>
            <div className="grid grid-cols-3 gap-3 text-sm">
              <div><span className="text-base-content/50 block text-xs">Capacity</span>{selectedUnit.capacity.toLocaleString()} tons</div>
              <div><span className="text-base-content/50 block text-xs">Load</span>{selectedUnit.load}%</div>
              <div><span className="text-base-content/50 block text-xs">Power input</span>{selectedUnit.kwInput.toLocaleString()} kW</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

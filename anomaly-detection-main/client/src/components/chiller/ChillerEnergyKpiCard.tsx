'use client';

import { Zap, TrendingUp, Thermometer, Activity } from 'lucide-react';
import { mockChillerUnits } from './mock-chiller-data';

function computeKpis() {
  const online = mockChillerUnits.filter(u => u.status !== 'Critical');
  const totalTons = online.reduce((s, u) => s + (u.capacity * u.load) / 100, 0);
  const totalKw   = online.reduce((s, u) => s + u.kwInput, 0);
  const kwPerTon  = totalTons > 0 ? totalKw / totalTons : 0;
  const coolingKw = totalTons * 3.517;
  const cop       = totalKw > 0 ? coolingKw / totalKw : 0;
  const normal    = mockChillerUnits.filter(u => u.status === 'Normal').length;

  return {
    kwPerTon: kwPerTon.toFixed(2),
    cop: cop.toFixed(2),
    totalTons: Math.round(totalTons).toLocaleString(),
    totalKw: Math.round(totalKw).toLocaleString(),
    normalUnits: normal,
    totalUnits: mockChillerUnits.length,
  };
}

interface KpiItemProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  sub?: string;
  colorClass?: string;
}

function KpiItem({ icon, label, value, sub, colorClass = 'text-success' }: KpiItemProps) {
  return (
    <div className="card bg-base-100 shadow-sm border border-base-200">
      <div className="card-body p-4">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-primary/10 rounded-lg mt-0.5">{icon}</div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-base-content/60 font-medium uppercase tracking-wide truncate">{label}</p>
            <p className={`text-2xl font-bold mt-0.5 ${colorClass}`}>{value}</p>
            {sub && <p className="text-xs text-base-content/50 mt-0.5">{sub}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ChillerEnergyKpiCard() {
  const kpi = computeKpis();
  const kwt = parseFloat(kpi.kwPerTon);
  const effClass = kwt < 0.7 ? 'text-success' : kwt < 0.85 ? 'text-warning' : 'text-error';
  const effLabel = kwt < 0.7 ? 'Excellent' : kwt < 0.85 ? 'Acceptable' : 'Poor';

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-base-content">Energy Efficiency KPIs</h3>
        <span className={`badge badge-outline text-xs ${kwt < 0.7 ? 'badge-success' : kwt < 0.85 ? 'badge-warning' : 'badge-error'}`}>
          {effLabel}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <KpiItem
          icon={<Zap size={18} className="text-primary" />}
          label="kW / ton"
          value={kpi.kwPerTon}
          sub="Energy intensity"
          colorClass={effClass}
        />
        <KpiItem
          icon={<TrendingUp size={18} className="text-primary" />}
          label="COP"
          value={kpi.cop}
          sub="Coeff. of performance"
          colorClass="text-info"
        />
        <KpiItem
          icon={<Thermometer size={18} className="text-primary" />}
          label="Total capacity"
          value={`${kpi.totalTons} T`}
          sub="Active cooling load"
          colorClass="text-base-content"
        />
        <KpiItem
          icon={<Activity size={18} className="text-primary" />}
          label="Power draw"
          value={`${kpi.totalKw} kW`}
          sub={`${kpi.normalUnits}/${kpi.totalUnits} units normal`}
          colorClass="text-base-content"
        />
      </div>

      <div className="card bg-base-100 border border-base-200 shadow-sm">
        <div className="card-body p-4">
          <div className="flex justify-between text-xs text-base-content/60 mb-1">
            <span>Efficiency target: &lt; 0.70 kW/ton</span>
            <span className={effClass}>{kpi.kwPerTon} kW/ton</span>
          </div>
          <div className="w-full h-2 bg-base-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${kwt < 0.7 ? 'bg-success' : kwt < 0.85 ? 'bg-warning' : 'bg-error'}`}
              style={{ width: `${Math.min((kwt / 1.2) * 100, 100)}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-base-content/40 mt-1">
            <span>0.00</span>
            <span className="text-success">0.70 (target)</span>
            <span>1.20+</span>
          </div>
        </div>
      </div>
    </div>
  );
}

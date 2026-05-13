'use client';

import { useMemo, useState } from 'react';
import { Activity, AlertTriangle, BarChart3, Cpu, Download, Sparkles, Zap } from 'lucide-react';
import AlertFeed from '@/components/alert-feed';
import ChillerEnergyKpiCard from '@/components/chiller/ChillerEnergyKpiCard';
import ChillerMiniMap from '@/components/chiller/ChillerMiniMap';
import ChillerSelector from '@/components/chiller/ChillerSelector';
import { mockChillerAlerts, mockChillerUnits } from '@/components/chiller/mock-chiller-data';

export default function ChillerPage() {
  const [selectedUnit, setSelectedUnit] = useState<string | null>(mockChillerUnits[0].id);
  const selectedChiller = mockChillerUnits.find(unit => unit.id === selectedUnit) ?? mockChillerUnits[0];
  const criticalAlerts = useMemo(() => mockChillerAlerts.filter(alert => alert.severity === 'Critical').length, []);
  const warningAlerts = useMemo(() => mockChillerAlerts.filter(alert => alert.severity === 'Warning').length, []);
  const totalUnits = mockChillerUnits.length;
  const fleetLoad = useMemo(() => Math.round(mockChillerUnits.reduce((sum, unit) => sum + unit.load, 0) / mockChillerUnits.length), []);

  return (
    <div className="space-y-6">
      <header className="overflow-hidden rounded-[2rem] border border-base-200 bg-base-100/95 p-6 shadow-xl shadow-base-200/50">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-500/80">Chiller command center</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-base-content">Chiller fleet intelligence</h1>
            <p className="mt-3 max-w-2xl text-sm text-base-content/70">
              Active chiller alarms and energy KPIs for the full HVAC plant.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div className="rounded-3xl border border-base-200 bg-base-100/90 p-4 text-sm text-base-content/70">
              <p className="text-base-content/60">Fleet load</p>
              <p className="mt-2 text-3xl font-semibold text-base-content">{fleetLoad}%</p>
            </div>
            <ChillerSelector selected={selectedUnit} onSelect={setSelectedUnit} />
          </div>
        </div>
      </header>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-6">
          <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
            <ChillerEnergyKpiCard />
            <div className="grid gap-4">
              <div className="rounded-3xl border border-base-200 bg-base-100/95 p-6">
                <p className="text-sm uppercase tracking-[0.28em] text-base-content/60">Critical alerts</p>
                <p className="mt-4 text-3xl font-semibold text-rose-500">{criticalAlerts}</p>
              </div>
              <div className="rounded-3xl border border-base-200 bg-base-100/95 p-6">
                <p className="text-sm uppercase tracking-[0.28em] text-base-content/60">Warning alerts</p>
                <p className="mt-4 text-3xl font-semibold text-amber-500">{warningAlerts}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-base-200 bg-base-100/95 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-base-content">Chiller performance trend</h2>
                <p className="mt-2 text-sm text-base-content/70">Hourly operational metrics for selected chiller.</p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-base-200 px-3 py-2 text-sm text-cyan-500">
                <BarChart3 className="h-4 w-4" /> System trend
              </div>
            </div>
            <div className="mt-6 h-[420px] overflow-hidden rounded-[1.75rem] bg-base-200 p-4">
              <ChillerMiniMap />
            </div>
          </div>

          <div className="rounded-[2rem] border border-base-200 bg-base-100/95 p-6">
            <div className="flex items-center gap-2 text-sm text-base-content/70">
              <Cpu className="h-4 w-4 text-cyan-500" />
              <p>Selected unit metrics</p>
            </div>
            <div className="mt-5 grid gap-3">
              <div className="grid gap-2 rounded-3xl bg-base-200 p-4">
                <p className="text-sm text-base-content/60">Unit</p>
                <p className="text-xl font-semibold text-base-content">{selectedChiller.id}</p>
              </div>
              <div className="grid gap-2 rounded-3xl bg-base-200 p-4">
                <p className="text-sm text-base-content/60">Group</p>
                <p className="text-xl font-semibold text-base-content">{selectedChiller.group}</p>
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-[2rem] border border-base-200 bg-base-100/95 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-500/80">Alert feed</p>
                <h2 className="text-xl font-semibold text-base-content">Active chiller issues</h2>
              </div>
              <Download className="h-5 w-5 text-cyan-500" />
            </div>
            <div className="mt-6">
              <AlertFeed maxItems={6} title="Chiller alerts" />
            </div>
          </div>


        </aside>
      </div>
    </div>
  );
}

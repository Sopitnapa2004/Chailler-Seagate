'use client';

import { useMemo, useState } from 'react';
import { AlertTriangle, BarChart3, CheckCircle2, Cpu, MapPin, TrendingUp, Zap } from 'lucide-react';
import AlertFeed from '@/components/alert-feed';
import AhuSelector from '@/components/ahu/AhuSelector';
import AhuTrendChart from '@/components/ahu/AhuTrendChart';
import ChannelTable from '@/components/ahu/ChannelTable';
import StatusBadge from '@/components/status-badge';
import { mockAIStatus, mockAHUChannels, mockAlerts, mockAHUUnits } from '@/lib/mock-data';

export default function AHUPage() {
  const [selectedUnitId, setSelectedUnitId] = useState(mockAHUUnits[0].id);
  const selectedUnit = mockAHUUnits.find(unit => unit.id === selectedUnitId) ?? mockAHUUnits[0];

  const criticalChannels = mockAHUChannels.filter(channel => channel.status === 'Critical').length;
  const normalChannels = mockAHUChannels.filter(channel => channel.status === 'Normal').length;
  const totalChannels = mockAHUChannels.length;

  const activeAlerts = useMemo(() => mockAlerts.filter(alert => alert.severity !== 'Normal'), []);
  const performanceStatus = useMemo(() => {
    const critical = criticalChannels > 0 || activeAlerts.some(alert => alert.severity === 'Critical');
    return critical ? 'Critical' : 'Normal';
  }, [activeAlerts, criticalChannels]);

  return (
    <div className="space-y-6">
      <header className="overflow-hidden rounded-[2rem] border border-base-200 bg-base-100/95 p-6 shadow-xl shadow-base-200/50">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-500/80">AHU command center</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-base-content">Air handling optimization</h1>
            <p className="mt-3 max-w-2xl text-sm text-base-content/70">
              Real-time AHU health trends, channel warnings, and annotated alert context across the facility.
            </p>
          </div>
          <AhuSelector selected={selectedUnitId} onSelect={setSelectedUnitId} />
        </div>
      </header>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-base-200 bg-base-100/95 p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-base-content/60">Active alarms</p>
              <p className="mt-4 text-3xl font-semibold text-base-content">{activeAlerts.length}</p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-base-200 px-3 py-2 text-xs text-base-content/70">
                <AlertTriangle className="h-4 w-4 text-amber-500" /> {criticalChannels} critical
              </div>
            </div>
            <div className="rounded-3xl border border-base-200 bg-base-100/95 p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-base-content/60">Channels</p>
              <p className="mt-4 text-3xl font-semibold text-base-content">{totalChannels}</p>
              <p className="mt-3 text-sm text-base-content/70">{normalChannels} normal</p>
            </div>
            <div className="rounded-3xl border border-base-200 bg-base-100/95 p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-base-content/60">AI status</p>
              <p className="mt-4 text-3xl font-semibold text-base-content">{performanceStatus}</p>
              <div className="mt-4 flex items-center gap-2 text-sm text-base-content/70">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Model accuracy {Math.round(mockAIStatus.accuracy * 100)}%
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-base-200 bg-base-100/95 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-base-content">Channel trend</h2>
                <p className="mt-2 text-sm text-base-content/70">Last 24 hours of key AHU metrics.</p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-base-200 px-3 py-2 text-sm text-cyan-500">
                <BarChart3 className="h-4 w-4" /> Live feed
              </div>
            </div>
            <div className="mt-6 rounded-[1.75rem] bg-base-200 p-4">
              <div className="h-72">
                <AhuTrendChart />
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-base-200 bg-base-100/95 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-base-content">Channel performance</h2>
                <p className="mt-2 text-sm text-base-content/70">Detailed channel level status and deviations.</p>
              </div>
              <span className="rounded-full bg-base-200 px-3 py-2 text-sm text-base-content/70">{selectedUnit.id}</span>
            </div>
            <ChannelTable />
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-[2rem] border border-base-200 bg-base-100/95 p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-base-content/60">Live feed</p>
                <h2 className="text-xl font-semibold text-base-content">Alert stream</h2>
              </div>
              <Zap className="h-5 w-5 text-cyan-500" />
            </div>
            <div className="mt-6 space-y-4">
              {activeAlerts.slice(0, 4).map(alert => (
                <div key={alert.id} className="rounded-3xl bg-base-200 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-base-content">{alert.message}</p>
                      <p className="mt-2 text-xs text-base-content/60">{alert.system}</p>
                    </div>
                    <StatusBadge status={alert.severity} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-base-200 bg-base-100/95 p-6">
            <div className="flex items-center gap-3 text-sm text-base-content/70">
              <MapPin className="h-4 w-4 text-cyan-500" />
              <p>Selected AHU unit location</p>
            </div>
            <div className="mt-5 grid gap-3 text-sm text-base-content">
              <div className="rounded-3xl bg-base-200 p-4">
                <p className="text-base-content/60">Unit</p>
                <p className="mt-2 text-base-content">{selectedUnit.id}</p>
              </div>
              <div className="rounded-3xl bg-base-200 p-4">
                <p className="text-base-content/60">Group</p>
                <p className="mt-2 text-base-content">{selectedUnit.location}</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

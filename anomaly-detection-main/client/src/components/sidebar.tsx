'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AlertTriangle, Building2, Cpu, LayoutGrid, MapPin, ShieldCheck } from 'lucide-react';

const navItems = [
  { href: '/', label: 'Overview', icon: LayoutGrid },
  { href: '/ahu', label: 'AHU Insights', icon: Building2 },
  { href: '/chiller', label: 'Chiller Control', icon: Cpu },
  { href: '/work-orders', label: 'Work Orders', icon: MapPin },
  { href: '/pm-schedule', label: 'PM Schedule', icon: ShieldCheck },
  { href: '/alert-history', label: 'Alert History', icon: AlertTriangle },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-[320px] shrink-0 border-r border-slate-800 bg-slate-950/90 lg:block">
      <div className="flex h-full flex-col px-6 pb-6 pt-8">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-200 shadow-[0_20px_60px_-40px_rgba(34,211,238,0.65)]">
            <Cpu className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-slate-400">Facility Ops</p>
            <h1 className="text-lg font-semibold tracking-tight text-slate-100">Anomaly Command</h1>
          </div>
        </div>

        <div className="space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href} className={`group flex items-center gap-3 rounded-3xl border px-4 py-3 text-sm transition ${active ? 'border-cyan-400 bg-slate-900 text-white shadow-[0_24px_60px_-48px_rgba(34,211,238,0.7)]' : 'border-transparent text-slate-300 hover:border-slate-700 hover:bg-slate-900/60 hover:text-white'}`}>
                <span className={`grid h-10 w-10 place-items-center rounded-2xl ${active ? 'bg-cyan-500/15 text-cyan-300' : 'bg-slate-900 text-slate-400 group-hover:bg-slate-800 group-hover:text-cyan-300'}`}>
                  <Icon className="h-5 w-5" />
                </span>
                {label}
              </Link>
            );
          })}
        </div>

        <div className="mt-auto rounded-3xl border border-slate-800 bg-slate-900/80 p-5 text-sm text-slate-300 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)]">
          <p className="mb-3 text-xs uppercase tracking-[0.32em] text-slate-500">Live facility status</p>
          <div className="grid gap-3">
            <div className="rounded-3xl bg-slate-950/70 p-4">
              <p className="text-[0.78rem] text-slate-400">Critical alerts</p>
              <p className="mt-1 text-2xl font-semibold text-slate-100">3</p>
            </div>
            <div className="rounded-3xl bg-slate-950/70 p-4">
              <p className="text-[0.78rem] text-slate-400">Ops readiness</p>
              <p className="mt-1 text-2xl font-semibold text-slate-100">94%</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

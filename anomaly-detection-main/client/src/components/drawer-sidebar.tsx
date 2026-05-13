'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AirVent, Building2, ListCollapse, Refrigerator } from 'lucide-react';

const NAV = [
  { href: '/', label: 'Homepage', icon: Building2, tooltip: 'Homepage' },
  { href: '/ahu', label: 'AHU', icon: AirVent, tooltip: 'AHU' },
  { href: '/chiller', label: 'Chiller', icon: Refrigerator, tooltip: 'Chiller' },
];

export default function DrawerSidebar() {
  const pathname = usePathname();
  const [criticalCount, setCriticalCount] = useState(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('alerts');
      if (raw) {
        const alerts = JSON.parse(raw);
        setCriticalCount(
          alerts.filter((a: any) => a.severity === 'Critical' && a.status !== 'Resolved').length
        );
      }
    } catch {
      setCriticalCount(0);
    }
  }, [pathname]);

  return (
    <div className="drawer-side is-drawer-close:overflow-visible">
      <label htmlFor="my-drawer" aria-label="close sidebar" className="drawer-overlay" />

      <div className="flex min-h-full flex-col items-start bg-base-100 is-drawer-close:w-14 is-drawer-open:w-64 shadow-sm border-r border-base-200">
        <ul className="menu w-full grow gap-2 mt-2 p-2">
          {NAV.map(({ href, label, icon: Icon, tooltip }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`is-drawer-close:tooltip is-drawer-close:tooltip-right ${
                    active ? 'bg-base-200 text-base-content' : 'text-base-content'
                  } rounded-xl px-3 py-3 flex items-center gap-3 hover:bg-base-200`}
                  data-tip={tooltip}
                >
                  <Icon size={20} />
                  <span className="is-drawer-close:hidden ml-2">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-auto w-full p-3">
          <div className="rounded-2xl border border-base-200 bg-base-200 p-3 text-xs text-base-content">
            <div className="mb-2 uppercase tracking-[0.2em] text-[10px] text-base-content/70">AI Engine</div>
            <div className="flex items-center gap-2 mb-1">
              <span className="h-2.5 w-2.5 rounded-full bg-success" />
              <span className="font-mono text-[11px] text-base-content/80">v2.1.0</span>
            </div>
            <div className="text-[11px] text-base-content/70">
              Accuracy <span className="font-semibold text-success">98.0%</span>
            </div>
          </div>
        </div>

        <label
          htmlFor="my-drawer"
          aria-label="toggle sidebar"
          className="btn btn-square btn-ghost justify-center mb-4 ml-2"
        >
          <ListCollapse size={20} />
        </label>
      </div>
    </div>
  );
}

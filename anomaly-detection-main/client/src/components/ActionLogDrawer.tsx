'use client';

// =====================================================================
// components/ActionLogDrawer.tsx
// Compact list of recent Layer 2 events. Sits in the sidebar so the
// Facility Engineer can audit "who ignored what, when".
// =====================================================================

import { ClipboardList } from 'lucide-react';

import type { AlertLog } from '@/types';
import { describeAlertLog } from '@/lib/actionLog';

interface ActionLogDrawerProps {
  logs: AlertLog[];
}

export default function ActionLogDrawer({ logs }: ActionLogDrawerProps) {
  return (
    <aside className="rounded-2xl border border-base-200 bg-base-100 p-5 shadow-sm">
      <header className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-4 w-4 text-teal-600" />
          <h3 className="text-sm font-semibold text-base-content">
            Action audit log
          </h3>
        </div>
        <span className="text-[11px] uppercase tracking-wider text-base-content/60">
          Layer 2
        </span>
      </header>

      {logs.length === 0 ? (
        <p className="text-xs text-base-content/70">
          No actions recorded yet. Open a warning card and choose an action
          to log it here.
        </p>
      ) : (
        <ul className="space-y-2">
          {logs
            .slice(-8)
            .reverse()
            .map((log) => (
              <li
                key={log.id}
                className="rounded-lg border border-base-200 bg-base-100 px-3 py-2 text-xs text-base-content"
              >
                <p className="font-medium text-base-content">
                  {describeAlertLog(log)}
                </p>
                <p className="mt-0.5 text-[11px] text-base-content/70">
                  {log.systemId} · {log.action.replace('_', ' ').toLowerCase()}
                </p>
              </li>
            ))}
        </ul>
      )}
    </aside>
  );
}

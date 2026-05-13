'use client';

// =====================================================================
// components/AlertModal.tsx
// daisyUI modal — shows only the problematic parameters for a selected
// chiller system and records Layer 2 actions.
// =====================================================================

import { useEffect, useRef } from 'react';
import {
  BellOff,
  CheckCheck,
  LineChart,
  X,
} from 'lucide-react';

import type {
  AlertAction,
  ChillerSystem,
  ChillerParam,
} from '@/types';

interface AlertModalProps {
  open: boolean;
  chiller: ChillerSystem | null;
  onClose: () => void;
  onAction: (
    chiller: ChillerSystem,
    parameter: ChillerParam,
    action: AlertAction
  ) => void;
}

export default function AlertModal({
  open,
  chiller,
  onClose,
  onAction,
}: AlertModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  if (!chiller) return null;

  const issues = chiller.params.filter((p) => p.status !== 'ok');

  return (
    <dialog ref={ref} className="modal" onClose={onClose}>
      <div className="modal-box max-w-2xl rounded-2xl border border-base-200 bg-base-100 p-0">
        <header className="flex items-start justify-between gap-4 border-b border-base-200 p-5">
          <div>
            <p className="text-xs uppercase tracking-wider text-base-content/60">
              {chiller.type.toUpperCase()} · {chiller.id}
            </p>
            <h2 className="text-lg font-semibold text-base-content">
              {chiller.name} — open issues
            </h2>
            <p className="mt-1 text-sm text-base-content/70">
              Problematic parameters are shown below. Choose an action to record it in the audit log.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 text-base-content/60 hover:bg-base-200 hover:text-base-content"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="max-h-[60vh] overflow-y-auto p-5">
          {issues.length === 0 ? (
            <p className="text-sm text-base-content/70">
              No out-of-spec or trend parameters available for this chiller.
            </p>
          ) : (
            <ul className="space-y-3">
              {issues.map((param) => {
                const isOut = param.status === 'out';
                return (
                  <li
                    key={param.id}
                    className={`rounded-xl border p-4 ${
                      isOut ? 'border-rose-200 bg-rose-50/50' : 'border-amber-200 bg-amber-50/50'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-base-content">
                          {param.label}
                        </p>
                        <p className="mt-1 text-xs text-base-content/70">
                          Current{' '}
                          <span className="font-mono font-semibold text-base-content">
                            {param.value}
                            {param.unit}
                          </span>
                          {(param.min != null || param.max != null) && (
                            <>
                              {' '}· Limit{' '}
                              {param.min != null && param.max != null
                                ? `${param.min}–${param.max}`
                                : param.max != null
                                ? `< ${param.max}`
                                : `> ${param.min}`}{' '}
                              {param.unit}
                            </>
                          )}
                        </p>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          isOut ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isOut ? 'bg-rose-500' : 'bg-amber-500'
                          }`}
                        />
                        {isOut ? 'Out of spec' : 'Pre-warning trend'}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => onAction(chiller, param, 'remove')}
                        className="btn btn-sm gap-1 rounded-full bg-emerald-600 text-white hover:bg-emerald-700"
                      >
                        <CheckCheck className="h-3.5 w-3.5" />
                        Remove Alert
                      </button>
                      <button
                        type="button"
                        onClick={() => onAction(chiller, param, 'ignore')}
                        className="btn btn-sm gap-1 rounded-full bg-base-200 text-base-content hover:bg-base-300"
                      >
                        <BellOff className="h-3.5 w-3.5" />
                        Ignore
                      </button>
                      <button
                        type="button"
                        onClick={() => onAction(chiller, param, 'view_trend')}
                        className="btn btn-sm gap-1 rounded-full bg-teal-600 text-white hover:bg-teal-700"
                      >
                        <LineChart className="h-3.5 w-3.5" />
                        View Trend
                      </button>
                      <button
                        type="button"
                        onClick={() => onAction(chiller, param, 'acknowledge')}
                        className="btn btn-sm gap-1 rounded-full bg-blue-600 text-white hover:bg-blue-700"
                      >
                        Acknowledge
                      </button>
                      <button
                        type="button"
                        onClick={() => onAction(chiller, param, 'escalate')}
                        className="btn btn-sm gap-1 rounded-full bg-red-600 text-white hover:bg-red-700"
                      >
                        Escalate
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  );
}

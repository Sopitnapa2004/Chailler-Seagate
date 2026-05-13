// =====================================================================
// lib/actionLog.ts
// Layer 2: Mock Action Log System. Records user interactions on alerts.
// In production this would POST to a server / append to an event store.
// =====================================================================

import type {
  AlertAction,
  AlertLog,
  ChillerSystem,
  ChillerParam,
} from '@/types';

let counter = 0;

export function buildAlertLog(args: {
  user: string;
  chiller: ChillerSystem;
  parameter: ChillerParam;
  action: AlertAction;
}): AlertLog {
  counter += 1;
  const { user, chiller, parameter, action } = args;
  return {
    id: `LOG-${Date.now()}-${counter}`,
    timestamp: new Date().toISOString(),
    user,
    action,
    paramId: parameter.id,
    paramLabel: parameter.label,
    systemId: chiller.id,
    value: parameter.value,
    unit: parameter.unit,
  };
}

/** Pretty, single-line description used by the audit drawer. */
export function describeAlertLog(log: AlertLog): string {
  const verb =
    log.action === 'remove'
      ? 'removed alert for'
      : log.action === 'ignore'
      ? 'ignored'
      : log.action === 'view_trend'
      ? 'viewed trend of'
      : log.action === 'acknowledge'
      ? 'acknowledged'
      : 'escalated';
  const time = new Date(log.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  return `${log.user} ${verb} ${log.paramLabel} (${log.value}${log.unit}) at ${time}`;
}

export type WorkOrderStatus = 'Open' | 'In Progress' | 'Completed' | 'Closed';
export type PmTaskStatus = 'Pending' | 'Scheduled' | 'Completed';

export interface WorkOrder {
  id: string;
  title: string;
  status: WorkOrderStatus;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  buildingId: string;
  equipmentId: string;
  assignedTo: string;
  requestedBy: string;
  requestedAt: string;
  dueDate: string;
  notes?: string;
}

export interface PmTask {
  id: string;
  title: string;
  buildingId: string;
  frequency: string;
  nextDue: string;
  assignedTo: string;
  status: PmTaskStatus;
  lastCompleted: string;
  notes?: string;
}

const WORK_ORDERS_KEY = 'facility-work-orders-v1';
const PM_TASKS_KEY = 'facility-pm-schedule-v1';

const DEFAULT_WORK_ORDERS: WorkOrder[] = [
  {
    id: 'WO-001',
    title: 'Inspect AHU filter and replace if needed',
    status: 'In Progress',
    priority: 'High',
    buildingId: 'B1',
    equipmentId: 'AHU-01',
    assignedTo: 'Operations Team',
    requestedBy: 'Site Engineer',
    requestedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 2).toISOString(),
    notes: 'Filter pressure rising above recommended threshold.',
  },
  {
    id: 'WO-002',
    title: 'Verify condenser water flow on Chiller 2',
    status: 'Open',
    priority: 'Urgent',
    buildingId: 'B2',
    equipmentId: 'B2-CH2',
    assignedTo: 'Electrical Team',
    requestedBy: 'Control Room',
    requestedAt: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(),
    dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24).toISOString(),
    notes: 'Chiller COP trending lower than normal range.',
  },
  {
    id: 'WO-003',
    title: 'Replace air sensor module for AHU 03',
    status: 'Completed',
    priority: 'Medium',
    buildingId: 'B3',
    equipmentId: 'AHU-03',
    assignedTo: 'PM Team',
    requestedBy: 'Maintenance',
    requestedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    dueDate: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    notes: 'Sensor response time was delayed. Confirmed replacement completed.',
  },
];

const DEFAULT_PM_TASKS: PmTask[] = [
  {
    id: 'PM-101',
    title: 'Quarterly Chiller performance review',
    buildingId: 'B1',
    frequency: 'Quarterly',
    nextDue: new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString(),
    assignedTo: 'PM Team',
    status: 'Pending',
    lastCompleted: new Date(Date.now() - 1000 * 60 * 60 * 24 * 75).toISOString(),
    notes: 'Review chiller COP, temperatures and vibration.',
  },
  {
    id: 'PM-102',
    title: 'Monthly AHU filter inspection',
    buildingId: 'B2',
    frequency: 'Monthly',
    nextDue: new Date(Date.now() + 1000 * 60 * 60 * 24 * 5).toISOString(),
    assignedTo: 'Operations Team',
    status: 'Scheduled',
    lastCompleted: new Date(Date.now() - 1000 * 60 * 60 * 24 * 25).toISOString(),
    notes: 'Prepare spare filters before inspection.',
  },
  {
    id: 'PM-103',
    title: 'Annual cooling tower service',
    buildingId: 'B3',
    frequency: 'Yearly',
    nextDue: new Date(Date.now() + 1000 * 60 * 60 * 24 * 90).toISOString(),
    assignedTo: 'Facility Contractor',
    status: 'Pending',
    lastCompleted: new Date(Date.now() - 1000 * 60 * 60 * 24 * 330).toISOString(),
    notes: 'Coordinate with external contractor for tank cleaning.',
  },
];

export function loadWorkOrders(): WorkOrder[] {
  if (typeof window === 'undefined') return DEFAULT_WORK_ORDERS;
  const raw = localStorage.getItem(WORK_ORDERS_KEY);
  if (!raw) {
    localStorage.setItem(WORK_ORDERS_KEY, JSON.stringify(DEFAULT_WORK_ORDERS));
    return DEFAULT_WORK_ORDERS;
  }
  try {
    return JSON.parse(raw) as WorkOrder[];
  } catch {
    return DEFAULT_WORK_ORDERS;
  }
}

export function saveWorkOrders(orders: WorkOrder[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(WORK_ORDERS_KEY, JSON.stringify(orders));
}

export function loadPmTasks(): PmTask[] {
  if (typeof window === 'undefined') return DEFAULT_PM_TASKS;
  const raw = localStorage.getItem(PM_TASKS_KEY);
  if (!raw) {
    localStorage.setItem(PM_TASKS_KEY, JSON.stringify(DEFAULT_PM_TASKS));
    return DEFAULT_PM_TASKS;
  }
  try {
    return JSON.parse(raw) as PmTask[];
  } catch {
    return DEFAULT_PM_TASKS;
  }
}

export function savePmTasks(tasks: PmTask[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(PM_TASKS_KEY, JSON.stringify(tasks));
}

export function completePmTask(taskId: string): PmTask[] {
  const tasks = loadPmTasks();
  const next = tasks.map(task =>
    task.id === taskId
      ? { ...task, status: 'Completed' as PmTaskStatus, lastCompleted: new Date().toISOString() }
      : task
  );
  savePmTasks(next);
  return next;
}

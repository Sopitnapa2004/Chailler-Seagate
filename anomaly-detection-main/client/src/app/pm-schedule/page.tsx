'use client';

import { useEffect, useMemo, useState } from 'react';
import { Search, Download, ChevronLeft, ChevronRight, CalendarCheck } from 'lucide-react';
import { loadPmTasks, savePmTasks, PmTask, PmTaskStatus } from '@/lib/work-order-store';

const STATUS_OPTIONS: PmTaskStatus[] = ['Pending', 'Scheduled', 'Completed'];

export default function PMSchedulePage() {
  const [tasks, setTasks] = useState<PmTask[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<PmTaskStatus | 'All'>('All');
  const [page, setPage] = useState(1);
  const PER_PAGE = 8;

  useEffect(() => {
    setTasks(loadPmTasks());
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const q = search.toLowerCase();
      const matchesSearch =
        task.title.toLowerCase().includes(q) ||
        task.buildingId.toLowerCase().includes(q) ||
        task.assignedTo.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [tasks, search, statusFilter]);

  const overdueCount = tasks.filter(task => new Date(task.nextDue) < new Date() && task.status !== 'Completed').length;
  const pagedTasks = filteredTasks.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const totalPages = Math.max(1, Math.ceil(filteredTasks.length / PER_PAGE));

  const completeTask = (id: string) => {
    const next = tasks.map(task =>
      task.id === id
        ? { ...task, status: 'Completed' as PmTaskStatus, lastCompleted: new Date().toISOString() }
        : task
    );
    setTasks(next);
    savePmTasks(next);
  };

  const formatDate = (iso: string) => new Date(iso).toLocaleDateString();

  const exportCSV = () => {
    const header = 'ID,Title,Building,Frequency,Next Due,Assigned To,Status,Last Completed,Notes';
    const rows = filteredTasks.map(task =>
      `${task.id},"${task.title}",${task.buildingId},${task.frequency},${task.nextDue},"${task.assignedTo}",${task.status},${task.lastCompleted},"${task.notes ?? ''}"`
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pm-schedule-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">PM Schedule</h1>
          <p className="text-base-content/60 mt-1">Track upcoming preventive maintenance tasks and completion status.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={exportCSV} className="btn btn-outline gap-2">
            <Download size={16} /> Export Schedule
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card bg-base-100 shadow-md border border-base-200 p-4">
          <h2 className="text-sm text-base-content/70">Upcoming Tasks</h2>
          <p className="text-3xl font-bold mt-3">{filteredTasks.length}</p>
        </div>
        <div className="card bg-base-100 shadow-md border border-base-200 p-4">
          <h2 className="text-sm text-base-content/70">Overdue</h2>
          <p className="text-3xl font-bold mt-3">{overdueCount}</p>
        </div>
        <div className="card bg-base-100 shadow-md border border-base-200 p-4">
          <h2 className="text-sm text-base-content/70">Completed</h2>
          <p className="text-3xl font-bold mt-3">{tasks.filter(task => task.status === 'Completed').length}</p>
        </div>
      </div>

      <div className="card bg-base-100 shadow-md border border-base-200">
        <div className="card-body p-4">
          <div className="grid gap-3 lg:grid-cols-[1fr_auto]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="input-group">
                <Search size={16} className="text-base-content/50" />
                <input
                  type="text"
                  placeholder="Search tasks"
                  className="input input-bordered w-full"
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                />
              </div>
              <select
                className="select select-bordered"
                value={statusFilter}
                onChange={(e) => { setStatusFilter(e.target.value as PmTaskStatus | 'All'); setPage(1); }}
              >
                <option value="All">All Status</option>
                {STATUS_OPTIONS.map(status => <option key={status} value={status}>{status}</option>)}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2 justify-end">
              <span className="badge badge-outline">Next due tasks</span>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-100 shadow-md border border-base-200">
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Task</th>
                <th>Building</th>
                <th>Frequency</th>
                <th>Next Due</th>
                <th>Status</th>
                <th>Assigned</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pagedTasks.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-base-content/50">No tasks match the current filters.</td>
                </tr>
              ) : pagedTasks.map(task => (
                <tr key={task.id}>
                  <td>
                    <div className="font-medium">{task.title}</div>
                    <div className="text-xs text-base-content/60">{task.id}</div>
                  </td>
                  <td>{task.buildingId}</td>
                  <td>{task.frequency}</td>
                  <td>{formatDate(task.nextDue)}</td>
                  <td><span className={`badge badge-sm ${task.status === 'Completed' ? 'badge-success' : task.status === 'Scheduled' ? 'badge-warning' : 'badge-outline'}`}>{task.status}</span></td>
                  <td>{task.assignedTo}</td>
                  <td className="text-right">
                    {task.status !== 'Completed' ? (
                      <button className="btn btn-xs btn-success" onClick={() => completeTask(task.id)}>
                        Complete
                      </button>
                    ) : (
                      <span className="text-xs text-base-content/50">Done</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-base-content/60">Page {page} of {totalPages}</div>
        <div className="flex gap-2">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="btn btn-sm btn-outline gap-1"
          >
            <ChevronLeft size={16} /> Prev
          </button>
          <button
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="btn btn-sm btn-outline gap-1"
          >
            Next <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

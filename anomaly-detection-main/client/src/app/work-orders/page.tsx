'use client';

import { useEffect, useMemo, useState } from 'react';
import { Search, Plus, Download, ChevronLeft, ChevronRight, MapPin, CalendarCheck } from 'lucide-react';
import { loadWorkOrders, saveWorkOrders, WorkOrder, WorkOrderStatus } from '@/lib/work-order-store';

const STATUS_OPTIONS: WorkOrderStatus[] = ['Open', 'In Progress', 'Completed', 'Closed'];
const PRIORITY_OPTIONS = ['All', 'Urgent', 'High', 'Medium', 'Low'];

export default function WorkOrdersPage() {
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<WorkOrderStatus | 'All'>('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [viewGrouped, setViewGrouped] = useState(false);
  const [page, setPage] = useState(1);
  const PER_PAGE = 8;

  useEffect(() => {
    setWorkOrders(loadWorkOrders());
  }, []);

  const filteredOrders = useMemo(() => {
    return workOrders.filter(order => {
      const q = search.toLowerCase();
      const matchesSearch =
        order.title.toLowerCase().includes(q) ||
        order.buildingId.toLowerCase().includes(q) ||
        order.equipmentId.toLowerCase().includes(q) ||
        order.assignedTo.toLowerCase().includes(q);
      const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
      const matchesPriority = priorityFilter === 'All' || order.priority === priorityFilter;
      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [workOrders, search, statusFilter, priorityFilter]);

  const totalOpen = workOrders.filter(order => order.status !== 'Completed').length;
  const totalOverdue = workOrders.filter(order => new Date(order.dueDate) < new Date() && order.status !== 'Completed').length;
  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PER_PAGE));
  const pagedOrders = filteredOrders.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const groupedOrders = useMemo(() => {
    return filteredOrders.reduce((acc: Record<string, WorkOrder[]>, order) => {
      acc[order.buildingId] = acc[order.buildingId] || [];
      acc[order.buildingId].push(order);
      return acc;
    }, {} as Record<string, WorkOrder[]>);
  }, [filteredOrders]);

  const updateOrderStatus = (id: string, status: WorkOrderStatus) => {
    const updated = workOrders.map(order => order.id === id ? { ...order, status } : order);
    setWorkOrders(updated);
    saveWorkOrders(updated);
  };

  const formatDate = (iso: string) => new Date(iso).toLocaleDateString();

  const exportCSV = () => {
    const header = 'ID,Title,Building,Equipment,Status,Priority,Assigned To,Requested By,Requested At,Due Date,Notes';
    const rows = filteredOrders.map(order =>
      `${order.id},"${order.title}",${order.buildingId},${order.equipmentId},${order.status},${order.priority},"${order.assignedTo}","${order.requestedBy}",${order.requestedAt},${order.dueDate},"${order.notes ?? ''}"`
    );
    const csv = [header, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `work-orders-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Work Orders</h1>
          <p className="text-base-content/60 mt-1">Manage maintenance and repair work orders across buildings.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="btn btn-primary gap-2">
            <Plus size={16} /> Create Work Order
          </button>
          <button onClick={exportCSV} className="btn btn-outline gap-2">
            <Download size={16} /> Export
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card bg-base-100 shadow-md border border-base-200 p-4">
          <h2 className="text-sm text-base-content/70">Open Work Orders</h2>
          <p className="text-3xl font-bold mt-3">{totalOpen}</p>
        </div>
        <div className="card bg-base-100 shadow-md border border-base-200 p-4">
          <h2 className="text-sm text-base-content/70">Overdue</h2>
          <p className="text-3xl font-bold mt-3">{totalOverdue}</p>
        </div>
        <div className="card bg-base-100 shadow-md border border-base-200 p-4">
          <h2 className="text-sm text-base-content/70">Total Work Orders</h2>
          <p className="text-3xl font-bold mt-3">{workOrders.length}</p>
        </div>
      </div>

      <div className="card bg-base-100 shadow-md border border-base-200">
        <div className="card-body p-4">
          <div className="grid gap-3 lg:grid-cols-[1fr_auto]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="input-group">
                <Search size={16} className="text-base-content/50" />
                <input
                  type="text"
                  placeholder="Search work orders"
                  className="input input-bordered w-full"
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                />
              </div>
              <select
                className="select select-bordered"
                value={statusFilter}
                onChange={(e) => { setStatusFilter(e.target.value as WorkOrderStatus | 'All'); setPage(1); }}
              >
                <option value="All">All Status</option>
                {STATUS_OPTIONS.map(status => <option key={status} value={status}>{status}</option>)}
              </select>
              <select
                className="select select-bordered"
                value={priorityFilter}
                onChange={(e) => { setPriorityFilter(e.target.value); setPage(1); }}
              >
                {PRIORITY_OPTIONS.map(priority => <option key={priority} value={priority}>{priority}</option>)}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2 justify-end">
              <button className={`btn btn-sm ${viewGrouped ? 'btn-primary' : 'btn-outline'}`} onClick={() => setViewGrouped(true)}>
                Grouped View
              </button>
              <button className={`btn btn-sm ${!viewGrouped ? 'btn-primary' : 'btn-outline'}`} onClick={() => setViewGrouped(false)}>
                Table View
              </button>
            </div>
          </div>
        </div>
      </div>

      {viewGrouped ? (
        Object.entries(groupedOrders).map(([buildingId, orders]) => (
          <div key={buildingId} className="card bg-base-100 shadow-md border border-base-200">
            <div className="card-body">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="font-medium">Building {buildingId}</h2>
                  <p className="text-sm text-base-content/60">{orders.length} work order{orders.length === 1 ? '' : 's'}</p>
                </div>
                <div className="badge badge-outline">{orders.filter(order => order.status !== 'Completed').length} Active</div>
              </div>
              <div className="space-y-3">
                {orders.map(order => (
                  <div key={order.id} className="rounded-2xl border border-base-200 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="font-semibold">{order.title}</h3>
                        <p className="text-sm text-base-content/60">Equipment {order.equipmentId} • Assigned to {order.assignedTo}</p>
                      </div>
                      <div className="text-right">
                        <span className={`badge ${order.status === 'Completed' ? 'badge-success' : order.status === 'In Progress' ? 'badge-warning' : 'badge-error'} badge-sm`}>{order.status}</span>
                      </div>
                    </div>
                    <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-base-content/70">
                      <div><CalendarCheck size={14} className="inline-block mr-2" /> Due {formatDate(order.dueDate)}</div>
                      <div><MapPin size={14} className="inline-block mr-2" /> Priority {order.priority}</div>
                      <div>Requested by {order.requestedBy}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))
      ) : (
        <div className="card bg-base-100 shadow-md border border-base-200">
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Building</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Assigned</th>
                  <th>Due</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pagedOrders.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-8 text-base-content/50">No work orders match these filters.</td>
                  </tr>
                ) : pagedOrders.map(order => (
                  <tr key={order.id}>
                    <td>
                      <div className="font-medium">{order.title}</div>
                      <div className="text-xs text-base-content/60">{order.id}</div>
                    </td>
                    <td>{order.buildingId}</td>
                    <td><span className={`badge badge-sm ${order.status === 'Completed' ? 'badge-success' : order.status === 'In Progress' ? 'badge-warning' : 'badge-error'}`}>{order.status}</span></td>
                    <td>{order.priority}</td>
                    <td>{order.assignedTo}</td>
                    <td>{formatDate(order.dueDate)}</td>
                    <td className="text-right">
                      {order.status !== 'Completed' ? (
                        <button
                          className="btn btn-xs btn-success"
                          onClick={() => updateOrderStatus(order.id, 'Completed')}
                        >
                          Complete
                        </button>
                      ) : (
                        <button
                          className="btn btn-xs btn-outline"
                          onClick={() => updateOrderStatus(order.id, 'Open')}
                        >
                          Reopen
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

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

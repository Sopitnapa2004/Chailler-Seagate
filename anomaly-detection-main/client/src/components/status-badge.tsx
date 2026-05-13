'use client';

interface StatusBadgeProps {
  status: 'Normal' | 'Warning' | 'Critical';
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const colorClass = {
    Normal: 'badge-success',
    Warning: 'badge-warning',
    Critical: 'badge-error'
  }[status];

  return (
    <span className={`badge ${colorClass} text-xs font-medium`}>
      {status}
    </span>
  );
}
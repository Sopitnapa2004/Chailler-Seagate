'use client';

import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
}

export default function StatCard({ title, value, icon: Icon }: StatCardProps) {
  return (
    <div className="card bg-base-100 shadow-md border border-base-200">
      <div className="card-body p-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon size={24} className="text-primary" />
          </div>
          <div>
            <p className="text-sm text-base-content/70 font-medium">{title}</p>
            <p className="text-2xl font-bold text-base-content">{value}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
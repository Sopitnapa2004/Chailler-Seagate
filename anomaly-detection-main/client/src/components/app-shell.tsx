'use client';

import { ReactNode } from 'react';
import Sidebar from '@/components/sidebar';

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="relative flex min-h-screen overflow-hidden">
        <Sidebar />
        <main className="flex-1 bg-slate-950/95 p-6 lg:p-8">
          <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6">{children}</div>
        </main>
      </div>
    </div>
  );
}

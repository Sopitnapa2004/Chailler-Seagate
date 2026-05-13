'use client';

import { useEffect, useState } from 'react';

interface LastUpdatedBarProps {
  /** Refresh interval in seconds (default: 30) */
  intervalSec?: number;
  onRefresh?: () => void;
}

export default function LastUpdatedBar({ intervalSec = 30, onRefresh }: LastUpdatedBarProps) {
  const [now, setNow] = useState(new Date());
  const [countdown, setCountdown] = useState(intervalSec);

  useEffect(() => {
    const clockTick = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(clockTick);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          onRefresh?.();
          return intervalSec;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [intervalSec, onRefresh]);

  const progress = ((intervalSec - countdown) / intervalSec) * 100;

  return (
    <div className="flex items-center gap-3 bg-base-200/60 rounded-lg px-4 py-2 text-sm mb-4">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
      </span>
      <span className="text-base-content/60 font-medium">Live</span>
      <span className="font-mono font-semibold text-base-content" suppressHydrationWarning>
        {now.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
      </span>
      <span className="flex-1" />
      <span className="text-base-content/50 text-xs">Next refresh</span>
      <div className="w-20 h-1.5 bg-base-300 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-1000"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="font-mono text-xs text-base-content/60 min-w-7" suppressHydrationWarning>
        {countdown}s
      </span>
    </div>
  );
}

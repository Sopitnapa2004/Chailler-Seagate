'use client';

interface HealthScoreBadgeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export default function HealthScoreBadge({ score, size = 'md', showLabel = true }: HealthScoreBadgeProps) {
  const color = score >= 85 ? 'text-success' : score >= 65 ? 'text-warning' : 'text-error';
  const bg    = score >= 85 ? 'bg-success/10' : score >= 65 ? 'bg-warning/10' : 'bg-error/10';
  const ring  = score >= 85 ? 'ring-success/30' : score >= 65 ? 'ring-warning/30' : 'ring-error/30';
  const label = score >= 85 ? 'ดี' : score >= 65 ? 'ปานกลาง' : 'วิกฤต';

  const sizes = { sm: 'text-lg w-10 h-10', md: 'text-2xl w-14 h-14', lg: 'text-4xl w-20 h-20' };

  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`${sizes[size]} ${bg} ${color} ring-2 ${ring} rounded-full flex items-center justify-center font-bold font-mono`}>
        {score}
      </div>
      {showLabel && <span className={`text-xs font-medium ${color}`}>{label}</span>}
    </div>
  );
}

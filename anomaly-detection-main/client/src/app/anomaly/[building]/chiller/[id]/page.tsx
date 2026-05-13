import Link from 'next/link';
import StatusBadge from '@/components/status-badge';

export default function ChillerDetailPage({ params }: { params: { building: string; id: string } }) {
  const { building, id } = params;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href={`/anomaly/${building}`} className="btn btn-ghost btn-sm">← Back</Link>
        <h1 className="text-3xl font-bold">{id} Details</h1>
      </div>

      <div className="card bg-base-100 shadow-md border border-base-200">
        <div className="card-body p-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-base-content/60">Building</p>
                <h2 className="text-2xl font-semibold">{building}</h2>
              </div>
              <StatusBadge status="Normal" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg border border-base-200 p-4 bg-base-200/80">
                <p className="text-sm text-base-content/60">COP</p>
                <p className="text-3xl font-bold">5.2</p>
              </div>
              <div className="rounded-lg border border-base-200 p-4 bg-base-200/80">
                <p className="text-sm text-base-content/60">Load</p>
                <p className="text-3xl font-bold">71%</p>
              </div>
            </div>

            <div className="text-base-content/70 text-sm">
              <p>This is a placeholder detail page for the selected chiller. Replace with live KPI cards, alerts, and trending data as needed.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

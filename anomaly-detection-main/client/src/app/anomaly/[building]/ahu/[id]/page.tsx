import Link from 'next/link';
import StatusBadge from '@/components/status-badge';

export default function AHUDetailPage({ params }: { params: { building: string; id: string } }) {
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
              <StatusBadge status="Warning" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg border border-base-200 p-4 bg-base-200/80">
                <p className="text-sm text-base-content/60">Supply Temp</p>
                <p className="text-3xl font-bold">14.8°C</p>
              </div>
              <div className="rounded-lg border border-base-200 p-4 bg-base-200/80">
                <p className="text-sm text-base-content/60">Return Temp</p>
                <p className="text-3xl font-bold">24.1°C</p>
              </div>
            </div>

            <div className="text-base-content/70 text-sm">
              <p>Use this page to display AHU-specific anomalies, channel status, and parameter thresholds for the selected unit.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

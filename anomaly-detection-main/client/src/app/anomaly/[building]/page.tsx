import Link from 'next/link';
import { Thermometer, Wind } from 'lucide-react';
import StatusBadge from '@/components/status-badge';

const BUILDING_DATA: Record<string, { chillers: any[]; ahus: any[] }> = {
  B1: {
    chillers: [
      { id: 'CH1', name: 'Chiller 1', status: 'Normal', cop: 5.2, load: 68 },
      { id: 'CH2', name: 'Chiller 2', status: 'Warning', cop: 4.1, load: 85 },
      { id: 'CH3', name: 'Chiller 3', status: 'Normal', cop: 5.5, load: 52 },
    ],
    ahus: [
      { id: 'AHU-01', name: 'AHU 01', status: 'Normal', supplyTemp: 14.2, returnTemp: 24.1 },
      { id: 'AHU-02', name: 'AHU 02', status: 'Normal', supplyTemp: 13.8, returnTemp: 23.9 },
      { id: 'AHU-03', name: 'AHU 03', status: 'Critical', supplyTemp: 18.5, returnTemp: 24.0 },
    ],
  },
  B2: {
    chillers: [
      { id: 'CH1', name: 'Chiller 1', status: 'Warning', cop: 4.3, load: 79 },
      { id: 'CH2', name: 'Chiller 2', status: 'Normal', cop: 5.0, load: 61 },
    ],
    ahus: [
      { id: 'AHU-01', name: 'AHU 01', status: 'Normal', supplyTemp: 15.0, returnTemp: 24.4 },
      { id: 'AHU-02', name: 'AHU 02', status: 'Normal', supplyTemp: 14.1, returnTemp: 23.7 },
    ],
  },
  B3: {
    chillers: [
      { id: 'CH1', name: 'Chiller 1', status: 'Normal', cop: 5.4, load: 60 },
      { id: 'CH2', name: 'Chiller 2', status: 'Warning', cop: 4.2, load: 88 },
      { id: 'CH3', name: 'Chiller 3', status: 'Normal', cop: 5.6, load: 49 },
      { id: 'CH4', name: 'Chiller 4', status: 'Normal', cop: 5.1, load: 70 },
    ],
    ahus: [
      { id: 'AHU-01', name: 'AHU 01', status: 'Normal', supplyTemp: 14.3, returnTemp: 24.3 },
      { id: 'AHU-02', name: 'AHU 02', status: 'Warning', supplyTemp: 16.0, returnTemp: 25.9 },
      { id: 'AHU-03', name: 'AHU 03', status: 'Normal', supplyTemp: 13.9, returnTemp: 23.8 },
    ],
  },
  B4: {
    chillers: [
      { id: 'CH1', name: 'Chiller 1', status: 'Normal', cop: 5.8, load: 55 },
      { id: 'CH2', name: 'Chiller 2', status: 'Normal', cop: 5.5, load: 53 },
    ],
    ahus: [
      { id: 'AHU-01', name: 'AHU 01', status: 'Normal', supplyTemp: 13.7, returnTemp: 23.5 },
      { id: 'AHU-02', name: 'AHU 02', status: 'Normal', supplyTemp: 14.0, returnTemp: 23.9 },
    ],
  },
  B5: {
    chillers: [
      { id: 'CH1', name: 'Chiller 1', status: 'Normal', cop: 5.3, load: 65 },
      { id: 'CH2', name: 'Chiller 2', status: 'Normal', cop: 5.0, load: 72 },
      { id: 'CH3', name: 'Chiller 3', status: 'Warning', cop: 4.4, load: 82 },
    ],
    ahus: [
      { id: 'AHU-01', name: 'AHU 01', status: 'Normal', supplyTemp: 14.5, returnTemp: 24.5 },
      { id: 'AHU-02', name: 'AHU 02', status: 'Normal', supplyTemp: 14.2, returnTemp: 24.0 },
      { id: 'AHU-03', name: 'AHU 03', status: 'Normal', supplyTemp: 14.1, returnTemp: 24.1 },
    ],
  },
  B6: {
    chillers: [
      { id: 'CH1', name: 'Chiller 1', status: 'Critical', cop: 3.9, load: 92 },
      { id: 'CH2', name: 'Chiller 2', status: 'Warning', cop: 4.3, load: 80 },
    ],
    ahus: [
      { id: 'AHU-01', name: 'AHU 01', status: 'Normal', supplyTemp: 14.7, returnTemp: 24.6 },
      { id: 'AHU-02', name: 'AHU 02', status: 'Normal', supplyTemp: 14.4, returnTemp: 24.2 },
      { id: 'AHU-03', name: 'AHU 03', status: 'Warning', supplyTemp: 15.2, returnTemp: 25.3 },
    ],
  },
};

export default function BuildingPage({ params }: { params: { building: string } }) {
  const { building } = params;
  const data = BUILDING_DATA[building] ?? { chillers: [], ahus: [] };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/anomaly" className="btn btn-ghost btn-sm">← Back</Link>
        <h1 className="text-3xl font-bold">{building} Overview</h1>
      </div>

      <section>
        <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
          <Thermometer size={20} className="text-primary" /> Chillers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {data.chillers.map(ch => (
            <Link key={ch.id} href={`/anomaly/${building}/chiller/${ch.id}`}>
              <div className="card bg-base-100 shadow-md border border-base-200 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="card-body p-4">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold">{ch.name}</h3>
                    <StatusBadge status={ch.status} />
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-base-content/60">COP</span>
                      <p className="font-mono font-bold">{ch.cop}</p>
                    </div>
                    <div>
                      <span className="text-base-content/60">Load</span>
                      <p className="font-mono font-bold">{ch.load}%</p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
          <Wind size={20} className="text-primary" /> AHUs
        </h2>
        <div className="overflow-x-auto card bg-base-100 shadow-md border border-base-200">
          <table className="table table-zebra w-full">
            <thead>
              <tr className="bg-base-200">
                <th>Unit</th>
                <th>Status</th>
                <th className="text-right">Supply Temp</th>
                <th className="text-right">Return Temp</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {data.ahus.map(ahu => (
                <tr key={ahu.id} className="hover:bg-base-200/50">
                  <td className="font-medium">{ahu.name}</td>
                  <td><StatusBadge status={ahu.status} /></td>
                  <td className="text-right font-mono">{ahu.supplyTemp}°C</td>
                  <td className="text-right font-mono">{ahu.returnTemp}°C</td>
                  <td className="text-right">
                    <Link href={`/anomaly/${building}/ahu/${ahu.id}`} className="btn btn-xs btn-outline">Detail</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

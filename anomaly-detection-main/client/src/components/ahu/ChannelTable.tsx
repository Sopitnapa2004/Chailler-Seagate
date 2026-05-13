'use client';

import StatusBadge from '@/components/status-badge';
import { mockAHUChannels } from '@/lib/mock-data';

export default function ChannelTable() {
  return (
    <div className="card bg-base-100 shadow-md border border-base-200">
      <div className="card-body p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="card-title text-lg">Channel Table</h3>
            <p className="text-sm text-base-content/60">Live AHU channel status overview</p>
          </div>
          <span className="text-xs text-base-content/60">{mockAHUChannels.length} channels</span>
        </div>

        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr className="bg-base-200">
                <th>Channel</th>
                <th>Status</th>
                <th className="text-right">Value</th>
                <th className="text-right">Updated</th>
              </tr>
            </thead>
            <tbody>
              {mockAHUChannels.map(channel => (
                <tr key={channel.id} className="hover:bg-base-200/50">
                  <td className="font-medium">{channel.name}</td>
                  <td><StatusBadge status={channel.status} /></td>
                  <td className="text-right font-mono">{channel.value} {channel.unit}</td>
                  <td className="text-right text-xs text-base-content/60">
                    {channel.lastUpdated.toLocaleTimeString('en-US', { 
                      hour: '2-digit', 
                      minute: '2-digit', 
                      second: '2-digit',
                      hour12: false 
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

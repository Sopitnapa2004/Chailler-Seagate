'use client';

import StatusBadge from './status-badge';
import { mockAHUChannels } from '@/lib/mock-data';

export default function ChannelTable() {
  return (
    <div className="card bg-base-100 shadow-md border border-base-200">
      <div className="card-body">
        <div className="flex items-center justify-between">
          <h3 className="card-title text-lg">AHU Channels</h3>
          <div className="badge badge-primary badge-outline animate-pulse">Live</div>
        </div>

        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr className="bg-base-200">
                <th className="text-left">Channel</th>
                <th className="text-right">Value</th>
                <th className="text-center">Status</th>
                <th className="text-center">Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {mockAHUChannels.map(channel => (
                <tr key={channel.id} className="hover:bg-base-200/50">
                  <td className="font-medium">{channel.name}</td>
                  <td className="text-right font-mono">
                    {channel.value} <span className="text-sm text-base-content/70">{channel.unit}</span>
                  </td>
                  <td className="text-center">
                    <StatusBadge status={channel.status} />
                  </td>
                  <td className="text-center text-sm text-base-content/60">
                    {channel.lastUpdated.toLocaleTimeString('en-US', { hour12: false })}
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
'use client';

import { useEffect, useRef, useState } from 'react';
import { mockAHUTrendSeries, chartHourLabels } from '@/lib/mock-data';

declare const Chart: any;

const TIME_RANGES = ['24h', '12h', '6h'] as const;
type TimeRange = typeof TIME_RANGES[number];

const RANGE_SLICE: Record<TimeRange, number> = { '24h': 24, '12h': 12, '6h': 6 };

function loadChartJs(): Promise<any> {
  if (typeof window === 'undefined') return Promise.reject(new Error('Chart.js can only be loaded in the browser'));

  const chartGlobal = (window as any).Chart;
  if (chartGlobal) return Promise.resolve(chartGlobal);

  const existingScript = document.querySelector<HTMLScriptElement>('script[src*="chart.umd.js"]');
  if (existingScript) {
    return new Promise((resolve, reject) => {
      existingScript.addEventListener('load', () => {
        const loadedChart = (window as any).Chart;
        if (loadedChart) resolve(loadedChart);
        else reject(new Error('Chart.js loaded but Chart global is missing'));
      });
      existingScript.addEventListener('error', () => reject(new Error('Failed to load Chart.js')));
    });
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.js';
    script.async = true;
    script.onload = () => {
      const loadedChart = (window as any).Chart;
      if (loadedChart) resolve(loadedChart);
      else reject(new Error('Chart.js loaded but Chart global is missing'));
    };
    script.onerror = () => reject(new Error('Failed to load Chart.js'));
    document.head.appendChild(script);
  });
}

export default function AhuTrendChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<any>(null);
  const [channelIdx, setChannelIdx] = useState(0);
  const [range, setRange] = useState<TimeRange>('24h');

  const series = mockAHUTrendSeries[channelIdx];

  useEffect(() => {
    if (!canvasRef.current) return;

    loadChartJs()
      .then(() => {
        if (!canvasRef.current) return;

        const sliceLen = RANGE_SLICE[range];
        const slicedData = series.data.slice(-sliceLen);
        const slicedLabels = chartHourLabels.slice(-sliceLen);

        const warningMinData = Array(sliceLen).fill(series.warningMin);
        const warningMaxData = Array(sliceLen).fill(series.warningMax);

        chartRef.current?.destroy();

        chartRef.current = new Chart(canvasRef.current, {
          type: 'line',
          data: {
            labels: slicedLabels,
            datasets: [
              {
                label: `${series.label} (${series.unit})`,
                data: slicedData,
                borderColor: series.color,
                backgroundColor: series.color + '18',
                fill: true,
                borderWidth: 2,
                pointRadius: 0,
                tension: 0.4,
              },
              {
                label: 'Warning max',
                data: warningMaxData,
                borderColor: '#E8A020',
                borderWidth: 1,
                borderDash: [5, 4],
                pointRadius: 0,
                fill: false,
              },
              {
                label: 'Warning min',
                data: warningMinData,
                borderColor: '#4E9FDD',
                borderWidth: 1,
                borderDash: [5, 4],
                pointRadius: 0,
                fill: false,
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
              legend: { display: false },
              tooltip: {
                callbacks: {
                  label: (ctx: any) => ` ${ctx.dataset.label}: ${Number(ctx.raw).toFixed(2)} ${series.unit}`,
                },
              },
            },
            scales: {
              x: {
                ticks: { font: { size: 11 }, maxTicksLimit: 8 },
                grid: { color: 'rgba(128,128,128,0.1)' },
              },
              y: {
                ticks: {
                  font: { size: 11 },
                  callback: (v: number) => `${v.toFixed(1)} ${series.unit}`,
                },
                grid: { color: 'rgba(128,128,128,0.1)' },
              },
            },
          },
        });
      })
      .catch((error) => {
        console.error('Failed to load Chart.js:', error);
      });

    return () => chartRef.current?.destroy();
  }, [channelIdx, range, series]);

  return (
    <div className="card bg-base-100 shadow-md border border-base-200">
      <div className="card-body">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
          <h3 className="card-title text-base">AHU Trend Chart</h3>

          <div className="join">
            {TIME_RANGES.map(r => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`join-item btn btn-xs ${range === r ? 'btn-primary' : 'btn-ghost border border-base-300'}`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {mockAHUTrendSeries.map((s, i) => (
            <button
              key={s.channelId}
              onClick={() => setChannelIdx(i)}
              className={`btn btn-xs rounded-full ${channelIdx === i ? 'btn-primary' : 'btn-ghost btn-outline'}`}
              style={channelIdx === i ? {} : { borderColor: s.color + '60', color: s.color }}
            >
              <span
                className="inline-block w-2 h-2 rounded-full mr-1"
                style={{ background: s.color }}
              />
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 mb-3 text-xs text-base-content/50">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-0.5 rounded" style={{ background: series.color }} />
            {series.label}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3 border-t border-dashed border-yellow-500" />
            Warning max ({series.warningMax} {series.unit})
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3 border-t border-dashed border-blue-400" />
            Warning min ({series.warningMin} {series.unit})
          </span>
        </div>

        <div style={{ position: 'relative', height: '240px' }}>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={`AHU trend chart for ${series.label} over ${range}`}
          />
        </div>
      </div>
    </div>
  );
}

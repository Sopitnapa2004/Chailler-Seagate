'use client';

import { useEffect, useRef, useState } from 'react';
import { overlayParamSeries, chartHourLabels } from './mock-chiller-data';

interface ChartInstance {
  destroy: () => void;
}

interface ChartConstructor {
  new (canvas: HTMLCanvasElement, config: {
    type: string;
    data: {
      labels: string[];
      datasets: Array<{
        label: string;
        data: number[];
        borderColor: string;
        backgroundColor: string;
        yAxisID: string;
        fill: boolean;
        borderWidth: number;
        borderDash?: number[];
        pointRadius: number;
        tension: number;
      }>;
    };
    options: {
      responsive: boolean;
      maintainAspectRatio: boolean;
      interaction: { mode: string; intersect: boolean };
      plugins: {
        legend: { display: boolean };
        tooltip: {
          callbacks: {
            label: (ctx: { datasetIndex: number; raw: number | string }) => string;
          };
        };
      };
      scales: Record<string, {
        type?: string;
        position?: string;
        title?: { display: boolean; text: string; color?: string; font?: { size: number } };
        ticks: { font: { size: number }; maxTicksLimit?: number; callback?: (value: number) => string; color?: string };
        grid: { color?: string; drawOnChartArea?: boolean };
        min?: number;
        max?: number;
      }>;
    };
  }): ChartInstance;
}

const PARAM_OPTIONS = overlayParamSeries.map((s, i) => ({ label: `${s.label} (${s.unit})`, value: i }));

function loadChartJs(): Promise<ChartConstructor> {
  if (typeof window === 'undefined') return Promise.reject(new Error('Chart.js can only be loaded in the browser'));

  const existingScript = document.querySelector<HTMLScriptElement>('script[src*="chart.js"]');
  const chartGlobal = (window as any).Chart;

  if (chartGlobal) {
    return Promise.resolve(chartGlobal as ChartConstructor);
  }

  if (existingScript) {
    return new Promise((resolve, reject) => {
      existingScript.addEventListener('load', () => {
        const loadedChart = (window as any).Chart;
        if (loadedChart) resolve(loadedChart as ChartConstructor);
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
      if (loadedChart) resolve(loadedChart as ChartConstructor);
      else reject(new Error('Chart.js loaded but Chart global is missing'));
    };
    script.onerror = () => reject(new Error('Failed to load Chart.js'));
    document.head.appendChild(script);
  });
}

export default function MultiParamOverlayChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<ChartInstance | null>(null);
  const [paramA, setParamA] = useState(0);
  const [paramB, setParamB] = useState(1);

  useEffect(() => {
    let cancelled = false;

    if (!canvasRef.current) return;

    loadChartJs()
      .then((Chart) => {
        if (cancelled || !canvasRef.current) return;

        const pA = overlayParamSeries[paramA];
        const pB = overlayParamSeries[paramB];

        if (chartRef.current) chartRef.current.destroy();

        chartRef.current = new Chart(canvasRef.current, {
          type: 'line',
          data: {
            labels: chartHourLabels,
            datasets: [
              {
                label: `${pA.label} (${pA.unit})`,
                data: pA.data,
                borderColor: pA.color,
                backgroundColor: 'transparent',
                fill: false,
                borderWidth: 2,
                borderDash: pA.dash,
                pointRadius: 0,
                tension: 0.4,
                yAxisID: 'yA',
              },
              {
                label: `${pB.label} (${pB.unit})`,
                data: pB.data,
                borderColor: pB.color,
                backgroundColor: 'transparent',
                fill: false,
                borderWidth: 2,
                borderDash: pB.dash,
                pointRadius: 0,
                tension: 0.4,
                yAxisID: 'yB',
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
                  label: (ctx: { datasetIndex: number; raw: number | string }) => {
                    const series = ctx.datasetIndex === 0 ? pA : pB;
                    return ` ${series.label}: ${Number(ctx.raw).toFixed(1)} ${series.unit}`;
                  },
                },
              },
            },
            scales: {
              x: {
                ticks: { font: { size: 11 }, maxTicksLimit: 8 },
                grid: { color: 'rgba(128,128,128,0.1)' },
              },
              yA: {
                type: 'linear',
                position: 'left',
                ticks: {
                  font: { size: 11 },
                  callback: (v: number) => v.toFixed(1),
                  color: pA.color,
                },
                grid: { color: 'rgba(128,128,128,0.1)' },
                title: { display: true, text: `${pA.label} (${pA.unit})`, color: pA.color, font: { size: 11 } },
              },
              yB: {
                type: 'linear',
                position: 'right',
                ticks: {
                  font: { size: 11 },
                  callback: (v: number) => v.toFixed(1),
                  color: pB.color,
                },
                grid: { drawOnChartArea: false },
                title: { display: true, text: `${pB.label} (${pB.unit})`, color: pB.color, font: { size: 11 } },
              },
            },
          },
        });
      })
      .catch((error) => {
        console.error('Failed to load Chart.js:', error);
      });

    return () => {
      cancelled = true;
      chartRef.current?.destroy();
    };
  }, [paramA, paramB]);

  const pA = overlayParamSeries[paramA];
  const pB = overlayParamSeries[paramB];

  return (
    <div className="card bg-base-100 shadow-md border border-base-200">
      <div className="card-body">
        <h3 className="card-title text-base mb-3">Multi-Parameter Overlay Chart</h3>

        <div className="flex flex-wrap gap-4 mb-4">
          <div className="flex-1 min-w-50">
            <label className="text-xs text-base-content/60 block mb-1">Parameter A (left axis)</label>
            <select
              className="select select-bordered select-sm w-full"
              value={paramA}
              onChange={e => setParamA(Number(e.target.value))}
            >
              {PARAM_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
          <div className="self-end pb-1 text-base-content/30 font-bold">vs</div>
          <div className="flex-1 min-w-50">
            <label className="text-xs text-base-content/60 block mb-1">Parameter B (right axis)</label>
            <select
              className="select select-bordered select-sm w-full"
              value={paramB}
              onChange={e => setParamB(Number(e.target.value))}
            >
              {PARAM_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-5 mb-3 text-xs text-base-content/60">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-2.5 rounded-sm inline-block" style={{ background: pA.color }} />
            {pA.label} ({pA.unit})
          </span>
          <span className="flex items-center gap-1.5">
            <span
              className="w-3 h-2.5 rounded-sm inline-block"
              style={{ background: pB.color, border: `1.5px dashed ${pB.color}` }}
            />
            {pB.label} ({pB.unit})
          </span>
        </div>

        <div style={{ position: 'relative', width: '100%', height: '260px' }}>
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={`Overlay chart comparing ${pA.label} and ${pB.label} over 24 hours`}
          >
            Overlay chart: {pA.label} vs {pB.label} over 24 hours.
          </canvas>
        </div>
      </div>
    </div>
  );
}

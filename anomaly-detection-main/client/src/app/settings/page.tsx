'use client';

import { useEffect, useState } from 'react';
import { Info, RotateCcw, Save, Settings as SettingsIcon } from 'lucide-react';

interface ThresholdConfig {
  chillerCopMin: number;
  chillerLoadMax: number;
  chillerSupplyTempMax: number;
  chillerCondenserTempMax: number;
  ahuSupplyTempMax: number;
  ahuFilterDpMax: number;
  ahuReturnTempMax: number;
}

interface ThresholdLogEntry {
  timestamp: string;
  config: ThresholdConfig;
}

const THRESHOLD_KEY = 'facility-thresholds-v1';
const LOG_KEY = 'facility-threshold-log-v1';

const DEFAULT_THRESHOLDS: ThresholdConfig = {
  chillerCopMin: 4.5,
  chillerLoadMax: 85,
  chillerSupplyTempMax: 7.5,
  chillerCondenserTempMax: 40,
  ahuSupplyTempMax: 18,
  ahuFilterDpMax: 240,
  ahuReturnTempMax: 24,
};

const FIELD_CONFIG = [
  { key: 'chillerCopMin', label: 'Chiller COP Min', unit: 'kW/kW', min: 2, max: 8 },
  { key: 'chillerLoadMax', label: 'Chiller Load Max', unit: '%', min: 60, max: 100 },
  { key: 'chillerSupplyTempMax', label: 'Chilled Supply Temp Max', unit: '°C', min: 4, max: 12 },
  { key: 'chillerCondenserTempMax', label: 'Condenser Temp Max', unit: '°C', min: 30, max: 60 },
  { key: 'ahuSupplyTempMax', label: 'AHU Supply Temp Max', unit: '°C', min: 12, max: 25 },
  { key: 'ahuFilterDpMax', label: 'AHU Filter DP Max', unit: 'Pa', min: 100, max: 400 },
  { key: 'ahuReturnTempMax', label: 'AHU Return Temp Max', unit: '°C', min: 18, max: 28 },
] as const;

function loadThresholds(): ThresholdConfig {
  if (typeof window === 'undefined') return DEFAULT_THRESHOLDS;
  try {
    const raw = localStorage.getItem(THRESHOLD_KEY);
    if (!raw) return DEFAULT_THRESHOLDS;
    return { ...DEFAULT_THRESHOLDS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_THRESHOLDS;
  }
}

function saveThresholds(config: ThresholdConfig) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(THRESHOLD_KEY, JSON.stringify(config));
  const log: ThresholdLogEntry[] = JSON.parse(localStorage.getItem(LOG_KEY) ?? '[]');
  log.unshift({ timestamp: new Date().toISOString(), config });
  localStorage.setItem(LOG_KEY, JSON.stringify(log.slice(0, 20)));
}

function loadThresholdLog(): ThresholdLogEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(LOG_KEY) ?? '[]');
  } catch {
    return [];
  }
}

export default function SettingsPage() {
  const [config, setConfig] = useState<ThresholdConfig>(DEFAULT_THRESHOLDS);
  const [backup, setBackup] = useState<ThresholdConfig>(DEFAULT_THRESHOLDS);
  const [log, setLog] = useState<ThresholdLogEntry[]>([]);
  const [activeTab, setActiveTab] = useState<'Chiller' | 'AHU'>('Chiller');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const loaded = loadThresholds();
    setConfig(loaded);
    setBackup(loaded);
    setLog(loadThresholdLog());
  }, []);

  const isDirty = JSON.stringify(config) !== JSON.stringify(backup);

  const handleChange = (key: keyof ThresholdConfig, value: number) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    saveThresholds(config);
    setBackup(config);
    setLog(loadThresholdLog());
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2400);
  };

  const handleReset = () => {
    setConfig(DEFAULT_THRESHOLDS);
    saveThresholds(DEFAULT_THRESHOLDS);
    setBackup(DEFAULT_THRESHOLDS);
    setLog(loadThresholdLog());
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-base-content/60 flex items-center gap-2">
            <SettingsIcon size={18} /> Settings
          </p>
          <h1 className="text-3xl font-bold">Threshold Configuration</h1>
          <p className="text-sm text-base-content/70 mt-1">Configure threshold values for Chiller and AHU systems, with change history saved to localStorage.</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button className="btn btn-outline btn-sm gap-2" type="button" onClick={handleReset}>
            <RotateCcw size={16} /> Reset Defaults
          </button>
          <button className="btn btn-primary btn-sm gap-2" type="button" onClick={handleSave} disabled={!isDirty}>
            <Save size={16} /> Save Changes
          </button>
        </div>
      </div>

      <div className="tabs">
        {(['Chiller', 'AHU'] as const).map(tab => (
          <button
            key={tab}
            type="button"
            className={`tab ${activeTab === tab ? 'tab-active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {FIELD_CONFIG.filter(field => activeTab === 'Chiller' ? field.key.startsWith('chiller') : field.key.startsWith('ahu')).map(field => (
          <div key={field.key} className="card bg-base-100 border border-base-200 shadow-sm">
            <div className="card-body">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-semibold">{field.label}</h2>
                  <p className="text-xs text-base-content/60">{field.unit}</p>
                </div>
                <div className="text-right text-xs text-base-content/70">{activeTab}</div>
              </div>
              <input
                type="number"
                className="input input-bordered w-full mt-4"
                min={field.min}
                max={field.max}
                step="0.1"
                value={config[field.key]}
                onChange={e => handleChange(field.key, Number(e.target.value))}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="card bg-base-100 border border-base-200 shadow-sm">
        <div className="card-body">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="card-title">Change Log</h2>
              <p className="text-sm text-base-content/70">Track the most recent threshold configuration changes.</p>
            </div>
            {saved && <span className="badge badge-success badge-outline">Saved</span>}
          </div>

          {log.length === 0 ? (
            <div className="text-sm text-base-content/60">No threshold changes have been recorded yet.</div>
          ) : (
            <div className="space-y-3">
              {log.slice(0, 8).map(entry => (
                <div key={entry.timestamp} className="rounded-xl border border-base-200 p-4 bg-base-50">
                  <div className="flex items-center justify-between gap-3 text-sm text-base-content/70">
                    <span>{new Date(entry.timestamp).toLocaleString()}</span>
                    <span className="badge badge-outline badge-sm">{Object.keys(entry.config).length} values</span>
                  </div>
                  <div className="grid gap-2 mt-3 text-sm">
                    {Object.entries(entry.config).map(([key, value]) => (
                      <div key={key} className="flex justify-between gap-3 text-base-content/80">
                        <span>{key}</span>
                        <span className="font-semibold">{Number(value).toFixed(1)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="alert alert-info shadow-lg">
        <div>
          <Info size={18} />
          <span>Changes are saved to localStorage and can be used by the AHU monitoring page.</span>
        </div>
      </div>
    </div>
  );
}

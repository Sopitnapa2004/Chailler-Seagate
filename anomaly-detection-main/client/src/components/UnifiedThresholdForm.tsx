'use client';

import { useEffect, useState } from 'react';
import { Save, RotateCcw, History, ChevronUp, ChevronDown } from 'lucide-react';
import { ThresholdConfig, DEFAULT_THRESHOLDS, loadThresholds, saveThresholds, loadThresholdLog, ThresholdLogEntry } from '@/lib/mock-data-full';

interface FieldDef {
  key: keyof ThresholdConfig;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  system: 'Chiller' | 'AHU';
  description: string;
}

const FIELDS: FieldDef[] = [
  { key: 'chillerCopMin',           label: 'COP ขั้นต่ำ',              unit: '',    min: 2.0, max: 7.0,  step: 0.1,  system: 'Chiller', description: 'ต่ำกว่านี้ = ประสิทธิภาพต่ำ ควรตรวจสอบ' },
  { key: 'chillerLoadMax',          label: 'Load สูงสุด',              unit: '%',   min: 50,  max: 100,  step: 1,    system: 'Chiller', description: 'สูงกว่านี้ติดต่อกัน = เสี่ยง overload' },
  { key: 'chillerSupplyTempMax',    label: 'CHW Supply Temp สูงสุด',   unit: '°C',  min: 5.0, max: 12.0, step: 0.5,  system: 'Chiller', description: 'สูงกว่า setpoint = cooling ไม่เพียงพอ' },
  { key: 'chillerCondenserTempMax', label: 'Condenser Temp สูงสุด',    unit: '°C',  min: 30,  max: 50,   step: 0.5,  system: 'Chiller', description: 'สูงเกินไป = condenser fouling หรือน้ำหล่อเย็นมีปัญหา' },
  { key: 'ahuSupplyTempMax',        label: 'Supply Air Temp สูงสุด',   unit: '°C',  min: 10,  max: 20,   step: 0.5,  system: 'AHU',     description: 'สูงกว่า setpoint = coil หรือ valve มีปัญหา' },
  { key: 'ahuFilterDpMax',          label: 'Filter Pressure Drop สูงสุด', unit: 'Pa', min: 50, max: 300, step: 10,   system: 'AHU',     description: 'สูงกว่านี้ = filter อุดตัน ควรเปลี่ยน' },
  { key: 'ahuReturnTempMax',        label: 'Return Air Temp สูงสุด',   unit: '°C',  min: 22,  max: 30,   step: 0.5,  system: 'AHU',     description: 'สูงเกิน = โหลดห้องสูง หรือ vent ไม่เพียงพอ' },
];

export default function UnifiedThresholdForm() {
  const [config, setConfig]       = useState<ThresholdConfig>(DEFAULT_THRESHOLDS);
  const [saved, setSaved]         = useState<ThresholdConfig>(DEFAULT_THRESHOLDS);
  const [log, setLog]             = useState<ThresholdLogEntry[]>([]);
  const [showLog, setShowLog]     = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'Chiller' | 'AHU'>('Chiller');

  useEffect(() => {
    const cfg = loadThresholds();
    setConfig(cfg);
    setSaved(cfg);
    setLog(loadThresholdLog());
  }, []);

  const isDirty = JSON.stringify(config) !== JSON.stringify(saved);

  const handleSave = () => {
    saveThresholds(config);
    setSaved(config);
    setLog(loadThresholdLog());
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleReset = () => {
    setConfig(saved);
  };

  const handleResetDefault = () => {
    if (confirm('รีเซ็ตทุก threshold กลับค่าเริ่มต้น?')) {
      setConfig(DEFAULT_THRESHOLDS);
    }
  };

  const fields = FIELDS.filter(f => f.system === activeTab);

  return (
    <div className="card bg-base-100 shadow-md border border-base-200">
      <div className="card-body">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <h3 className="card-title text-lg">ตั้งค่า Threshold</h3>
          <div className="flex items-center gap-2">
            {isDirty && <span className="badge badge-warning badge-sm">ยังไม่ได้บันทึก</span>}
            <button onClick={() => setShowLog(!showLog)}
              className="btn btn-ghost btn-xs gap-1">
              <History size={14} /> Log {showLog ? <ChevronUp size={12}/> : <ChevronDown size={12}/>}
            </button>
          </div>
        </div>

        {/* Tab */}
        <div className="tabs tabs-boxed mb-4 w-fit">
          {(['Chiller','AHU'] as const).map(t => (
            <button key={t} onClick={() => setActiveTab(t)}
              className={`tab ${activeTab === t ? 'tab-active' : ''}`}>{t}</button>
          ))}
        </div>

        {/* Fields */}
        <div className="space-y-5">
          {fields.map(f => {
            const val = config[f.key] as number;
            const defaultVal = DEFAULT_THRESHOLDS[f.key] as number;
            const changed = val !== defaultVal;

            return (
              <div key={f.key} className={`p-3 rounded-lg border ${changed ? 'border-primary/30 bg-primary/5' : 'border-base-200'}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div>
                    <label className="text-sm font-medium">
                      {f.label}
                      {changed && <span className="badge badge-primary badge-xs ml-2">แก้ไข</span>}
                    </label>
                    <p className="text-xs text-base-content/50">{f.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={val}
                      min={f.min} max={f.max} step={f.step}
                      onChange={e => setConfig(c => ({ ...c, [f.key]: parseFloat(e.target.value) }))}
                      className="input input-bordered input-sm w-24 text-right font-mono"
                    />
                    <span className="text-sm text-base-content/60 w-8">{f.unit}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-base-content/40 w-12 text-right">{f.min}{f.unit}</span>
                  <input
                    type="range"
                    min={f.min} max={f.max} step={f.step}
                    value={val}
                    onChange={e => setConfig(c => ({ ...c, [f.key]: parseFloat(e.target.value) }))}
                    className="range range-primary range-sm flex-1"
                  />
                  <span className="text-xs text-base-content/40 w-12">{f.max}{f.unit}</span>
                </div>
                <div className="text-xs text-base-content/40 mt-1">
                  ค่าเริ่มต้น: <span className="font-mono">{defaultVal}{f.unit}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Save Success */}
        {saveSuccess && (
          <div className="alert alert-success mt-4 py-2">
            <span className="text-sm">✓ บันทึก threshold เรียบร้อยแล้ว</span>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-2 mt-4">
          <button onClick={handleSave} disabled={!isDirty}
            className="btn btn-primary btn-sm gap-2">
            <Save size={14} /> บันทึก
          </button>
          <button onClick={handleReset} disabled={!isDirty}
            className="btn btn-outline btn-sm gap-2">
            <RotateCcw size={14} /> ยกเลิกการแก้ไข
          </button>
          <button onClick={handleResetDefault} className="btn btn-ghost btn-sm text-base-content/50">
            รีเซ็ตค่าเริ่มต้น
          </button>
        </div>

        {/* Change Log */}
        {showLog && (
          <div className="mt-4 border-t border-base-200 pt-4">
            <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
              <History size={14} /> ประวัติการเปลี่ยน Threshold
            </h4>
            {log.length === 0 ? (
              <p className="text-sm text-base-content/40">ยังไม่มีประวัติการเปลี่ยนแปลง</p>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {log.map((entry, i) => (
                  <div key={i} className="text-xs border border-base-200 rounded-lg p-3">
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">{entry.changedBy}</span>
                      <span className="text-base-content/50">{new Date(entry.changedAt).toLocaleString('th-TH')}</span>
                    </div>
                    <div className="font-mono text-base-content/60 grid grid-cols-2 gap-x-4 gap-y-0.5">
                      {FIELDS.map(f => (
                        <span key={f.key}>{f.label}: <strong>{entry.values[f.key]}{f.unit}</strong></span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

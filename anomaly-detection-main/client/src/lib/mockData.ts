// ============================================================
//  lib/mockData.ts — Engineering Data (Work Instruction §7.3)
// ============================================================
import type {
  Building,
  ChillerSystem,
  ChillerParam,
  AlertLog,
  ThresholdConfig,
  SystemStatus,
} from '@/types'

// ── Helpers ─────────────────────────────────────────────────
function hist(base: number, spread: number, dir: 'rising' | 'falling' | 'stable' = 'stable'): number[] {
  return Array.from({ length: 24 }, (_, i) => {
    let val = base
    if (dir === 'rising') val += (spread * i) / 23
    else if (dir === 'falling') val -= (spread * i) / 23
    return parseFloat((val + (Math.random() - 0.5) * spread * 0.1).toFixed(2))
  })
}

/** Returns how many % of the way from safe-centre to threshold a value is.
 *  0 = perfectly in range, 100 = at threshold, >100 = out. */
function pctToThreshold(value: number, min?: number, max?: number): number {
  if (max !== undefined && value > max) return ((value - max) / Math.abs(max)) * 100 + 100
  if (min !== undefined && value < min) return ((min - value) / Math.abs(min)) * 100 + 100
  if (max !== undefined) return ((max - value) / (max - (min ?? 0))) * 100
  if (min !== undefined) return ((value - min) / ((max ?? 100) - min)) * 100
  return 0
}

function deriveStatus(value: number, min?: number, max?: number): 'ok' | 'trend' | 'out' {
  const pct = pctToThreshold(value, min, max)
  if (pct >= 100) return 'out'
  if (pct >= 80) return 'trend'
  return 'ok'
}

// ── Thresholds (Work Instruction D0000073463 Rev AG §7.3) ──
const PROCESS_THRESHOLDS: ThresholdConfig = {
  copMin:          3.5,
  loadMax:         90,
  chwSupplyTempMin:40,   chwSupplyTempMax: 46,   // °F
  condEnterTempMin:78,   condEnterTempMax: 90,   // °F (optimise 85)
  evapApproachMax: 10,                            // °F  (Trigger 8)
  condApproachMax: 10,                            // °F  (Trigger 8)
  condSatRefrigMax:114,                           // PSIG
  evapRefrigMin:  -9.5,  evapRefrigMax:   -6,    // psig
  evapFlowMin:    1600,  evapFlowMax:    2400,    // GPM
  condFlowMin:    2700,  condFlowMax:    3300,    // GPM
  filterDpMax:     250,                           // Pa
}

const HVAC_THRESHOLDS: ThresholdConfig = {
  copMin:          4.0,
  loadMax:         90,
  chwSupplyTempMin:12,   chwSupplyTempMax: 16,   // °C
  condEnterTempMin:78,   condEnterTempMax: 90,
  evapApproachMax: 10,
  condApproachMax: 10,
  condSatRefrigMax:114,
  evapRefrigMin:  -9.5,  evapRefrigMax:   -6,
  evapFlowMin:    1600,  evapFlowMax:    2400,
  condFlowMin:    2700,  condFlowMax:    3300,
  filterDpMax:     250,
}

// ── PROCESS_CH-7 Parameters ─────────────────────────────────
function buildP7Params(): ChillerParam[] {
  return [
    {
      id: 'chw_supply_temp', label: 'CHW Supply Temp', value: 42.1, unit: '°F',
      min: PROCESS_THRESHOLDS.chwSupplyTempMin, max: PROCESS_THRESHOLDS.chwSupplyTempMax,
      status: deriveStatus(42.1, 40, 46), trend: 'stable',
      history: hist(42, 2), warningPct: pctToThreshold(42.1, 40, 46),
    },
    {
      id: 'evap_approach', label: 'Evaporator Approach', value: 12.0, unit: '°F',
      max: PROCESS_THRESHOLDS.evapApproachMax,
      status: deriveStatus(12.0, undefined, 10), trend: 'rising',
      history: hist(8, 4, 'rising'), warningPct: pctToThreshold(12.0, undefined, 10),
    },
    {
      id: 'cond_entering_temp', label: 'Condenser Entering Temp', value: 93.0, unit: '°F',
      min: PROCESS_THRESHOLDS.condEnterTempMin, max: PROCESS_THRESHOLDS.condEnterTempMax,
      status: deriveStatus(93.0, 78, 90), trend: 'rising',
      history: hist(85, 8, 'rising'), warningPct: pctToThreshold(93.0, 78, 90),
    },
    {
      id: 'cond_sat_refrig', label: 'Condenser Sat Refrig', value: 108, unit: 'PSIG',
      max: PROCESS_THRESHOLDS.condSatRefrigMax,
      status: deriveStatus(108, undefined, 114), trend: 'stable',
      history: hist(110, 4), warningPct: pctToThreshold(108, undefined, 114),
    },
    {
      id: 'evap_flow', label: 'Evaporator Flow', value: 1980, unit: 'GPM',
      min: PROCESS_THRESHOLDS.evapFlowMin, max: PROCESS_THRESHOLDS.evapFlowMax,
      status: deriveStatus(1980, 1600, 2400), trend: 'stable',
      history: hist(2000, 200), warningPct: pctToThreshold(1980, 1600, 2400),
    },
    {
      id: 'cond_flow', label: 'Condenser Flow', value: 2950, unit: 'GPM',
      min: PROCESS_THRESHOLDS.condFlowMin, max: PROCESS_THRESHOLDS.condFlowMax,
      status: deriveStatus(2950, 2700, 3300), trend: 'stable',
      history: hist(3000, 300), warningPct: pctToThreshold(2950, 2700, 3300),
    },
  ]
}

// ── HVAC_CH-1 Parameters ────────────────────────────────────
function buildHVACParams(): ChillerParam[] {
  return [
    {
      id: 'chw_supply_temp', label: 'CHW Supply Temp', value: 14.2, unit: '°C',
      min: HVAC_THRESHOLDS.chwSupplyTempMin, max: HVAC_THRESHOLDS.chwSupplyTempMax,
      status: deriveStatus(14.2, 12, 16), trend: 'stable',
      history: hist(14, 1), warningPct: pctToThreshold(14.2, 12, 16),
    },
    {
      id: 'evap_approach', label: 'Evaporator Approach', value: 8.5, unit: '°C',
      max: HVAC_THRESHOLDS.evapApproachMax,
      status: deriveStatus(8.5, undefined, 10), trend: 'stable',
      history: hist(8, 2), warningPct: pctToThreshold(8.5, undefined, 10),
    },
    {
      id: 'cond_entering_temp', label: 'Condenser Entering Temp', value: 82.0, unit: '°F',
      min: HVAC_THRESHOLDS.condEnterTempMin, max: HVAC_THRESHOLDS.condEnterTempMax,
      status: deriveStatus(82.0, 78, 90), trend: 'stable',
      history: hist(82, 4), warningPct: pctToThreshold(82.0, 78, 90),
    },
    {
      id: 'cond_sat_refrig', label: 'Condenser Sat Refrig', value: 105, unit: 'PSIG',
      max: HVAC_THRESHOLDS.condSatRefrigMax,
      status: deriveStatus(105, undefined, 114), trend: 'stable',
      history: hist(105, 5), warningPct: pctToThreshold(105, undefined, 114),
    },
    {
      id: 'evap_flow', label: 'Evaporator Flow', value: 1850, unit: 'GPM',
      min: HVAC_THRESHOLDS.evapFlowMin, max: HVAC_THRESHOLDS.evapFlowMax,
      status: deriveStatus(1850, 1600, 2400), trend: 'stable',
      history: hist(1800, 100), warningPct: pctToThreshold(1850, 1600, 2400),
    },
    {
      id: 'cond_flow', label: 'Condenser Flow', value: 2850, unit: 'GPM',
      min: HVAC_THRESHOLDS.condFlowMin, max: HVAC_THRESHOLDS.condFlowMax,
      status: deriveStatus(2850, 2700, 3300), trend: 'stable',
      history: hist(2800, 200), warningPct: pctToThreshold(2850, 2700, 3300),
    },
  ]
}

// ── Systems ─────────────────────────────────────────────────
const PROCESS_CH7: ChillerSystem = {
  id: 'PROCESS_CH-7', name: 'Process Cooling Chiller 7',
  type: 'process', status: 'Warning', cop: 4.2, loadPercent: 74,
  params: buildP7Params(), thresholds: PROCESS_THRESHOLDS,
  lastUpdated: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
}
const HVAC_CH1: ChillerSystem = {
  id: 'HVAC_CH-1', name: 'HVAC Chiller 1',
  type: 'hvac', status: 'Normal', cop: 5.8, loadPercent: 61,
  params: buildHVACParams(), thresholds: HVAC_THRESHOLDS,
  lastUpdated: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
}

// ── Buildings ────────────────────────────────────────────────
export const MOCK_BUILDINGS: Building[] = [
  { id:1, name:'Building 1', hasData:false, status:'Offline', systems:[] },
  { id:2, name:'Building 2', hasData:false, status:'Offline', systems:[] },
  { id:3, name:'Building 3', hasData:false, status:'Offline', systems:[] },
  { id:4, name:'Building 4', hasData:false, status:'Offline', systems:[] },
  { id:5, name:'Building 5', hasData:false, status:'Offline', systems:[] },
  { id:6, name:'Building 6', hasData:true,  status:'Warning', systems:[PROCESS_CH7, HVAC_CH1] },
]

// ── Alert Log ────────────────────────────────────────────────
export const INITIAL_ALERT_LOG: AlertLog[] = [
  {
    id:'log-001', timestamp: new Date(Date.now() - 30*60*1000).toISOString(),
    user:'Engineer A', action:'ignore', paramId:'cond_entering_temp',
    paramLabel:'Condenser entering water temp', systemId:'PROCESS_CH-7', value:91.2, unit:'°F',
  },
]

// ── Action Logger ────────────────────────────────────────────
export function logAction(
  log: AlertLog[],
  action: AlertLog['action'],
  param: { id:string; label:string; value:number; unit:string },
  systemId: string,
  user = 'Engineer A',
): AlertLog[] {
  const entry: AlertLog = {
    id: `log-${Date.now()}`,
    timestamp: new Date().toISOString(),
    user,
    action,
    paramId: param.id,
    paramLabel: param.label,
    systemId,
    value: param.value,
    unit: param.unit,
  }
  return [...log, entry]
}

// ── Helpers ──────────────────────────────────────────────────
export function getTimeLag(iso: string): { label: string; severity: 'green' | 'yellow' | 'red' } {
  const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000)
  if (mins < 5) return { label: '<5m', severity: 'green' }
  if (mins < 30) return { label: `${mins}m`, severity: 'yellow' }
  return { label: `${Math.floor(mins / 60)}h ${mins % 60}m`, severity: 'red' }
}

export function getAbnormalParams(system: ChillerSystem) {
  return system.params.filter(p => p.status !== 'ok')
}

export function countIssues(system: ChillerSystem) {
  const abnormal = getAbnormalParams(system)
  return {
    out: abnormal.filter(p => p.status === 'out').length,
    trend: abnormal.filter(p => p.status === 'trend').length,
  }
}


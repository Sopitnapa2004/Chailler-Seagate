// ============================================================
//  types/index.ts — Chiller Optimization Dashboard
// ============================================================

export type SystemStatus   = 'Normal' | 'Warning' | 'Critical' | 'Offline'
export type ParamStatus    = 'ok' | 'trend' | 'out'          // ok=green, trend=amber, out=red
export type TrendDirection = 'rising' | 'falling' | 'stable'
export type AlertAction    = 'remove' | 'ignore' | 'view_trend' | 'acknowledge' | 'escalate'

// ── Parameter ──────────────────────────────────────────────
export interface ChillerParam {
  id:         string
  label:      string
  value:      number
  unit:       string
  min?:       number            // spec lower bound
  max?:       number            // spec upper bound
  status:     ParamStatus
  trend:      TrendDirection
  history:    number[]          // 24-point hourly history
  warningPct: number            // % from threshold (AI pre-warning)
}

// ── Alert Log Entry ─────────────────────────────────────────
export interface AlertLog {
  id:        string
  timestamp: string             // ISO
  user:      string
  action:    AlertAction
  paramId:   string
  paramLabel:string
  systemId:  string
  value:     number
  unit:      string
}

// ── Threshold Config ────────────────────────────────────────
export interface ThresholdConfig {
  copMin:          number
  loadMax:         number
  chwSupplyTempMin:number
  chwSupplyTempMax:number
  condEnterTempMin:number
  condEnterTempMax:number
  evapApproachMax: number
  condApproachMax: number
  condSatRefrigMax:number
  evapRefrigMin:   number
  evapRefrigMax:   number
  evapFlowMin:     number
  evapFlowMax:     number
  condFlowMin:     number
  condFlowMax:     number
  filterDpMax:     number
}

// ── Chiller System ──────────────────────────────────────────
export interface ChillerSystem {
  id:          string
  name:        string
  type:        'process' | 'hvac'
  status:      SystemStatus
  cop:         number
  loadPercent: number
  params:      ChillerParam[]
  thresholds:  ThresholdConfig
  lastUpdated: string           // ISO
}

// ── Building ────────────────────────────────────────────────
export interface Building {
  id:      number
  name:    string
  hasData: boolean
  status:  SystemStatus
  systems: ChillerSystem[]
}

// ── Dashboard State ─────────────────────────────────────────
export interface DashboardState {
  buildings:  Building[]
  alertLog:   AlertLog[]
  lagMinutes: number
}

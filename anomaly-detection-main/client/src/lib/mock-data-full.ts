export type Status = 'Normal' | 'Warning' | 'Critical';
export type Severity = 'Critical' | 'Warning' | 'Normal';

export interface Building {
  id: string;
  name: string;
  floors: number;
  chillerCount: number;
  ahuCount: number;
  criticalCount: number;
  warningCount: number;
  normalCount: number;
  overallStatus: Status;
  healthScore: number;
}

export const BUILDINGS: Building[] = [
  { id: 'B1', name: 'Building 1', floors: 5, chillerCount: 3, ahuCount: 12, criticalCount: 0, warningCount: 1, normalCount: 14, overallStatus: 'Warning',  healthScore: 82 },
  { id: 'B2', name: 'Building 2', floors: 4, chillerCount: 2, ahuCount: 8,  criticalCount: 1, warningCount: 0, normalCount: 9,  overallStatus: 'Critical', healthScore: 58 },
  { id: 'B3', name: 'Building 3', floors: 6, chillerCount: 4, ahuCount: 16, criticalCount: 0, warningCount: 2, normalCount: 18, overallStatus: 'Warning',  healthScore: 74 },
  { id: 'B4', name: 'Building 4', floors: 3, chillerCount: 2, ahuCount: 6,  criticalCount: 0, warningCount: 0, normalCount: 8,  overallStatus: 'Normal',   healthScore: 96 },
  { id: 'B5', name: 'Building 5', floors: 5, chillerCount: 3, ahuCount: 10, criticalCount: 0, warningCount: 1, normalCount: 12, overallStatus: 'Warning',  healthScore: 88 },
  { id: 'B6', name: 'Building 6', floors: 4, chillerCount: 2, ahuCount: 8,  criticalCount: 2, warningCount: 1, normalCount: 7,  overallStatus: 'Critical', healthScore: 41 },
];

export interface ChillerUnit {
  id: string;
  buildingId: string;
  name: string;
  status: Status;
  healthScore: number;
  cop: number;
  loadPercent: number;
  supplyChwTemp: number;
  returnChwTemp: number;
  condenserInTemp: number;
  condenserOutTemp: number;
  compressorAmps: number;
  powerKw: number;
  runHours: number;
  lastMaintenance: string;
  anomalyScore: number;
  trend: number[];
}

export const CHILLERS: ChillerUnit[] = [
  { id:'B1-CH1', buildingId:'B1', name:'Chiller 1', status:'Normal',   healthScore:91, cop:5.4, loadPercent:68, supplyChwTemp:6.8,  returnChwTemp:12.1, condenserInTemp:30.2, condenserOutTemp:35.1, compressorAmps:142, powerKw:210, runHours:12450, lastMaintenance:'2025-03-10', anomalyScore:0.08, trend:[5.2,5.3,5.4,5.5,5.4,5.4,5.3,5.4,5.5,5.4,5.3,5.4,5.4,5.5,5.4,5.4,5.3,5.4,5.4,5.5,5.4,5.3,5.4,5.4] },
  { id:'B1-CH2', buildingId:'B1', name:'Chiller 2', status:'Warning',  healthScore:67, cop:4.1, loadPercent:85, supplyChwTemp:7.9,  returnChwTemp:13.2, condenserInTemp:31.5, condenserOutTemp:37.8, compressorAmps:198, powerKw:310, runHours:18920, lastMaintenance:'2024-11-22', anomalyScore:0.54, trend:[5.0,4.9,4.8,4.7,4.6,4.5,4.4,4.3,4.2,4.2,4.1,4.1,4.0,4.1,4.2,4.1,4.0,4.1,4.1,4.2,4.1,4.0,4.1,4.1] },
  { id:'B1-CH3', buildingId:'B1', name:'Chiller 3', status:'Normal',   healthScore:88, cop:5.2, loadPercent:55, supplyChwTemp:7.0,  returnChwTemp:12.3, condenserInTemp:30.5, condenserOutTemp:35.4, compressorAmps:130, powerKw:190, runHours:9830,  lastMaintenance:'2025-01-15', anomalyScore:0.12, trend:[5.1,5.2,5.2,5.3,5.2,5.2,5.1,5.2,5.2,5.3,5.2,5.2,5.1,5.2,5.3,5.2,5.2,5.1,5.2,5.2,5.3,5.2,5.2,5.2] },
  { id:'B2-CH1', buildingId:'B2', name:'Chiller 1', status:'Critical', healthScore:41, cop:3.2, loadPercent:94, supplyChwTemp:9.5,  returnChwTemp:14.8, condenserInTemp:33.2, condenserOutTemp:40.1, compressorAmps:235, powerKw:420, runHours:24100, lastMaintenance:'2024-08-05', anomalyScore:0.88, trend:[4.5,4.3,4.0,3.8,3.6,3.4,3.3,3.2,3.2,3.1,3.2,3.2,3.3,3.2,3.2,3.1,3.2,3.2,3.1,3.2,3.2,3.1,3.2,3.2] },
  { id:'B2-CH2', buildingId:'B2', name:'Chiller 2', status:'Normal',   healthScore:80, cop:4.9, loadPercent:72, supplyChwTemp:7.1,  returnChwTemp:12.4, condenserInTemp:30.8, condenserOutTemp:35.9, compressorAmps:155, powerKw:235, runHours:11200, lastMaintenance:'2025-02-20', anomalyScore:0.18, trend:[4.8,4.9,5.0,4.9,4.9,4.8,4.9,4.9,5.0,4.9,4.9,4.8,4.9,5.0,4.9,4.9,4.8,4.9,4.9,5.0,4.9,4.9,4.8,4.9] },
  { id:'B3-CH1', buildingId:'B3', name:'Chiller 1', status:'Normal',   healthScore:85, cop:5.1, loadPercent:62, supplyChwTemp:7.2,  returnChwTemp:12.5, condenserInTemp:30.6, condenserOutTemp:35.5, compressorAmps:138, powerKw:205, runHours:13500, lastMaintenance:'2025-01-08', anomalyScore:0.14, trend:[5.0,5.1,5.1,5.2,5.1,5.1,5.0,5.1,5.1,5.2,5.1,5.1,5.0,5.1,5.2,5.1,5.1,5.0,5.1,5.1,5.2,5.1,5.1,5.1] },
  { id:'B3-CH2', buildingId:'B3', name:'Chiller 2', status:'Warning',  healthScore:72, cop:4.3, loadPercent:80, supplyChwTemp:8.1,  returnChwTemp:13.4, condenserInTemp:31.8, condenserOutTemp:37.2, compressorAmps:185, powerKw:295, runHours:16800, lastMaintenance:'2024-12-01', anomalyScore:0.46, trend:[4.8,4.7,4.6,4.5,4.4,4.4,4.3,4.3,4.4,4.3,4.3,4.4,4.3,4.3,4.4,4.3,4.3,4.4,4.3,4.3,4.4,4.3,4.3,4.3] },
  { id:'B3-CH3', buildingId:'B3', name:'Chiller 3', status:'Normal',   healthScore:93, cop:5.5, loadPercent:50, supplyChwTemp:6.9,  returnChwTemp:12.0, condenserInTemp:29.8, condenserOutTemp:34.8, compressorAmps:122, powerKw:178, runHours:7200,  lastMaintenance:'2025-04-01', anomalyScore:0.06, trend:[5.4,5.5,5.5,5.6,5.5,5.5,5.4,5.5,5.5,5.6,5.5,5.5,5.4,5.5,5.6,5.5,5.5,5.4,5.5,5.5,5.6,5.5,5.5,5.5] },
  { id:'B3-CH4', buildingId:'B3', name:'Chiller 4', status:'Warning',  healthScore:69, cop:4.2, loadPercent:78, supplyChwTemp:8.3,  returnChwTemp:13.6, condenserInTemp:32.0, condenserOutTemp:37.5, compressorAmps:182, powerKw:288, runHours:15900, lastMaintenance:'2024-10-15', anomalyScore:0.51, trend:[4.7,4.6,4.5,4.4,4.3,4.3,4.2,4.2,4.3,4.2,4.2,4.3,4.2,4.2,4.3,4.2,4.2,4.3,4.2,4.2,4.3,4.2,4.2,4.2] },
  { id:'B4-CH1', buildingId:'B4', name:'Chiller 1', status:'Normal',   healthScore:97, cop:5.6, loadPercent:48, supplyChwTemp:6.7,  returnChwTemp:11.9, condenserInTemp:29.5, condenserOutTemp:34.5, compressorAmps:118, powerKw:172, runHours:5400,  lastMaintenance:'2025-04-10', anomalyScore:0.04, trend:[5.5,5.6,5.6,5.7,5.6,5.6,5.5,5.6,5.6,5.7,5.6,5.6,5.5,5.6,5.7,5.6,5.6,5.5,5.6,5.6,5.7,5.6,5.6,5.6] },
  { id:'B4-CH2', buildingId:'B4', name:'Chiller 2', status:'Normal',   healthScore:95, cop:5.4, loadPercent:52, supplyChwTemp:6.9,  returnChwTemp:12.1, condenserInTemp:29.9, condenserOutTemp:34.9, compressorAmps:128, powerKw:188, runHours:6100,  lastMaintenance:'2025-03-25', anomalyScore:0.07, trend:[5.3,5.4,5.4,5.5,5.4,5.4,5.3,5.4,5.4,5.5,5.4,5.4,5.3,5.4,5.5,5.4,5.4,5.3,5.4,5.4,5.5,5.4,5.4,5.4] },
  { id:'B5-CH1', buildingId:'B5', name:'Chiller 1', status:'Normal',   healthScore:90, cop:5.3, loadPercent:65, supplyChwTemp:7.0,  returnChwTemp:12.2, condenserInTemp:30.3, condenserOutTemp:35.2, compressorAmps:140, powerKw:208, runHours:10800, lastMaintenance:'2025-02-05', anomalyScore:0.10, trend:[5.2,5.3,5.3,5.4,5.3,5.3,5.2,5.3,5.3,5.4,5.3,5.3,5.2,5.3,5.4,5.3,5.3,5.2,5.3,5.3,5.4,5.3,5.3,5.3] },
  { id:'B5-CH2', buildingId:'B5', name:'Chiller 2', status:'Warning',  healthScore:76, cop:4.4, loadPercent:76, supplyChwTemp:7.8,  returnChwTemp:13.0, condenserInTemp:31.2, condenserOutTemp:36.8, compressorAmps:178, powerKw:280, runHours:14200, lastMaintenance:'2024-12-20', anomalyScore:0.42, trend:[4.9,4.8,4.7,4.6,4.5,4.5,4.4,4.4,4.5,4.4,4.4,4.5,4.4,4.4,4.5,4.4,4.4,4.5,4.4,4.4,4.5,4.4,4.4,4.4] },
  { id:'B5-CH3', buildingId:'B5', name:'Chiller 3', status:'Normal',   healthScore:87, cop:5.0, loadPercent:58, supplyChwTemp:7.1,  returnChwTemp:12.3, condenserInTemp:30.4, condenserOutTemp:35.3, compressorAmps:135, powerKw:200, runHours:9200,  lastMaintenance:'2025-01-28', anomalyScore:0.15, trend:[4.9,5.0,5.0,5.1,5.0,5.0,4.9,5.0,5.0,5.1,5.0,5.0,4.9,5.0,5.1,5.0,5.0,4.9,5.0,5.0,5.1,5.0,5.0,5.0] },
  { id:'B6-CH1', buildingId:'B6', name:'Chiller 1', status:'Critical', healthScore:38, cop:2.9, loadPercent:98, supplyChwTemp:10.2, returnChwTemp:15.5, condenserInTemp:34.0, condenserOutTemp:41.5, compressorAmps:248, powerKw:450, runHours:26500, lastMaintenance:'2024-06-12', anomalyScore:0.92, trend:[4.2,4.0,3.8,3.5,3.3,3.1,3.0,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9,2.9] },
  { id:'B6-CH2', buildingId:'B6', name:'Chiller 2', status:'Critical', healthScore:44, cop:3.5, loadPercent:91, supplyChwTemp:9.1,  returnChwTemp:14.4, condenserInTemp:33.5, condenserOutTemp:40.8, compressorAmps:228, powerKw:395, runHours:22800, lastMaintenance:'2024-07-30', anomalyScore:0.81, trend:[4.8,4.6,4.4,4.2,4.0,3.8,3.7,3.6,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5,3.5] },
];

export interface AHUUnit {
  id: string;
  buildingId: string;
  floor?: number;
  name: string;
  status: Status;
  healthScore: number;
  parameters: any[];
}

export interface ThresholdConfig {
  chillerCopMin: number;
  chillerLoadMax: number;
  chillerSupplyTempMax: number;
  chillerCondenserTempMax: number;
  ahuSupplyTempMax: number;
  ahuFilterDpMax: number;
  ahuReturnTempMax: number;
}

export const DEFAULT_THRESHOLDS: ThresholdConfig = {
  chillerCopMin: 3.5,
  chillerLoadMax: 90,
  chillerSupplyTempMax: 8.5,
  chillerCondenserTempMax: 38.0,
  ahuSupplyTempMax: 15.0,
  ahuFilterDpMax: 150,
  ahuReturnTempMax: 28.0,
};

export interface AlertRecord {
  id: string;
  buildingId: string;
  equipmentId: string;
  equipmentName: string;
  severity: Severity;
  message: string;
  parameter: string;
  timestamp: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  acknowledged: boolean;
  acknowledgedBy?: string;
  assignedTo?: string;
  confidence: number;
}

export interface ThresholdLogEntry {
  changedAt: string;
  changedBy: string;
  values: ThresholdConfig;
}

export function loadThresholds(): ThresholdConfig {
  if (typeof window === 'undefined') return DEFAULT_THRESHOLDS;
  const stored = localStorage.getItem('thresholds');
  return stored ? JSON.parse(stored) : DEFAULT_THRESHOLDS;
}

export function saveThresholds(config: ThresholdConfig): void {
  if (typeof window === 'undefined') return;
  const log = loadThresholdLog();
  log.push({
    changedAt: new Date().toISOString(),
    changedBy: 'Engineer',
    values: config,
  });
  localStorage.setItem('thresholds', JSON.stringify(config));
  localStorage.setItem('threshold-log', JSON.stringify(log));
}

export function loadThresholdLog(): ThresholdLogEntry[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem('threshold-log');
  return stored ? JSON.parse(stored) : [];
}

export function loadAlerts(): AlertRecord[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem('alerts');
  return stored ? JSON.parse(stored) : getDefaultAlerts();
}

export function getDefaultAlerts(): AlertRecord[] {
  return [
    { id: '1', buildingId: 'B1', equipmentId: 'B1-CH2', equipmentName: 'Chiller 2 - Building 1', severity: 'Warning', message: 'COP ต่ำกว่าค่าปกติ', parameter: 'COP', timestamp: new Date(Date.now() - 3600000).toISOString(), status: 'Open', acknowledged: false, confidence: 0.87 },
    { id: '2', buildingId: 'B2', equipmentId: 'B2-CH1', equipmentName: 'Chiller 1 - Building 2', severity: 'Critical', message: 'Load สูงเกิน 90%', parameter: 'Load%', timestamp: new Date(Date.now() - 1800000).toISOString(), status: 'Open', acknowledged: false, confidence: 0.95 },
  ];
}

export function acknowledgeAlert(id: string, engineerName: string): AlertRecord[] {
  const alerts = loadAlerts();
  const alert = alerts.find(a => a.id === id);
  if (alert) {
    alert.acknowledged = true;
    alert.acknowledgedBy = engineerName;
  }
  if (typeof window !== 'undefined') {
    localStorage.setItem('alerts', JSON.stringify(alerts));
  }
  return alerts;
}

export function updateAlertStatus(id: string, status: AlertRecord['status'], assignedTo?: string): AlertRecord[] {
  const alerts = loadAlerts();
  const alert = alerts.find(a => a.id === id);
  if (alert) {
    alert.status = status;
    if (assignedTo) alert.assignedTo = assignedTo;
  }
  if (typeof window !== 'undefined') {
    localStorage.setItem('alerts', JSON.stringify(alerts));
  }
  return alerts;
}

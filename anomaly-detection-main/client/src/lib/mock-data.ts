// Types and Mock Data for Anomaly Detection System

export interface Alert {
  id: string;
  message: string;
  severity: 'Normal' | 'Warning' | 'Critical';
  confidence: number;
  timestamp: Date;
  system: 'AHU' | 'Chiller';
  parameter?: string;
  buildingId: string;
  equipmentId?: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  acknowledged: boolean;
}

export interface Channel {
  id: string;
  name: string;
  value: number;
  unit: string;
  status: 'Normal' | 'Warning' | 'Critical';
  lastUpdated: Date;
}

export interface Parameter {
  id: string;
  name: string;
  value: number;
  unit: string;
  status: 'Normal' | 'Warning' | 'Critical';
  threshold: {
    min: number;
    max: number;
  };
  lastUpdated: Date;
}

export interface SystemStatus {
  totalSystems: number;
  normal: number;
  warning: number;
  critical: number;
}

export interface AIStatus {
  modelVersion: string;
  lastInference: Date;
  totalInferences: number;
  accuracy: number;
}

export interface TrendData {
  timestamp: Date;
  value: number;
}

export const chartHourLabels = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`);

// Mock AHU Trend Data (24 hours)
export const mockAHUTrendData: Record<string, TrendData[]> = {
  'ahu_sat': Array.from({ length: 24 }, (_, i) => ({
    timestamp: new Date(Date.now() - (23 - i) * 60 * 60 * 1000),
    value: 24 + Math.random() * 4 + Math.sin(i / 3) * 2
  })),
  'ahu_rat': Array.from({ length: 24 }, (_, i) => ({
    timestamp: new Date(Date.now() - (23 - i) * 60 * 60 * 1000),
    value: 23 + Math.random() * 3 + Math.sin(i / 4) * 1.5
  })),
  'ahu_sah': Array.from({ length: 24 }, (_, i) => ({
    timestamp: new Date(Date.now() - (23 - i) * 60 * 60 * 1000),
    value: 50 + Math.random() * 15 + Math.sin(i / 6) * 5
  })),
  'ahu_saf': Array.from({ length: 24 }, (_, i) => ({
    timestamp: new Date(Date.now() - (23 - i) * 60 * 60 * 1000),
    value: 1150 + Math.random() * 200 + Math.sin(i / 5) * 50
  })),
  'ahu_raf': Array.from({ length: 24 }, (_, i) => ({
    timestamp: new Date(Date.now() - (23 - i) * 60 * 60 * 1000),
    value: 1175 + Math.random() * 120 + Math.sin(i / 4) * 30
  })),
  'ahu_fpd': Array.from({ length: 24 }, (_, i) => ({
    timestamp: new Date(Date.now() - (23 - i) * 60 * 60 * 1000),
    value: 0.40 + Math.random() * 0.08 + Math.sin(i / 5) * 0.03
  })),
};

export const mockAHUTrendSeries = [
  {
    channelId: 'ahu_sat',
    label: 'Supply Air Temp',
    unit: '°C',
    color: '#D85A30',
    warningMin: 22, warningMax: 26,
    data: [24.0,24.2,24.5,25.1,25.8,26.5,26.8,26.5,26.0,25.5,25.0,24.8,25.2,25.6,26.1,26.5,26.3,26.0,25.5,25.2,24.8,24.5,24.2,24.0],
  },
  {
    channelId: 'ahu_rat',
    label: 'Return Air Temp',
    unit: '°C',
    color: '#378ADD',
    warningMin: 22, warningMax: 25,
    data: [23.0,23.2,23.5,23.8,24.2,24.5,24.3,24.0,23.8,23.5,23.2,23.0,23.4,23.7,24.0,24.2,24.0,23.8,23.5,23.2,23.0,22.8,23.0,23.2],
  },
  {
    channelId: 'ahu_sah',
    label: 'Supply Air Humidity',
    unit: '%',
    color: '#639922',
    warningMin: 45, warningMax: 60,
    data: [52,53,54,55.3,56,57,56.5,56,55,54,53,52.5,54,55.5,56,55,53.5,52,53.5,55,56,54.5,53,52.5],
  },
  {
    channelId: 'ahu_saf',
    label: 'Supply Air Flow',
    unit: 'CFM',
    color: '#7F77DD',
    warningMin: 1100, warningMax: 1300,
    data: [1200,1210,1230,1250,1260,1255,1240,1230,1220,1215,1210,1205,1220,1240,1250,1248,1240,1225,1215,1210,1218,1230,1235,1220],
  },
  {
    channelId: 'ahu_raf',
    label: 'Return Air Flow',
    unit: 'CFM',
    color: '#D4537E',
    warningMin: 1050, warningMax: 1250,
    data: [1150,1160,1175,1180,1185,1182,1178,1170,1165,1160,1155,1150,1162,1172,1180,1178,1170,1162,1155,1150,1158,1165,1168,1160],
  },
  {
    channelId: 'ahu_fpd',
    label: 'Filter Pressure Drop',
    unit: 'inWC',
    color: '#BA7517',
    warningMin: 0.3, warningMax: 0.5,
    data: [0.40,0.41,0.42,0.43,0.45,0.44,0.43,0.42,0.41,0.40,0.41,0.42,0.43,0.44,0.45,0.44,0.43,0.42,0.41,0.40,0.41,0.42,0.43,0.44],
  },
];

export const mockAHUUnits = [
  { id: 'AHU-01', location: 'Floor 1 East',  status: 'Critical' as const },
  { id: 'AHU-02', location: 'Floor 1 West',  status: 'Normal'   as const },
  { id: 'AHU-03', location: 'Floor 2 East',  status: 'Warning'  as const },
  { id: 'AHU-04', location: 'Floor 2 West',  status: 'Normal'   as const },
  { id: 'AHU-05', location: 'Floor 3 North', status: 'Normal'   as const },
];

// Mock Alerts
export const mockAlerts: Alert[] = [
  {
    id: '1',
    message: 'AHU Supply Air Temperature exceeds critical threshold',
    severity: 'Critical',
    confidence: 0.95,
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    system: 'AHU',
    parameter: 'Supply Air Temperature',
    buildingId: 'B1',
    status: 'Open',
    acknowledged: false,
  },
  {
    id: '2',
    message: 'Chiller Oil Pressure warning',
    severity: 'Warning',
    confidence: 0.78,
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
    system: 'Chiller',
    parameter: 'Oil Pressure',
    buildingId: 'B1',
    status: 'Open',
    acknowledged: false,
  },
  {
    id: '3',
    message: 'AHU Filter Pressure Drop normal',
    severity: 'Normal',
    confidence: 0.92,
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    system: 'AHU',
    parameter: 'Filter Pressure Drop',
    buildingId: 'B2',
    status: 'Resolved',
    acknowledged: true,
  },
  {
    id: '4',
    message: 'Chiller Condenser Water Flow critical anomaly detected',
    severity: 'Critical',
    confidence: 0.88,
    timestamp: new Date(Date.now() - 1000 * 60 * 45),
    system: 'Chiller',
    parameter: 'Condenser Water Flow',
    buildingId: 'B2',
    status: 'Open',
    acknowledged: false,
  },
  {
    id: '5',
    message: 'AHU Return Air Temperature warning',
    severity: 'Warning',
    confidence: 0.82,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    system: 'AHU',
    parameter: 'Return Air Temperature',
    buildingId: 'B3',
    status: 'Open',
    acknowledged: false,
  },
  {
    id: '6',
    message: 'Chiller Compressor vibration normal',
    severity: 'Normal',
    confidence: 0.91,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
    system: 'Chiller',
    parameter: 'Compressor Vibration',
    buildingId: 'B3',
    status: 'In Progress',
    acknowledged: true,
  },
  {
    id: '7',
    message: 'AHU Supply Air Flow critical drop detected',
    severity: 'Critical',
    confidence: 0.93,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6),
    system: 'AHU',
    parameter: 'Supply Air Flow',
    buildingId: 'B4',
    status: 'Open',
    acknowledged: false,
  },
  {
    id: '8',
    message: 'Chiller Oil Temperature warning',
    severity: 'Warning',
    confidence: 0.75,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12),
    system: 'Chiller',
    parameter: 'Oil Temperature',
    buildingId: 'B4',
    status: 'Open',
    acknowledged: false,
  },
  {
    id: '9',
    message: 'AHU Outside Air Temperature normal',
    severity: 'Normal',
    confidence: 0.89,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 18),
    system: 'AHU',
    parameter: 'Outside Air Temperature',
    buildingId: 'B5',
    status: 'Resolved',
    acknowledged: true,
  },
  {
    id: '10',
    message: 'Chiller Condenser Pressure critical anomaly',
    severity: 'Critical',
    confidence: 0.87,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    system: 'Chiller',
    parameter: 'Condenser Pressure',
    buildingId: 'B5',
    status: 'Open',
    acknowledged: false,
  },
  {
    id: '11',
    message: 'AHU Humidity control warning',
    severity: 'Warning',
    confidence: 0.80,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
    system: 'AHU',
    parameter: 'Supply Air Humidity',
    buildingId: 'B6',
    status: 'Open',
    acknowledged: false,
  },
  {
    id: '12',
    message: 'Chiller Water flow normal',
    severity: 'Normal',
    confidence: 0.94,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
    system: 'Chiller',
    parameter: 'Chilled Water Flow',
    buildingId: 'B6',
    status: 'Resolved',
    acknowledged: true,
  },
  {
    id: '13',
    message: 'AHU Filter replacement needed',
    severity: 'Critical',
    confidence: 0.96,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
    system: 'AHU',
    parameter: 'Filter Pressure Drop',
    buildingId: 'B1',
    status: 'Open',
    acknowledged: false,
  },
  {
    id: '14',
    message: 'Chiller maintenance required',
    severity: 'Warning',
    confidence: 0.77,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7),
    system: 'Chiller',
    parameter: 'Compressor Current',
    buildingId: 'B1',
    status: 'Open',
    acknowledged: false,
  },
  {
    id: '15',
    message: 'AHU system calibration normal',
    severity: 'Normal',
    confidence: 0.88,
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10),
    system: 'AHU',
    parameter: 'Supply Air Temperature',
    buildingId: 'B2',
    status: 'Resolved',
    acknowledged: true,
  }
];

// Mock AHU Channels
export const mockAHUChannels: Channel[] = [
  {
    id: 'ahu_sat',
    name: 'Supply Air Temperature',
    value: 26.5,
    unit: '°C',
    status: 'Critical',
    lastUpdated: new Date('2026-05-11T22:00:00Z')
  },
  {
    id: 'ahu_rat',
    name: 'Return Air Temperature',
    value: 24.2,
    unit: '°C',
    status: 'Normal',
    lastUpdated: new Date('2026-05-11T22:01:00Z')
  },
  {
    id: 'ahu_oat',
    name: 'Outside Air Temperature',
    value: 32.1,
    unit: '°C',
    status: 'Normal',
    lastUpdated: new Date('2026-05-11T22:02:00Z')
  },
  {
    id: 'ahu_sah',
    name: 'Supply Air Humidity',
    value: 55.3,
    unit: '%',
    status: 'Warning',
    lastUpdated: new Date('2026-05-11T22:03:00Z')
  },
  {
    id: 'ahu_rah',
    name: 'Return Air Humidity',
    value: 62.8,
    unit: '%',
    status: 'Normal',
    lastUpdated: new Date('2026-05-11T22:04:00Z')
  },
  {
    id: 'ahu_saf',
    name: 'Supply Air Flow',
    value: 1250,
    unit: 'CFM',
    status: 'Normal',
    lastUpdated: new Date('2026-05-11T22:05:00Z')
  },
  {
    id: 'ahu_raf',
    name: 'Return Air Flow',
    value: 1180,
    unit: 'CFM',
    status: 'Normal',
    lastUpdated: new Date('2026-05-11T22:06:00Z')
  },
  {
    id: 'ahu_fpd',
    name: 'Filter Pressure Drop',
    value: 0.45,
    unit: 'inWC',
    status: 'Normal',
    lastUpdated: new Date('2026-05-11T22:07:00Z')
  }
];

// Mock Chiller Parameters (21 parameters based on Seagate Work Instruction 7.3)
export const mockChillerParameters: Parameter[] = [
  {
    id: 'ch_cwst',
    name: 'Chilled Water Supply Temperature',
    value: 7.2,
    unit: '°C',
    status: 'Normal',
    threshold: { min: 5, max: 10 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_cwrt',
    name: 'Chilled Water Return Temperature',
    value: 12.8,
    unit: '°C',
    status: 'Normal',
    threshold: { min: 10, max: 15 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_cwf',
    name: 'Chilled Water Flow',
    value: 450,
    unit: 'GPM',
    status: 'Normal',
    threshold: { min: 400, max: 500 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_cdwt',
    name: 'Condenser Water Supply Temperature',
    value: 29.5,
    unit: '°C',
    status: 'Normal',
    threshold: { min: 25, max: 35 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_cdwr',
    name: 'Condenser Water Return Temperature',
    value: 35.2,
    unit: '°C',
    status: 'Normal',
    threshold: { min: 30, max: 40 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_cdwf',
    name: 'Condenser Water Flow',
    value: 380,
    unit: 'GPM',
    status: 'Critical',
    threshold: { min: 350, max: 450 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_oilp',
    name: 'Oil Pressure',
    value: 45,
    unit: 'psi',
    status: 'Warning',
    threshold: { min: 40, max: 60 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_oilt',
    name: 'Oil Temperature',
    value: 48.5,
    unit: '°C',
    status: 'Normal',
    threshold: { min: 40, max: 55 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_suctp',
    name: 'Suction Pressure',
    value: 65.2,
    unit: 'psi',
    status: 'Normal',
    threshold: { min: 50, max: 80 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_dispp',
    name: 'Discharge Pressure',
    value: 185.7,
    unit: 'psi',
    status: 'Normal',
    threshold: { min: 150, max: 200 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_suctt',
    name: 'Suction Temperature',
    value: 8.3,
    unit: '°C',
    status: 'Normal',
    threshold: { min: 5, max: 12 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_dispt',
    name: 'Discharge Temperature',
    value: 52.1,
    unit: '°C',
    status: 'Normal',
    threshold: { min: 45, max: 60 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_evapt',
    name: 'Evaporator Temperature',
    value: 6.8,
    unit: '°C',
    status: 'Normal',
    threshold: { min: 4, max: 10 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_contt',
    name: 'Condenser Temperature',
    value: 38.4,
    unit: '°C',
    status: 'Normal',
    threshold: { min: 30, max: 45 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_motora',
    name: 'Motor Current A',
    value: 85.3,
    unit: 'A',
    status: 'Normal',
    threshold: { min: 70, max: 100 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_motorb',
    name: 'Motor Current B',
    value: 82.7,
    unit: 'A',
    status: 'Normal',
    threshold: { min: 70, max: 100 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_motorc',
    name: 'Motor Current C',
    value: 87.1,
    unit: 'A',
    status: 'Normal',
    threshold: { min: 70, max: 100 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_vib',
    name: 'Vibration Level',
    value: 2.3,
    unit: 'mm/s',
    status: 'Normal',
    threshold: { min: 0, max: 5 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_runh',
    name: 'Running Hours',
    value: 12450,
    unit: 'hours',
    status: 'Normal',
    threshold: { min: 0, max: 20000 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_startc',
    name: 'Start Count',
    value: 245,
    unit: 'count',
    status: 'Normal',
    threshold: { min: 0, max: 500 },
    lastUpdated: new Date()
  },
  {
    id: 'ch_eff',
    name: 'Efficiency Ratio',
    value: 0.85,
    unit: 'kW/ton',
    status: 'Normal',
    threshold: { min: 0.7, max: 1.0 },
    lastUpdated: new Date()
  }
];

// System Status
export const mockSystemStatus: SystemStatus = {
  totalSystems: 12,
  normal: 8,
  warning: 2,
  critical: 2
};

// AI Engine Status
export const mockAIStatus: AIStatus = {
  modelVersion: 'v2.1.0',
  lastInference: new Date(),
  totalInferences: 15420,
  accuracy: 0.98
};
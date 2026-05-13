export type ChillerStatus = 'Normal' | 'Warning' | 'Critical';

export interface ChillerUnit {
  id: string;
  group: 'B6 HVAC' | 'B6 Process';
  capacity: number; // tons
  status: ChillerStatus;
  load: number; // percent 0-100
  kwInput: number; // kW
}

export interface ChillerParameter {
  name: string;
  unit: string;
  value: number;
  min: number;
  max: number;
}

export interface ChillerAlert {
  id: number;
  severity: 'Critical' | 'Warning' | 'Normal';
  message: string;
  unitId: string;
  group: string;
  time: string;
  acknowledged: boolean;
}

export const mockChillerUnits: ChillerUnit[] = [
  { id: 'CH 1',   group: 'B6 HVAC',    capacity: 1000, status: 'Normal',   load: 88,  kwInput: 680 },
  { id: 'CH 3',   group: 'B6 HVAC',    capacity: 1000, status: 'Warning',  load: 72,  kwInput: 720 },
  { id: 'CH 4',   group: 'B6 HVAC',    capacity: 500,  status: 'Normal',   load: 91,  kwInput: 340 },
  { id: 'CH 5',   group: 'B6 HVAC',    capacity: 500,  status: 'Normal',   load: 65,  kwInput: 330 },
  { id: 'CH 6',   group: 'B6 HVAC',    capacity: 995,  status: 'Normal',   load: 80,  kwInput: 675 },
  { id: 'CH 1P',  group: 'B6 Process', capacity: 1000, status: 'Normal',   load: 95,  kwInput: 690 },
  { id: 'CH 2P',  group: 'B6 Process', capacity: 1000, status: 'Critical', load: 100, kwInput: 780 },
  { id: 'CH 3P',  group: 'B6 Process', capacity: 1000, status: 'Normal',   load: 82,  kwInput: 670 },
  { id: 'CH 4P',  group: 'B6 Process', capacity: 1000, status: 'Normal',   load: 78,  kwInput: 660 },
  { id: 'CH 5P',  group: 'B6 Process', capacity: 1000, status: 'Warning',  load: 45,  kwInput: 700 },
  { id: 'CH 6P',  group: 'B6 Process', capacity: 1000, status: 'Normal',   load: 88,  kwInput: 680 },
  { id: 'CH 7P',  group: 'B6 Process', capacity: 1000, status: 'Normal',   load: 90,  kwInput: 685 },
  { id: 'CH 8P',  group: 'B6 Process', capacity: 1000, status: 'Normal',   load: 76,  kwInput: 655 },
  { id: 'CH 9P',  group: 'B6 Process', capacity: 500,  status: 'Critical', load: 100, kwInput: 395 },
  { id: 'CH 10P', group: 'B6 Process', capacity: 500,  status: 'Normal',   load: 60,  kwInput: 325 },
  { id: 'CH 11P', group: 'B6 Process', capacity: 1000, status: 'Normal',   load: 83,  kwInput: 672 },
];

export const mockChillerAlerts: ChillerAlert[] = [
  { id: 1, severity: 'Critical', message: 'Condenser refrig pressure high',       unitId: 'CH 2P', group: 'B6 Process', time: '09:14', acknowledged: false },
  { id: 2, severity: 'Critical', message: 'Evap approach temp > 10 F trigger',    unitId: 'CH 9P', group: 'B6 Process', time: '08:47', acknowledged: false },
  { id: 3, severity: 'Warning',  message: 'Condenser leaving water temp elevated', unitId: 'CH 3',  group: 'B6 HVAC',    time: '10:02', acknowledged: false },
  { id: 4, severity: 'Warning',  message: 'Evaporator water flow switch status',  unitId: 'CH 5P', group: 'B6 Process', time: '11:20', acknowledged: false },
  { id: 5, severity: 'Normal',   message: 'Chiller capacity within range',        unitId: 'CH 1',  group: 'B6 HVAC',    time: '07:30', acknowledged: true  },
];

export const defaultThresholds: ChillerParameter[] = [
  { name: 'Evap leaving water temp',     unit: '°F',       value: 44.2, min: 40,   max: 46  },
  { name: 'Evap entering water temp',    unit: '°F',       value: 54.0, min: 50,   max: 60  },
  { name: 'Condenser leaving water temp',unit: '°F',       value: 84.5, min: 78,   max: 90  },
  { name: 'Condenser entering water temp',unit:'°F',       value: 83.0, min: 78,   max: 92  },
  { name: 'Evap refrig pressure',        unit: 'psig',     value: -7.8, min: -9.5, max: -6  },
  { name: 'Condenser refrig pressure',   unit: 'PSIG',     value: 98.0, min: 0,    max: 114 },
  { name: 'Evap approach temp',          unit: '°F',       value: 6.5,  min: 0,    max: 10  },
  { name: 'Chiller capacity',            unit: 'tons',     value: 906,  min: 0,    max: 1000},
];

export const overlayParamSeries = [
  {
    key: 'evap_lwt',
    label: 'Evap leaving water temp',
    unit: '°F',
    color: '#378ADD',
    dash: [] as number[],
    data: [44,44.2,44.5,43.8,44,44.3,45,45.2,44.8,44,43.5,43.8,44.2,44.6,45.1,45.5,45.2,44.9,44.3,44,43.8,44.1,44.4,44.2],
  },
  {
    key: 'cond_ewt',
    label: 'Condenser entering water temp',
    unit: '°F',
    color: '#D85A30',
    dash: [6, 3],
    data: [82,82.5,83,83.5,84,84.5,85,85.2,85.5,85,84.5,84,83.5,83,83.5,84,84.5,85,85.5,85.8,85.5,85,84.5,84],
  },
  {
    key: 'evap_rp',
    label: 'Evap refrig pressure',
    unit: 'psig',
    color: '#639922',
    dash: [3, 3],
    data: [-7.5,-7.8,-8,-8.2,-8,-7.8,-7.5,-7.2,-7,-7.2,-7.5,-7.8,-8,-8.2,-8.5,-8.2,-8,-7.8,-7.5,-7.2,-7,-7.2,-7.5,-7.8],
  },
  {
    key: 'capacity',
    label: 'Chiller capacity',
    unit: 'tons',
    color: '#7F77DD',
    dash: [8, 4],
    data: [880,890,900,920,940,960,980,1000,990,970,950,930,910,890,870,880,900,920,940,960,980,970,950,930],
  },
];

export const chartHourLabels = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`);

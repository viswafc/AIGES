export interface Aircraft {
  id: string;
  tailNumber: string;
  type: string;
  base: string;
  healthScore: number;
  status: 'Healthy' | 'Watch' | 'Critical';
  lastSync: string;
  activeAlerts: number;
}

export interface Alert {
  id: string;
  tailNumber: string;
  component: string;
  description: string;
  severity: 'Info' | 'Warning' | 'Critical';
  confidence: number;
  timeDetected: string;
  status: 'New' | 'Acknowledged' | 'Work Order Created' | 'Resolved';
  recommendation: string;
}

export interface TelemetryPoint {
  time: string;
  vibration: number;
  temperature: number;
  pressure: number;
}

const AIRCRAFT_TYPES = ['Boeing 737 MAX 8', 'Airbus A320neo', 'Boeing 787-9', 'Airbus A350-900'];
const BASES = ['JFK', 'LHR', 'DXB', 'SIN', 'SYD', 'FRA', 'NRT'];
const COMPONENTS = ['Engine 1', 'Engine 2', 'APU', 'Landing Gear LH', 'Avionics', 'Hydraulics Main'];

// Helper to generate organic noise around a trend
const generateTelemetry = (baseVib: number, baseTemp: number, basePres: number, trend: number): TelemetryPoint[] => {
  const data: TelemetryPoint[] = [];
  const now = new Date();
  for (let i = 24; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 3600000); // Past 24 hours
    // Apply a slight upward trend plus random noise
    const noise = () => (Math.random() - 0.5) * 2;
    data.push({
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      vibration: Number((baseVib + (24 - i) * trend * 0.1 + noise() * 0.5).toFixed(2)),
      temperature: Math.round(baseTemp + (24 - i) * trend * 2 + noise() * 5),
      pressure: Number((basePres - (24 - i) * trend * 0.5 + noise() * 2).toFixed(1)),
    });
  }
  return data;
};

export const generateMockData = () => {
  const aircraftList: Aircraft[] = [];
  const alertsList: Alert[] = [];
  const telemetryData: Record<string, TelemetryPoint[]> = {};

  for (let i = 1; i <= 24; i++) {
    const id = `AC-${100 + i}`;
    const type = AIRCRAFT_TYPES[Math.floor(Math.random() * AIRCRAFT_TYPES.length)];
    const base = BASES[Math.floor(Math.random() * BASES.length)];
    
    // Distribute health scores: 60% Healthy, 30% Watch, 10% Critical
    const rand = Math.random();
    let status: 'Healthy' | 'Watch' | 'Critical' = 'Healthy';
    let healthScore = 90 + Math.floor(Math.random() * 10);
    
    if (rand > 0.9) {
      status = 'Critical';
      healthScore = 40 + Math.floor(Math.random() * 20);
    } else if (rand > 0.6) {
      status = 'Watch';
      healthScore = 65 + Math.floor(Math.random() * 20);
    }

    // Determine alerts based on health
    let numAlerts = 0;
    if (status === 'Critical') numAlerts = 2 + Math.floor(Math.random() * 3);
    else if (status === 'Watch') numAlerts = 1 + Math.floor(Math.random() * 2);
    else numAlerts = Math.floor(Math.random() * 2); // 0 or 1 info alert

    for (let a = 0; a < numAlerts; a++) {
      const severity = status === 'Critical' && a === 0 ? 'Critical' : (status === 'Watch' ? 'Warning' : 'Info');
      alertsList.push({
        id: `ALT-${Math.floor(Math.random() * 10000)}`,
        tailNumber: id,
        component: COMPONENTS[Math.floor(Math.random() * COMPONENTS.length)],
        description: severity === 'Critical' ? 'High vibration amplitude detected - bearing wear probable.' : 'Minor pressure anomaly detected during climb.',
        severity,
        confidence: 75 + Math.floor(Math.random() * 24), // 75-99%
        timeDetected: new Date(Date.now() - Math.random() * 86400000).toISOString(),
        status: severity === 'Critical' ? 'New' : 'Acknowledged',
        recommendation: severity === 'Critical' ? 'Replace component within 3 cycles.' : 'Monitor during next flight.',
      });
    }

    aircraftList.push({
      id,
      tailNumber: id,
      type,
      base,
      healthScore,
      status,
      lastSync: 'Just now',
      activeAlerts: numAlerts,
    });

    // Generate telemetry with worse trends for lower health scores
    const trend = status === 'Critical' ? 1.5 : (status === 'Watch' ? 0.8 : 0.1);
    telemetryData[id] = generateTelemetry(2.5, 650, 3000, trend);
  }

  // Sort alerts by severity
  alertsList.sort((a, b) => {
    const sevScore = { Critical: 3, Warning: 2, Info: 1 };
    return sevScore[b.severity] - sevScore[a.severity];
  });

  return { aircraftList, alertsList, telemetryData };
};

export const { aircraftList, alertsList, telemetryData } = generateMockData();

// Fleet wide stats
export const fleetStats = {
  averageHealth: Math.round(aircraftList.reduce((acc, curr) => acc + curr.healthScore, 0) / aircraftList.length),
  activeAlerts: alertsList.filter(a => a.status === 'New' || a.status === 'Acknowledged').length,
  inMaintenance: aircraftList.filter(a => a.status === 'Critical').length,
  aogPrevented: 12, // static for demo
};

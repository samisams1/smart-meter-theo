export interface MeterSettings {
  headerTitle: string;
  zoneName: string;
  vehicleId: string;
  tariffLabel: string;
  currency: string;
  flagDown: number;
  ratePerKm: number;
  waitingPerMin: number;
  salikFee: number;
  extrasStep: number;
  simulationMode: boolean;
}

export interface TripSummary {
  totalFare: number;
  distanceKm: number;
  durationSec: number;
  salikCount: number;
  salikTotal: number;
  currency: string;
}

export const DEFAULT_SETTINGS: MeterSettings = {
  headerTitle: 'SMART METER THEO',
  zoneName: '12: Al Garhoud',
  vehicleId: '954607',
  tariffLabel: 'DA926  Day',
  currency: 'AED',
  flagDown: 5.0,
  ratePerKm: 2.19,
  waitingPerMin: 0.5,
  salikFee: 4.0,
  extrasStep: 5.0,
  simulationMode: true,
};

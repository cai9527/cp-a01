export type DeviceStatus = 'online' | 'offline' | 'alert';

export interface MonitorParams {
  pm25Enabled: boolean;
  pm25Threshold: number;
  pm10Enabled: boolean;
  pm10Threshold: number;
  noiseEnabled: boolean;
  noiseThreshold: number;
  temperatureEnabled: boolean;
  humidityEnabled: boolean;
}

export interface NetworkInfo {
  ipAddress: string;
  port: number;
  protocol: string;
  lastConnection: string;
}

export interface Device {
  id: string;
  name: string;
  code: string;
  location: string;
  area: string;
  status: DeviceStatus;
  monitorParams: MonitorParams;
  networkInfo: NetworkInfo;
  createdAt: string;
}

export interface MonitorData {
  id: string;
  deviceId: string;
  pm25: number;
  pm10: number;
  noise: number;
  temperature: number;
  humidity: number;
  timestamp: string;
}

export interface HistoryDataPoint {
  time: string;
  pm25: number;
  pm10: number;
  noise: number;
}

export interface DeviceFormData {
  name: string;
  code: string;
  location: string;
  area: string;
  monitorParams: MonitorParams;
  networkInfo: Omit<NetworkInfo, 'lastConnection'>;
}

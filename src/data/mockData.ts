import type { Device, MonitorData, HistoryDataPoint } from '@/types';

export const mockDevices: Device[] = [
  {
    id: 'dev-001',
    name: '扬尘监测站-A1',
    code: 'YC-A-001',
    location: '东区建筑工地北门',
    area: '东城区',
    status: 'online',
    monitorParams: {
      pm25Enabled: true,
      pm25Threshold: 75,
      pm10Enabled: true,
      pm10Threshold: 150,
      noiseEnabled: true,
      noiseThreshold: 70,
      temperatureEnabled: true,
      humidityEnabled: true,
    },
    networkInfo: {
      ipAddress: '192.168.1.101',
      port: 8080,
      protocol: 'MQTT',
      lastConnection: '2024-01-15 14:30:00',
    },
    createdAt: '2023-06-15 10:00:00',
  },
  {
    id: 'dev-002',
    name: '扬尘监测站-A2',
    code: 'YC-A-002',
    location: '西区工厂区南门',
    area: '西城区',
    status: 'online',
    monitorParams: {
      pm25Enabled: true,
      pm25Threshold: 75,
      pm10Enabled: true,
      pm10Threshold: 150,
      noiseEnabled: true,
      noiseThreshold: 70,
      temperatureEnabled: true,
      humidityEnabled: true,
    },
    networkInfo: {
      ipAddress: '192.168.1.102',
      port: 8080,
      protocol: 'MQTT',
      lastConnection: '2024-01-15 14:30:00',
    },
    createdAt: '2023-07-20 09:30:00',
  },
  {
    id: 'dev-003',
    name: '扬尘监测站-B1',
    code: 'YC-B-001',
    location: '南区住宅区东侧',
    area: '南城区',
    status: 'alert',
    monitorParams: {
      pm25Enabled: true,
      pm25Threshold: 75,
      pm10Enabled: true,
      pm10Threshold: 150,
      noiseEnabled: true,
      noiseThreshold: 70,
      temperatureEnabled: true,
      humidityEnabled: true,
    },
    networkInfo: {
      ipAddress: '192.168.1.103',
      port: 8080,
      protocol: 'HTTP',
      lastConnection: '2024-01-15 14:28:00',
    },
    createdAt: '2023-08-10 14:00:00',
  },
  {
    id: 'dev-004',
    name: '扬尘监测站-B2',
    code: 'YC-B-002',
    location: '北区科技园西门',
    area: '北城区',
    status: 'offline',
    monitorParams: {
      pm25Enabled: true,
      pm25Threshold: 75,
      pm10Enabled: true,
      pm10Threshold: 150,
      noiseEnabled: true,
      noiseThreshold: 65,
      temperatureEnabled: true,
      humidityEnabled: true,
    },
    networkInfo: {
      ipAddress: '192.168.1.104',
      port: 8080,
      protocol: 'MQTT',
      lastConnection: '2024-01-14 22:15:00',
    },
    createdAt: '2023-09-05 11:20:00',
  },
  {
    id: 'dev-005',
    name: '扬尘监测站-C1',
    code: 'YC-C-001',
    location: '中心广场东侧',
    area: '中心区',
    status: 'online',
    monitorParams: {
      pm25Enabled: true,
      pm25Threshold: 50,
      pm10Enabled: true,
      pm10Threshold: 100,
      noiseEnabled: true,
      noiseThreshold: 60,
      temperatureEnabled: true,
      humidityEnabled: true,
    },
    networkInfo: {
      ipAddress: '192.168.1.105',
      port: 8080,
      protocol: 'MQTT',
      lastConnection: '2024-01-15 14:30:00',
    },
    createdAt: '2023-10-12 08:45:00',
  },
  {
    id: 'dev-006',
    name: '扬尘监测站-C2',
    code: 'YC-C-002',
    location: '开发区工业园',
    area: '开发区',
    status: 'online',
    monitorParams: {
      pm25Enabled: true,
      pm25Threshold: 75,
      pm10Enabled: true,
      pm10Threshold: 150,
      noiseEnabled: true,
      noiseThreshold: 75,
      temperatureEnabled: true,
      humidityEnabled: true,
    },
    networkInfo: {
      ipAddress: '192.168.1.106',
      port: 8080,
      protocol: 'HTTP',
      lastConnection: '2024-01-15 14:30:00',
    },
    createdAt: '2023-11-08 16:30:00',
  },
];

export const generateInitialMonitorData = (): MonitorData[] => {
  const now = new Date();
  return mockDevices.map((device, index) => ({
    id: `data-${device.id}`,
    deviceId: device.id,
    pm25: 35 + Math.random() * 60 + (index % 3) * 15,
    pm10: 60 + Math.random() * 100 + (index % 3) * 25,
    noise: 50 + Math.random() * 30 + (index % 2) * 10,
    temperature: 15 + Math.random() * 15,
    humidity: 40 + Math.random() * 40,
    timestamp: now.toISOString(),
  }));
};

export const generateHistoryData = (hours: number = 24): HistoryDataPoint[] => {
  const data: HistoryDataPoint[] = [];
  const now = new Date();

  for (let i = hours; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60 * 60 * 1000);
    const hour = time.getHours();

    const basePm25 = 40 + Math.sin(hour / 4) * 15;
    const basePm10 = 80 + Math.sin(hour / 4) * 30;
    const baseNoise = 55 + Math.sin(hour / 3) * 15;

    data.push({
      time: `${hour.toString().padStart(2, '0')}:00`,
      pm25: Math.max(10, basePm25 + (Math.random() - 0.5) * 20),
      pm10: Math.max(20, basePm10 + (Math.random() - 0.5) * 30),
      noise: Math.max(30, baseNoise + (Math.random() - 0.5) * 10),
    });
  }

  return data;
};

export const generateRandomValue = (base: number, range: number): number => {
  return Math.max(0, base + (Math.random() - 0.5) * range);
};

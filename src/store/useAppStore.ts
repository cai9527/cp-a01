import { create } from 'zustand';
import type { Device, DeviceStatus, MonitorData, DeviceFormData, HistoryDataPoint } from '@/types';
import {
  mockDevices,
  generateInitialMonitorData,
  generateHistoryData,
  generateRandomValue,
} from '@/data/mockData';

interface AppState {
  devices: Device[];
  monitorData: MonitorData[];
  historyData: HistoryDataPoint[];
  selectedDeviceId: string | null;
  searchKeyword: string;
  filterArea: string;
  filterStatus: string;

  addDevice: (device: DeviceFormData) => void;
  updateDevice: (id: string, device: Partial<DeviceFormData>) => void;
  deleteDevice: (id: string) => void;
  getDeviceById: (id: string) => Device | undefined;

  updateMonitorData: () => void;
  refreshHistoryData: () => void;

  setSelectedDeviceId: (id: string | null) => void;
  setSearchKeyword: (keyword: string) => void;
  setFilterArea: (area: string) => void;
  setFilterStatus: (status: string) => void;

  getFilteredDevices: () => Device[];
  getMonitorDataByDeviceId: (deviceId: string) => MonitorData | undefined;
  getAverageStats: () => {
    avgPm25: number;
    avgPm10: number;
    avgNoise: number;
    onlineCount: number;
    alertCount: number;
    totalCount: number;
  };
}

const generateId = () => {
  return `dev-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const useAppStore = create<AppState>((set, get) => ({
  devices: mockDevices,
  monitorData: generateInitialMonitorData(),
  historyData: generateHistoryData(24),
  selectedDeviceId: null,
  searchKeyword: '',
  filterArea: '',
  filterStatus: '',

  addDevice: (deviceData) => {
    const newDevice: Device = {
      id: generateId(),
      name: deviceData.name,
      code: deviceData.code,
      location: deviceData.location,
      area: deviceData.area,
      status: 'offline',
      monitorParams: deviceData.monitorParams,
      networkInfo: {
        ...deviceData.networkInfo,
        lastConnection: new Date().toISOString(),
      },
      createdAt: new Date().toISOString(),
    };

    const newMonitorData: MonitorData = {
      id: `data-${newDevice.id}`,
      deviceId: newDevice.id,
      pm25: 0,
      pm10: 0,
      noise: 0,
      temperature: 0,
      humidity: 0,
      timestamp: new Date().toISOString(),
    };

    set((state) => ({
      devices: [...state.devices, newDevice],
      monitorData: [...state.monitorData, newMonitorData],
    }));
  },

  updateDevice: (id, deviceData) => {
    set((state) => ({
      devices: state.devices.map((device) => {
        if (device.id !== id) return device;
        return {
          ...device,
          ...deviceData,
          monitorParams: deviceData.monitorParams || device.monitorParams,
          networkInfo: deviceData.networkInfo
            ? { ...device.networkInfo, ...deviceData.networkInfo }
            : device.networkInfo,
        };
      }),
    }));
  },

  deleteDevice: (id) => {
    set((state) => ({
      devices: state.devices.filter((d) => d.id !== id),
      monitorData: state.monitorData.filter((d) => d.deviceId !== id),
    }));
  },

  getDeviceById: (id) => {
    return get().devices.find((d) => d.id === id);
  },

  updateMonitorData: () => {
    set((state) => {
      const updatedMonitorData = state.monitorData.map((data) => {
        const device = state.devices.find((d) => d.id === data.deviceId);
        if (!device || device.status === 'offline') return data;

        const newPm25 = generateRandomValue(data.pm25, 10);
        const newPm10 = generateRandomValue(data.pm10, 15);
        const newNoise = generateRandomValue(data.noise, 5);
        const newTemp = generateRandomValue(data.temperature, 2);
        const newHumidity = generateRandomValue(data.humidity, 5);

        return {
          ...data,
          pm25: Math.round(newPm25 * 10) / 10,
          pm10: Math.round(newPm10 * 10) / 10,
          noise: Math.round(newNoise * 10) / 10,
          temperature: Math.round(newTemp * 10) / 10,
          humidity: Math.round(newHumidity * 10) / 10,
          timestamp: new Date().toISOString(),
        };
      });

      const updatedDevices = state.devices.map((device) => {
        if (device.status === 'offline') return device;

        const data = updatedMonitorData.find((d) => d.deviceId === device.id);
        if (!data) return device;

        const { pm25Threshold, pm10Threshold, noiseThreshold } = device.monitorParams;
        const isAlert =
          data.pm25 > pm25Threshold ||
          data.pm10 > pm10Threshold ||
          data.noise > noiseThreshold;

        return {
          ...device,
          status: (isAlert ? 'alert' : 'online') as DeviceStatus,
        };
      });

      return {
        monitorData: updatedMonitorData,
        devices: updatedDevices,
      };
    });
  },

  refreshHistoryData: () => {
    set({ historyData: generateHistoryData(24) });
  },

  setSelectedDeviceId: (id) => set({ selectedDeviceId: id }),
  setSearchKeyword: (keyword) => set({ searchKeyword: keyword }),
  setFilterArea: (area) => set({ filterArea: area }),
  setFilterStatus: (status) => set({ filterStatus: status }),

  getFilteredDevices: () => {
    const { devices, searchKeyword, filterArea, filterStatus } = get();
    return devices.filter((device) => {
      const matchKeyword =
        !searchKeyword ||
        device.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        device.code.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        device.location.toLowerCase().includes(searchKeyword.toLowerCase());

      const matchArea = !filterArea || device.area === filterArea;
      const matchStatus = !filterStatus || device.status === filterStatus;

      return matchKeyword && matchArea && matchStatus;
    });
  },

  getMonitorDataByDeviceId: (deviceId) => {
    return get().monitorData.find((d) => d.deviceId === deviceId);
  },

  getAverageStats: () => {
    const { devices, monitorData } = get();
    const onlineDevices = devices.filter((d) => d.status === 'online' || d.status === 'alert');

    if (onlineDevices.length === 0) {
      return {
        avgPm25: 0,
        avgPm10: 0,
        avgNoise: 0,
        onlineCount: 0,
        alertCount: 0,
        totalCount: devices.length,
      };
    }

    const onlineMonitorData = monitorData.filter((d) =>
      onlineDevices.some((device) => device.id === d.deviceId)
    );

    const avgPm25 =
      onlineMonitorData.reduce((sum, d) => sum + d.pm25, 0) / onlineMonitorData.length;
    const avgPm10 =
      onlineMonitorData.reduce((sum, d) => sum + d.pm10, 0) / onlineMonitorData.length;
    const avgNoise =
      onlineMonitorData.reduce((sum, d) => sum + d.noise, 0) / onlineMonitorData.length;

    return {
      avgPm25: Math.round(avgPm25 * 10) / 10,
      avgPm10: Math.round(avgPm10 * 10) / 10,
      avgNoise: Math.round(avgNoise * 10) / 10,
      onlineCount: onlineDevices.length,
      alertCount: devices.filter((d) => d.status === 'alert').length,
      totalCount: devices.length,
    };
  },
}));

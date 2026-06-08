import { MapPin, Wifi, WifiOff, AlertTriangle } from 'lucide-react';
import type { Device, MonitorData } from '@/types';
import StatusBadge from './StatusBadge';

interface DeviceDataCardProps {
  device: Device;
  monitorData?: MonitorData;
  delay?: number;
  onClick?: () => void;
}

const DeviceDataCard = ({
  device,
  monitorData,
  delay = 0,
  onClick,
}: DeviceDataCardProps) => {
  const isOffline = device.status === 'offline';
  const isAlert = device.status === 'alert';

  const getValueColor = (value: number, threshold: number) => {
    if (value > threshold) return 'text-red-400';
    if (value > threshold * 0.8) return 'text-amber-400';
    return 'text-white';
  };

  const statusBorder = isAlert
    ? 'border-red-500/40 shadow-red-500/10'
    : isOffline
    ? 'border-slate-600/30'
    : 'border-cyan-500/20 hover:border-cyan-500/40';

  return (
    <div
      className={`glass-card rounded-2xl border ${statusBorder} p-5 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${
        isAlert ? 'animate-pulse-slow shadow-lg' : ''
      } animate-slide-up`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-white truncate">{device.name}</h3>
          <p className="text-xs text-slate-500 mt-0.5 font-mono">{device.code}</p>
        </div>
        <StatusBadge status={device.status} size="sm" />
      </div>

      <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-4">
        <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
        <span className="truncate">{device.location}</span>
      </div>

      {isOffline ? (
        <div className="flex flex-col items-center justify-center py-8 text-slate-500">
          <WifiOff className="w-8 h-8 mb-2 opacity-50" />
          <p className="text-sm">设备离线</p>
          <p className="text-xs mt-1">最后连接: {device.networkInfo.lastConnection}</p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-slate-500">PM2.5</span>
                {isAlert && monitorData && monitorData.pm25 > device.monitorParams.pm25Threshold && (
                  <AlertTriangle className="w-3 h-3 text-red-400" />
                )}
              </div>
              <p
                className={`text-lg font-bold data-value ${getValueColor(
                  monitorData?.pm25 || 0,
                  device.monitorParams.pm25Threshold
                )}`}
              >
                {monitorData?.pm25.toFixed(1) || '--'}
                <span className="text-xs font-normal text-slate-500 ml-1">μg/m³</span>
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-slate-500">PM10</span>
                {isAlert && monitorData && monitorData.pm10 > device.monitorParams.pm10Threshold && (
                  <AlertTriangle className="w-3 h-3 text-red-400" />
                )}
              </div>
              <p
                className={`text-lg font-bold data-value ${getValueColor(
                  monitorData?.pm10 || 0,
                  device.monitorParams.pm10Threshold
                )}`}
              >
                {monitorData?.pm10.toFixed(1) || '--'}
                <span className="text-xs font-normal text-slate-500 ml-1">μg/m³</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-slate-500 mb-1">噪音</p>
              <p
                className={`text-lg font-bold data-value ${getValueColor(
                  monitorData?.noise || 0,
                  device.monitorParams.noiseThreshold
                )}`}
              >
                {monitorData?.noise.toFixed(1) || '--'}
                <span className="text-xs font-normal text-slate-500 ml-1">dB</span>
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-1">温度/湿度</p>
              <p className="text-lg font-bold data-value text-white">
                {monitorData?.temperature.toFixed(1) || '--'}
                <span className="text-xs font-normal text-slate-500">°C</span>
                <span className="text-slate-600 mx-1">/</span>
                {monitorData?.humidity.toFixed(0) || '--'}
                <span className="text-xs font-normal text-slate-500">%</span>
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-700/50">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Wifi className="w-3 h-3 text-emerald-400" />
              <span>{device.networkInfo.protocol}</span>
            </div>
            <span className="text-xs text-slate-600">
              {monitorData ? new Date(monitorData.timestamp).toLocaleTimeString() : '--'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeviceDataCard;

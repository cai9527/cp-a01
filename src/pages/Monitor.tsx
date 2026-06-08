import { useEffect, useState } from 'react';
import { Wind, Volume2, Activity, Radio, AlertTriangle } from 'lucide-react';
import MainLayout from '@/components/Layout/MainLayout';
import StatCard from '@/components/common/StatCard';
import DeviceDataCard from '@/components/common/DeviceDataCard';
import TrendChart from '@/components/charts/TrendChart';
import { useAppStore } from '@/store/useAppStore';

const MonitorPage = () => {
  const {
    devices,
    historyData,
    getAverageStats,
    getMonitorDataByDeviceId,
    updateMonitorData,
    refreshHistoryData,
  } = useAppStore();

  const [currentTime, setCurrentTime] = useState(new Date());
  const stats = getAverageStats();

  useEffect(() => {
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    const dataInterval = setInterval(() => {
      updateMonitorData();
    }, 3000);

    return () => {
      clearInterval(timeInterval);
      clearInterval(dataInterval);
    };
  }, [updateMonitorData]);

  const handleRefresh = () => {
    updateMonitorData();
    refreshHistoryData();
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    });
  };

  return (
    <MainLayout
      title="数据监测"
      subtitle={`实时监测扬尘数据 · ${formatDate(currentTime)}`}
      showRefresh
      onRefresh={handleRefresh}
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm text-slate-400">系统运行正常</span>
            <span className="text-sm text-slate-500 data-value">{formatTime(currentTime)}</span>
          </div>
          {stats.alertCount > 0 && (
            <div className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-xl">
              <AlertTriangle className="w-4 h-4 text-red-400 animate-pulse" />
              <span className="text-sm text-red-400 font-medium">
                {stats.alertCount} 台设备告警中
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="PM2.5 平均值"
            value={stats.avgPm25}
            unit="μg/m³"
            icon={Wind}
            trend={5.2}
            trendLabel="较昨日"
            color="cyan"
            delay={0}
          />
          <StatCard
            title="PM10 平均值"
            value={stats.avgPm10}
            unit="μg/m³"
            icon={Activity}
            trend={3.8}
            trendLabel="较昨日"
            color="amber"
            delay={100}
          />
          <StatCard
            title="平均噪音"
            value={stats.avgNoise}
            unit="dB"
            icon={Volume2}
            trend={-2.1}
            trendLabel="较昨日"
            color="purple"
            delay={200}
          />
          <StatCard
            title="设备在线率"
            value={`${Math.round((stats.onlineCount / stats.totalCount) * 100)}%`}
            icon={Radio}
            color="emerald"
            delay={300}
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <TrendChart data={historyData} title="24小时数据趋势" />
          </div>

          <div className="glass-card rounded-2xl p-5 border border-slate-700/50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-white">设备状态统计</h3>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-400" />
                    <span className="text-sm text-slate-300">在线设备</span>
                  </div>
                  <span className="text-sm font-semibold text-white data-value">
                    {devices.filter((d) => d.status === 'online').length}
                  </span>
                </div>
                <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-500"
                    style={{
                      width: `${(devices.filter((d) => d.status === 'online').length / devices.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="text-sm text-slate-300">告警设备</span>
                  </div>
                  <span className="text-sm font-semibold text-white data-value">
                    {devices.filter((d) => d.status === 'alert').length}
                  </span>
                </div>
                <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-red-500 to-red-400 rounded-full transition-all duration-500"
                    style={{
                      width: `${(devices.filter((d) => d.status === 'alert').length / devices.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-slate-500" />
                    <span className="text-sm text-slate-300">离线设备</span>
                  </div>
                  <span className="text-sm font-semibold text-white data-value">
                    {devices.filter((d) => d.status === 'offline').length}
                  </span>
                </div>
                <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-slate-500 to-slate-400 rounded-full transition-all duration-500"
                    style={{
                      width: `${(devices.filter((d) => d.status === 'offline').length / devices.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-700/50">
              <h4 className="text-sm font-medium text-white mb-3">区域分布</h4>
              <div className="space-y-2">
                {['东城区', '西城区', '南城区', '北城区', '中心区', '开发区'].map((area) => {
                  const count = devices.filter((d) => d.area === area).length;
                  if (count === 0) return null;
                  return (
                    <div key={area} className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">{area}</span>
                      <span className="text-xs text-slate-300 font-medium">{count} 台</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-semibold text-white">设备实时数据</h3>
            <span className="text-sm text-slate-500">共 {devices.length} 台设备</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {devices.map((device, index) => (
              <DeviceDataCard
                key={device.id}
                device={device}
                monitorData={getMonitorDataByDeviceId(device.id)}
                delay={index * 50}
              />
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default MonitorPage;

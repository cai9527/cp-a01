import { useState, useEffect } from 'react';
import type { Device, DeviceFormData } from '@/types';

interface DeviceFormProps {
  device?: Device;
  onSubmit: (data: DeviceFormData) => void;
  onCancel: () => void;
}

const defaultFormData: DeviceFormData = {
  name: '',
  code: '',
  location: '',
  area: '',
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
    ipAddress: '',
    port: 8080,
    protocol: 'MQTT',
  },
};

const areaOptions = ['东城区', '西城区', '南城区', '北城区', '中心区', '开发区'];
const protocolOptions = ['MQTT', 'HTTP', 'TCP', 'UDP'];

const DeviceForm = ({ device, onSubmit, onCancel }: DeviceFormProps) => {
  const [formData, setFormData] = useState<DeviceFormData>(defaultFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (device) {
      setFormData({
        name: device.name,
        code: device.code,
        location: device.location,
        area: device.area,
        monitorParams: { ...device.monitorParams },
        networkInfo: {
          ipAddress: device.networkInfo.ipAddress,
          port: device.networkInfo.port,
          protocol: device.networkInfo.protocol,
        },
      });
    }
  }, [device]);

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 0) {
      if (!formData.name.trim()) newErrors.name = '请输入设备名称';
      if (!formData.code.trim()) newErrors.code = '请输入设备编号';
      if (!formData.location.trim()) newErrors.location = '请输入安装位置';
      if (!formData.area) newErrors.area = '请选择所属区域';
    }

    if (step === 2) {
      if (!formData.networkInfo.ipAddress.trim()) {
        newErrors.ipAddress = '请输入IP地址';
      } else if (!/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(formData.networkInfo.ipAddress)) {
        newErrors.ipAddress = '请输入有效的IP地址';
      }
      if (!formData.networkInfo.port || formData.networkInfo.port < 1 || formData.networkInfo.port > 65535) {
        newErrors.port = '请输入有效的端口号(1-65535)';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateStep(2)) {
      setActiveStep(2);
      return;
    }
    onSubmit(formData);
  };

  const handleNext = () => {
    if (validateStep(activeStep)) {
      setActiveStep(activeStep + 1);
    }
  };

  const handlePrev = () => {
    setActiveStep(activeStep - 1);
  };

  const steps = ['基本信息', '监测参数', '网络配置'];

  const updateMonitorParam = (key: string, value: boolean | number) => {
    setFormData((prev) => ({
      ...prev,
      monitorParams: {
        ...prev.monitorParams,
        [key]: value,
      },
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center">
            <div
              className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-all ${
                index === activeStep
                  ? 'bg-cyan-500 text-white'
                  : index < activeStep
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-slate-700/50 text-slate-500 border border-slate-600/30'
              }`}
            >
              {index < activeStep ? '✓' : index + 1}
            </div>
            <span
              className={`ml-2 text-sm ${
                index <= activeStep ? 'text-white' : 'text-slate-500'
              }`}
            >
              {step}
            </span>
            {index < steps.length - 1 && (
              <div
                className={`w-12 h-0.5 mx-4 ${
                  index < activeStep ? 'bg-cyan-500/50' : 'bg-slate-700'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {activeStep === 0 && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              设备名称 <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="请输入设备名称"
              className={`w-full px-4 py-2.5 bg-slate-800/50 border rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-1 transition-all ${
                errors.name
                  ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/30'
                  : 'border-slate-600/50 focus:border-cyan-500/50 focus:ring-cyan-500/30'
              }`}
            />
            {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              设备编号 <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              placeholder="请输入设备编号"
              className={`w-full px-4 py-2.5 bg-slate-800/50 border rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-1 transition-all font-mono ${
                errors.code
                  ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/30'
                  : 'border-slate-600/50 focus:border-cyan-500/50 focus:ring-cyan-500/30'
              }`}
            />
            {errors.code && <p className="text-xs text-red-400 mt-1">{errors.code}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              安装位置 <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="请输入详细安装位置"
              className={`w-full px-4 py-2.5 bg-slate-800/50 border rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-1 transition-all ${
                errors.location
                  ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/30'
                  : 'border-slate-600/50 focus:border-cyan-500/50 focus:ring-cyan-500/30'
              }`}
            />
            {errors.location && (
              <p className="text-xs text-red-400 mt-1">{errors.location}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              所属区域 <span className="text-red-400">*</span>
            </label>
            <select
              value={formData.area}
              onChange={(e) => setFormData({ ...formData, area: e.target.value })}
              className={`w-full px-4 py-2.5 bg-slate-800/50 border rounded-xl text-white focus:outline-none focus:ring-1 transition-all ${
                errors.area
                  ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/30'
                  : 'border-slate-600/50 focus:border-cyan-500/50 focus:ring-cyan-500/30'
              }`}
            >
              <option value="">请选择区域</option>
              {areaOptions.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
            {errors.area && <p className="text-xs text-red-400 mt-1">{errors.area}</p>}
          </div>
        </div>
      )}

      {activeStep === 1 && (
        <div className="space-y-4">
          <p className="text-sm text-slate-400 mb-4">
            配置设备监测参数及告警阈值，超过阈值将触发告警
          </p>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium text-white">PM2.5 监测</label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.monitorParams.pm25Enabled}
                    onChange={(e) => updateMonitorParam('pm25Enabled', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                </label>
              </div>
              {formData.monitorParams.pm25Enabled && (
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block">
                    PM2.5 告警阈值 (μg/m³)
                  </label>
                  <input
                    type="number"
                    value={formData.monitorParams.pm25Threshold}
                    onChange={(e) =>
                      updateMonitorParam('pm25Threshold', Number(e.target.value))
                    }
                    className="w-full px-3 py-2 bg-slate-900/50 border border-slate-600/50 rounded-lg text-white text-sm focus:outline-none focus:border-cyan-500/50"
                  />
                </div>
              )}
            </div>

            <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium text-white">PM10 监测</label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.monitorParams.pm10Enabled}
                    onChange={(e) => updateMonitorParam('pm10Enabled', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                </label>
              </div>
              {formData.monitorParams.pm10Enabled && (
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block">
                    PM10 告警阈值 (μg/m³)
                  </label>
                  <input
                    type="number"
                    value={formData.monitorParams.pm10Threshold}
                    onChange={(e) =>
                      updateMonitorParam('pm10Threshold', Number(e.target.value))
                    }
                    className="w-full px-3 py-2 bg-slate-900/50 border border-slate-600/50 rounded-lg text-white text-sm focus:outline-none focus:border-cyan-500/50"
                  />
                </div>
              )}
            </div>

            <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium text-white">噪音监测</label>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.monitorParams.noiseEnabled}
                    onChange={(e) => updateMonitorParam('noiseEnabled', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                </label>
              </div>
              {formData.monitorParams.noiseEnabled && (
                <div>
                  <label className="text-xs text-slate-400 mb-1.5 block">
                    噪音告警阈值 (dB)
                  </label>
                  <input
                    type="number"
                    value={formData.monitorParams.noiseThreshold}
                    onChange={(e) =>
                      updateMonitorParam('noiseThreshold', Number(e.target.value))
                    }
                    className="w-full px-3 py-2 bg-slate-900/50 border border-slate-600/50 rounded-lg text-white text-sm focus:outline-none focus:border-cyan-500/50"
                  />
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-white">温度监测</label>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.monitorParams.temperatureEnabled}
                      onChange={(e) =>
                        updateMonitorParam('temperatureEnabled', e.target.checked)
                      }
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                  </label>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-white">湿度监测</label>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.monitorParams.humidityEnabled}
                      onChange={(e) =>
                        updateMonitorParam('humidityEnabled', e.target.checked)
                      }
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeStep === 2 && (
        <div className="space-y-4">
          <p className="text-sm text-slate-400 mb-4">配置设备网络连接信息</p>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              IP地址 <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={formData.networkInfo.ipAddress}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  networkInfo: { ...formData.networkInfo, ipAddress: e.target.value },
                })
              }
              placeholder="例如: 192.168.1.100"
              className={`w-full px-4 py-2.5 bg-slate-800/50 border rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-1 transition-all font-mono ${
                errors.ipAddress
                  ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/30'
                  : 'border-slate-600/50 focus:border-cyan-500/50 focus:ring-cyan-500/30'
              }`}
            />
            {errors.ipAddress && (
              <p className="text-xs text-red-400 mt-1">{errors.ipAddress}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              端口号 <span className="text-red-400">*</span>
            </label>
            <input
              type="number"
              value={formData.networkInfo.port}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  networkInfo: { ...formData.networkInfo, port: Number(e.target.value) },
                })
              }
              className={`w-full px-4 py-2.5 bg-slate-800/50 border rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-1 transition-all font-mono ${
                errors.port
                  ? 'border-red-500/50 focus:border-red-500 focus:ring-red-500/30'
                  : 'border-slate-600/50 focus:border-cyan-500/50 focus:ring-cyan-500/30'
              }`}
            />
            {errors.port && <p className="text-xs text-red-400 mt-1">{errors.port}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">
              通信协议
            </label>
            <select
              value={formData.networkInfo.protocol}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  networkInfo: { ...formData.networkInfo, protocol: e.target.value },
                })
              }
              className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white focus:outline-none focus:ring-1 focus:border-cyan-500/50 focus:ring-cyan-500/30 transition-all"
            >
              {protocolOptions.map((protocol) => (
                <option key={protocol} value={protocol}>
                  {protocol}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
        <button
          onClick={onCancel}
          className="px-5 py-2 text-sm text-slate-400 hover:text-white transition-colors"
        >
          取消
        </button>
        <div className="flex items-center gap-3">
          {activeStep > 0 && (
            <button
              onClick={handlePrev}
              className="px-5 py-2 text-sm text-slate-300 bg-slate-700/50 hover:bg-slate-600/50 rounded-xl transition-colors"
            >
              上一步
            </button>
          )}
          {activeStep < 2 ? (
            <button
              onClick={handleNext}
              className="px-5 py-2 text-sm text-white bg-cyan-500 hover:bg-cyan-600 rounded-xl transition-colors"
            >
              下一步
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="px-5 py-2 text-sm text-white bg-cyan-500 hover:bg-cyan-600 rounded-xl transition-colors"
            >
              {device ? '保存修改' : '确认添加'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DeviceForm;

import { useState } from 'react';
import { Plus, Search, Filter, Edit2, Trash2, Eye, MoreVertical } from 'lucide-react';
import MainLayout from '@/components/Layout/MainLayout';
import StatusBadge from '@/components/common/StatusBadge';
import Modal from '@/components/common/Modal';
import DeviceForm from '@/components/devices/DeviceForm';
import { useAppStore } from '@/store/useAppStore';
import type { Device, DeviceFormData } from '@/types';

const DevicesPage = () => {
  const {
    getFilteredDevices,
    addDevice,
    updateDevice,
    deleteDevice,
    getDeviceById,
    searchKeyword,
    filterArea,
    filterStatus,
    setSearchKeyword,
    setFilterArea,
    setFilterStatus,
  } = useAppStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDevice, setEditingDevice] = useState<Device | undefined>();
  const [viewingDevice, setViewingDevice] = useState<Device | undefined>();
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

  const devices = getFilteredDevices();

  const handleAdd = () => {
    setEditingDevice(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (device: Device) => {
    setEditingDevice(device);
    setIsModalOpen(true);
  };

  const handleView = (device: Device) => {
    setViewingDevice(device);
  };

  const handleDelete = (id: string) => {
    setDeleteConfirmId(id);
  };

  const confirmDelete = () => {
    if (deleteConfirmId) {
      deleteDevice(deleteConfirmId);
      setDeleteConfirmId(null);
    }
  };

  const handleSubmit = (data: DeviceFormData) => {
    if (editingDevice) {
      updateDevice(editingDevice.id, data);
    } else {
      addDevice(data);
    }
    setIsModalOpen(false);
    setEditingDevice(undefined);
  };

  const areaOptions = ['东城区', '西城区', '南城区', '北城区', '中心区', '开发区'];
  const statusOptions = [
    { value: 'online', label: '在线' },
    { value: 'offline', label: '离线' },
    { value: 'alert', label: '告警' },
  ];

  return (
    <MainLayout
      title="设备管理"
      subtitle="管理所有扬尘监测设备"
      showRefresh
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                placeholder="搜索设备名称、编号、位置..."
                className="w-72 pl-10 pr-4 py-2.5 bg-slate-800/50 border border-slate-600/50 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all"
              />
            </div>

            <select
              value={filterArea}
              onChange={(e) => setFilterArea(e.target.value)}
              className="px-4 py-2.5 bg-slate-800/50 border border-slate-600/50 rounded-xl text-sm text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all"
            >
              <option value="">全部区域</option>
              {areaOptions.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2.5 bg-slate-800/50 border border-slate-600/50 rounded-xl text-sm text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all"
            >
              <option value="">全部状态</option>
              {statusOptions.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleAdd}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white text-sm font-medium rounded-xl transition-all shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30"
          >
            <Plus className="w-4 h-4" />
            新增设备
          </button>
        </div>

        <div className="glass-card rounded-2xl border border-slate-700/50 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700/50">
                  <th className="text-left px-6 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                    设备信息
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                    安装位置
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                    所属区域
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                    状态
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                    通信协议
                  </th>
                  <th className="text-left px-6 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                    创建时间
                  </th>
                  <th className="text-right px-6 py-4 text-xs font-medium text-slate-400 uppercase tracking-wider">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/30">
                {devices.map((device, index) => (
                  <tr
                    key={device.id}
                    className="hover:bg-slate-700/20 transition-colors"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-white">{device.name}</p>
                        <p className="text-xs text-slate-500 font-mono mt-0.5">
                          {device.code}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-slate-300">{device.location}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-300">{device.area}</span>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={device.status} size="sm" />
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-300">
                        {device.networkInfo.protocol}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-slate-400">{device.createdAt}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="relative">
                        <button
                          onClick={() =>
                            setActiveMenuId(activeMenuId === device.id ? null : device.id)
                          }
                          className="p-1.5 rounded-lg hover:bg-slate-700/50 text-slate-400 hover:text-white transition-colors"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                        {activeMenuId === device.id && (
                          <div className="absolute right-0 top-full mt-1 w-36 glass-card rounded-xl border border-slate-600/30 py-1 z-10 shadow-xl">
                            <button
                              onClick={() => {
                                handleView(device);
                                setActiveMenuId(null);
                              }}
                              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:bg-slate-700/30 hover:text-white transition-colors"
                            >
                              <Eye className="w-4 h-4" />
                              查看详情
                            </button>
                            <button
                              onClick={() => {
                                handleEdit(device);
                                setActiveMenuId(null);
                              }}
                              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:bg-slate-700/30 hover:text-white transition-colors"
                            >
                              <Edit2 className="w-4 h-4" />
                              编辑
                            </button>
                            <button
                              onClick={() => {
                                handleDelete(device.id);
                                setActiveMenuId(null);
                              }}
                              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                              删除
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {devices.length === 0 && (
            <div className="py-16 text-center">
              <Filter className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <p className="text-slate-500">暂无匹配的设备</p>
              <p className="text-sm text-slate-600 mt-1">请调整筛选条件或添加新设备</p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>共 {devices.length} 台设备</span>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingDevice(undefined);
        }}
        title={editingDevice ? '编辑设备' : '新增设备'}
        size="lg"
      >
        <DeviceForm
          device={editingDevice}
          onSubmit={handleSubmit}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingDevice(undefined);
          }}
        />
      </Modal>

      <Modal
        isOpen={!!viewingDevice}
        onClose={() => setViewingDevice(undefined)}
        title="设备详情"
        size="lg"
      >
        {viewingDevice && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">{viewingDevice.name}</h3>
                <p className="text-sm text-slate-500 font-mono">{viewingDevice.code}</p>
              </div>
              <StatusBadge status={viewingDevice.status} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
                <p className="text-xs text-slate-500 mb-1">安装位置</p>
                <p className="text-sm text-white">{viewingDevice.location}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30">
                <p className="text-xs text-slate-500 mb-1">所属区域</p>
                <p className="text-sm text-white">{viewingDevice.area}</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-white mb-3">监测参数配置</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-lg bg-slate-800/30 border border-slate-700/30">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-400">PM2.5</span>
                    <span
                      className={`text-xs ${
                        viewingDevice.monitorParams.pm25Enabled
                          ? 'text-emerald-400'
                          : 'text-slate-500'
                      }`}
                    >
                      {viewingDevice.monitorParams.pm25Enabled ? '已启用' : '已禁用'}
                    </span>
                  </div>
                  <p className="text-sm text-white font-mono">
                    阈值: {viewingDevice.monitorParams.pm25Threshold} μg/m³
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-slate-800/30 border border-slate-700/30">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-400">PM10</span>
                    <span
                      className={`text-xs ${
                        viewingDevice.monitorParams.pm10Enabled
                          ? 'text-emerald-400'
                          : 'text-slate-500'
                      }`}
                    >
                      {viewingDevice.monitorParams.pm10Enabled ? '已启用' : '已禁用'}
                    </span>
                  </div>
                  <p className="text-sm text-white font-mono">
                    阈值: {viewingDevice.monitorParams.pm10Threshold} μg/m³
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-slate-800/30 border border-slate-700/30">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-400">噪音</span>
                    <span
                      className={`text-xs ${
                        viewingDevice.monitorParams.noiseEnabled
                          ? 'text-emerald-400'
                          : 'text-slate-500'
                      }`}
                    >
                      {viewingDevice.monitorParams.noiseEnabled ? '已启用' : '已禁用'}
                    </span>
                  </div>
                  <p className="text-sm text-white font-mono">
                    阈值: {viewingDevice.monitorParams.noiseThreshold} dB
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-slate-800/30 border border-slate-700/30">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-400">温湿度</span>
                    <span className="text-xs text-emerald-400">已启用</span>
                  </div>
                  <p className="text-sm text-white">温度 / 湿度监测</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-white mb-3">网络配置</h4>
              <div className="p-4 rounded-xl bg-slate-800/30 border border-slate-700/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">IP地址</span>
                  <span className="text-sm text-white font-mono">
                    {viewingDevice.networkInfo.ipAddress}:{viewingDevice.networkInfo.port}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">通信协议</span>
                  <span className="text-sm text-white">
                    {viewingDevice.networkInfo.protocol}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">最后连接</span>
                  <span className="text-sm text-slate-300">
                    {viewingDevice.networkInfo.lastConnection}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-700/50 flex justify-end">
              <button
                onClick={() => {
                  handleEdit(viewingDevice);
                  setViewingDevice(undefined);
                }}
                className="px-5 py-2 text-sm text-white bg-cyan-500 hover:bg-cyan-600 rounded-xl transition-colors"
              >
                编辑设备
              </button>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        title="确认删除"
        size="sm"
      >
        <div className="text-center py-4">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/10 flex items-center justify-center">
            <Trash2 className="w-8 h-8 text-red-400" />
          </div>
          <p className="text-white font-medium mb-2">确定要删除该设备吗？</p>
          <p className="text-sm text-slate-400">删除后将无法恢复，请谨慎操作</p>
        </div>
        <div className="flex justify-center gap-3 mt-6">
          <button
            onClick={() => setDeleteConfirmId(null)}
            className="px-5 py-2 text-sm text-slate-300 bg-slate-700/50 hover:bg-slate-600/50 rounded-xl transition-colors"
          >
            取消
          </button>
          <button
            onClick={confirmDelete}
            className="px-5 py-2 text-sm text-white bg-red-500 hover:bg-red-600 rounded-xl transition-colors"
          >
            确认删除
          </button>
        </div>
      </Modal>
    </MainLayout>
  );
};

export default DevicesPage;

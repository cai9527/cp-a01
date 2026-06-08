import type { DeviceStatus } from '@/types';

interface StatusBadgeProps {
  status: DeviceStatus;
  size?: 'sm' | 'md';
}

const statusConfig = {
  online: {
    label: '在线',
    bgClass: 'bg-emerald-500/10',
    textClass: 'text-emerald-400',
    dotClass: 'bg-emerald-400',
    borderClass: 'border-emerald-500/30',
  },
  offline: {
    label: '离线',
    bgClass: 'bg-slate-500/10',
    textClass: 'text-slate-400',
    dotClass: 'bg-slate-400',
    borderClass: 'border-slate-500/30',
  },
  alert: {
    label: '告警',
    bgClass: 'bg-red-500/10',
    textClass: 'text-red-400',
    dotClass: 'bg-red-400',
    borderClass: 'border-red-500/30',
  },
};

const StatusBadge = ({ status, size = 'md' }: StatusBadgeProps) => {
  const config = statusConfig[status];
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${config.bgClass} ${config.textClass} ${config.borderClass} ${sizeClasses} font-medium`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dotClass} ${status === 'online' || status === 'alert' ? 'animate-pulse' : ''}`} />
      {config.label}
    </span>
  );
};

export default StatusBadge;

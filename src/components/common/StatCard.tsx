import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  trend?: number;
  trendLabel?: string;
  color?: 'cyan' | 'emerald' | 'amber' | 'red' | 'purple';
  delay?: number;
}

const colorConfig = {
  cyan: {
    bg: 'from-cyan-500/10 to-cyan-500/5',
    border: 'border-cyan-500/20',
    iconBg: 'bg-cyan-500/20',
    iconColor: 'text-cyan-400',
    textColor: 'text-cyan-400',
  },
  emerald: {
    bg: 'from-emerald-500/10 to-emerald-500/5',
    border: 'border-emerald-500/20',
    iconBg: 'bg-emerald-500/20',
    iconColor: 'text-emerald-400',
    textColor: 'text-emerald-400',
  },
  amber: {
    bg: 'from-amber-500/10 to-amber-500/5',
    border: 'border-amber-500/20',
    iconBg: 'bg-amber-500/20',
    iconColor: 'text-amber-400',
    textColor: 'text-amber-400',
  },
  red: {
    bg: 'from-red-500/10 to-red-500/5',
    border: 'border-red-500/20',
    iconBg: 'bg-red-500/20',
    iconColor: 'text-red-400',
    textColor: 'text-red-400',
  },
  purple: {
    bg: 'from-purple-500/10 to-purple-500/5',
    border: 'border-purple-500/20',
    iconBg: 'bg-purple-500/20',
    iconColor: 'text-purple-400',
    textColor: 'text-purple-400',
  },
};

const StatCard = ({
  title,
  value,
  unit,
  icon: Icon,
  trend,
  trendLabel,
  color = 'cyan',
  delay = 0,
}: StatCardProps) => {
  const config = colorConfig[color];
  const isPositive = trend !== undefined && trend >= 0;

  return (
    <div
      className={`glass-card rounded-2xl p-5 border ${config.border} bg-gradient-to-br ${config.bg} hover:shadow-lg hover:shadow-cyan-500/5 transition-all duration-300 hover:-translate-y-0.5 animate-slide-up`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'both' }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400 mb-1">{title}</p>
          <div className="flex items-baseline gap-1">
            <span className={`text-2xl font-bold data-value ${config.textColor}`}>
              {value}
            </span>
            {unit && <span className="text-sm text-slate-500">{unit}</span>}
          </div>
          {trend !== undefined && (
            <div className="flex items-center gap-1 mt-2">
              {isPositive ? (
                <TrendingUp className="w-3.5 h-3.5 text-red-400" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5 text-emerald-400" />
              )}
              <span
                className={`text-xs font-medium ${
                  isPositive ? 'text-red-400' : 'text-emerald-400'
                }`}
              >
                {Math.abs(trend)}%
              </span>
              {trendLabel && (
                <span className="text-xs text-slate-500">{trendLabel}</span>
              )}
            </div>
          )}
        </div>
        <div
          className={`p-3 rounded-xl ${config.iconBg} backdrop-blur-sm`}
        >
          <Icon className={`w-6 h-6 ${config.iconColor}`} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;

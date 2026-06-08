import { Bell, Settings, Search, RefreshCw } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  showRefresh?: boolean;
  onRefresh?: () => void;
}

const Header = ({ title, subtitle, showRefresh = false, onRefresh }: HeaderProps) => {
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    if (refreshing) return;
    setRefreshing(true);
    onRefresh?.();
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <header className="glass-card border-b border-slate-700/50 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">{title}</h1>
          {subtitle && <p className="text-sm text-slate-400 mt-0.5">{subtitle}</p>}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="搜索设备..."
              className="w-64 pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-600/50 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all"
            />
          </div>

          {showRefresh && (
            <button
              onClick={handleRefresh}
              className="p-2.5 rounded-xl bg-slate-800/50 border border-slate-600/50 hover:bg-slate-700/50 hover:border-cyan-500/30 transition-all group"
              title="刷新数据"
            >
              <RefreshCw
                className={`w-5 h-5 text-slate-400 group-hover:text-cyan-400 transition-colors ${
                  refreshing ? 'animate-spin' : ''
                }`}
              />
            </button>
          )}

          <button
            className="relative p-2.5 rounded-xl bg-slate-800/50 border border-slate-600/50 hover:bg-slate-700/50 hover:border-cyan-500/30 transition-all group"
            title="通知"
          >
            <Bell className="w-5 h-5 text-slate-400 group-hover:text-cyan-400 transition-colors" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          <button
            className="p-2.5 rounded-xl bg-slate-800/50 border border-slate-600/50 hover:bg-slate-700/50 hover:border-cyan-500/30 transition-all group"
            title="设置"
          >
            <Settings className="w-5 h-5 text-slate-400 group-hover:text-cyan-400 transition-colors" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

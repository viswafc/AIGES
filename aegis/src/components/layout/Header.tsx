import { Search, Bell, User } from 'lucide-react';
import { fleetStats } from '../../data/mockData';

export const Header = () => {
  return (
    <header className="h-16 bg-navy-panel border-b border-white/5 flex items-center justify-between px-6 shrink-0">
      <div className="flex-1 flex items-center">
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search tail number..."
            className="w-full bg-navy/50 border border-white/10 rounded-lg pl-10 pr-4 py-1.5 text-sm focus:outline-none focus:border-accent/50 text-white placeholder-gray-500 transition-colors"
          />
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <div className="flex items-center text-sm">
          <div className="w-2 h-2 rounded-full bg-status-healthy mr-2 animate-pulse" />
          <span className="text-gray-300">All Edge Devices Online</span>
        </div>
        
        <button className="relative text-gray-400 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          {fleetStats.activeAlerts > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-status-critical text-[10px] font-bold flex items-center justify-center text-white border border-navy-panel">
              {fleetStats.activeAlerts}
            </span>
          )}
        </button>

        <button className="flex items-center space-x-2 border-l border-white/10 pl-6 cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
            <User className="w-4 h-4 text-gray-300" />
          </div>
        </button>
      </div>
    </header>
  );
};

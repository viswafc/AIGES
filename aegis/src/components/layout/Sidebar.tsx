import { NavLink } from 'react-router-dom';
import { Plane, Activity, FileText, Cpu, BarChart3, Network } from 'lucide-react';
import { clsx } from 'clsx';

const navItems = [
  { path: '/', label: 'Fleet Overview', icon: Plane },
  { path: '/twin', label: 'Digital Twin', icon: Activity },
  { path: '/alerts', label: 'Alerts & Work Orders', icon: FileText },
  { path: '/assistant', label: 'AI Maintenance Assistant', icon: Cpu },
  { path: '/analytics', label: 'Fleet Analytics', icon: BarChart3 },
  { path: '/architecture', label: 'Architecture', icon: Network },
];

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-navy h-full border-r border-white/5 flex flex-col shrink-0">
      <div className="h-16 flex items-center px-6 border-b border-white/5">
        <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center mr-3">
          <Plane className="text-accent" size={18} />
        </div>
        <span className="font-heading font-bold text-xl tracking-wide">AEGIS</span>
      </div>
      <nav className="flex-1 py-6 px-3 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              clsx(
                'flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-accent/10 text-accent'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              )
            }
          >
            <item.icon className="w-5 h-5 mr-3 shrink-0" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-white/5">
        <div className="text-xs text-gray-500">AEGIS Core v1.0.4</div>
        <div className="text-xs text-gray-500">Edge Sync: Active</div>
      </div>
    </aside>
  );
};

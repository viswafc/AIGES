import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Activity, AlertTriangle, Wrench, ShieldCheck, ArrowUpRight, ArrowDownRight, ChevronRight } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { aircraftList, fleetStats } from '../data/mockData';
import { clsx } from 'clsx';

const StatCard = ({ title, value, icon: Icon, trend, color, trendUpGood = true, delay = 0 }: any) => {
  const isPositive = trend > 0;
  const isGood = trendUpGood ? isPositive : !isPositive;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="card p-6"
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-400 text-sm font-medium mb-1">{title}</p>
          <div className="text-3xl font-bold font-heading">{value}</div>
        </div>
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${color} bg-opacity-20`}>
          <Icon className={color.replace('bg-', 'text-').replace('/20', '')} size={24} />
        </div>
      </div>
      <div className="mt-4 flex items-center text-sm">
        {isPositive ? (
          <ArrowUpRight className={clsx("w-4 h-4 mr-1", isGood ? "text-status-healthy" : "text-status-critical")} />
        ) : (
          <ArrowDownRight className={clsx("w-4 h-4 mr-1", isGood ? "text-status-healthy" : "text-status-critical")} />
        )}
        <span className={clsx("font-medium", isGood ? "text-status-healthy" : "text-status-critical")}>
          {Math.abs(trend)}%
        </span>
        <span className="text-gray-500 ml-2">vs last week</span>
      </div>
    </motion.div>
  );
};

export const FleetOverview = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('asc'); // asc = lowest health first

  const healthData = [
    { name: 'Healthy', value: aircraftList.filter(a => a.status === 'Healthy').length, color: '#2ECC71' },
    { name: 'Watch', value: aircraftList.filter(a => a.status === 'Watch').length, color: '#FFC94D' },
    { name: 'Critical', value: aircraftList.filter(a => a.status === 'Critical').length, color: '#FF4D4F' },
  ];

  const filteredAircraft = aircraftList
    .filter(a => filter === 'All' ? true : a.status === filter)
    .sort((a, b) => sort === 'asc' ? a.healthScore - b.healthScore : b.healthScore - a.healthScore);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-heading font-bold mb-2">Fleet Overview</h1>
        <p className="text-gray-400">Real-time health across {aircraftList.length} aircraft</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Average Fleet Health" 
          value={`${fleetStats.averageHealth}%`} 
          icon={Activity} 
          trend={2.4} 
          color="bg-status-healthy" 
          delay={0.1}
        />
        <StatCard 
          title="Active Alerts" 
          value={fleetStats.activeAlerts} 
          icon={AlertTriangle} 
          trend={-15} 
          color="bg-accent" 
          trendUpGood={false}
          delay={0.2}
        />
        <StatCard 
          title="Aircraft in Maintenance" 
          value={fleetStats.inMaintenance} 
          icon={Wrench} 
          trend={10} 
          color="bg-status-critical" 
          trendUpGood={false}
          delay={0.3}
        />
        <StatCard 
          title="AOG Events Prevented" 
          value={fleetStats.aogPrevented} 
          icon={ShieldCheck} 
          trend={33} 
          color="bg-[#3B82F6]" 
          delay={0.4}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="card p-6 lg:col-span-1 flex flex-col"
        >
          <h3 className="font-heading font-bold text-lg mb-6">Fleet Health Distribution</h3>
          <div className="flex-1 min-h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={healthData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {healthData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#13315C', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-3xl font-bold font-heading">{aircraftList.length}</span>
              <span className="text-xs text-gray-400">Total</span>
            </div>
          </div>
          <div className="flex justify-between mt-4">
            {healthData.map(d => (
              <div key={d.name} className="flex items-center">
                <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: d.color }} />
                <span className="text-sm text-gray-300">{d.value} {d.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="card p-6 lg:col-span-2 flex flex-col"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-heading font-bold text-lg">Aircraft Status</h3>
            <div className="flex space-x-4">
              <select 
                value={filter} 
                onChange={(e) => setFilter(e.target.value)}
                className="bg-navy border border-white/10 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-accent"
              >
                <option value="All">All Status</option>
                <option value="Healthy">Healthy</option>
                <option value="Watch">Watch</option>
                <option value="Critical">Critical</option>
              </select>
              <select 
                value={sort} 
                onChange={(e) => setSort(e.target.value)}
                className="bg-navy border border-white/10 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-accent"
              >
                <option value="asc">Health: Low to High</option>
                <option value="desc">Health: High to Low</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-gray-400 text-sm border-b border-white/10">
                  <th className="pb-3 font-medium">Tail Number</th>
                  <th className="pb-3 font-medium">Type / Base</th>
                  <th className="pb-3 font-medium text-center">Health Score</th>
                  <th className="pb-3 font-medium text-center">Active Alerts</th>
                  <th className="pb-3 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredAircraft.map((aircraft) => {
                  const statusColor = aircraft.status === 'Critical' ? 'text-status-critical' : aircraft.status === 'Watch' ? 'text-status-warning' : 'text-status-healthy';
                  
                  return (
                    <tr 
                      key={aircraft.id} 
                      onClick={() => navigate(`/aircraft/${aircraft.id}`)}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group"
                    >
                      <td className="py-4">
                        <div className="font-bold">{aircraft.tailNumber}</div>
                        <div className="text-xs text-gray-400 mt-1">Sync: {aircraft.lastSync}</div>
                      </td>
                      <td className="py-4">
                        <div>{aircraft.type}</div>
                        <div className="text-xs text-gray-400 mt-1">{aircraft.base}</div>
                      </td>
                      <td className="py-4">
                        <div className="flex justify-center items-center">
                          <div className={`relative w-12 h-12 flex items-center justify-center rounded-full border-2 border-white/10`}>
                            {/* Simple circular indicator mock */}
                            <svg className="absolute inset-0 w-full h-full -rotate-90">
                              <circle cx="22" cy="22" r="20" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/5" />
                              <circle 
                                cx="22" cy="22" r="20" 
                                fill="none" 
                                stroke="currentColor" 
                                strokeWidth="2" 
                                strokeDasharray="125.6" 
                                strokeDashoffset={125.6 - (125.6 * aircraft.healthScore) / 100}
                                className={statusColor} 
                              />
                            </svg>
                            <span className="text-xs font-bold">{aircraft.healthScore}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-center">
                        {aircraft.activeAlerts > 0 ? (
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${aircraft.status === 'Critical' ? 'bg-status-critical/20 text-status-critical' : 'bg-status-warning/20 text-status-warning'}`}>
                            {aircraft.activeAlerts} {aircraft.activeAlerts === 1 ? 'Alert' : 'Alerts'}
                          </span>
                        ) : (
                          <span className="text-gray-500 text-sm">-</span>
                        )}
                      </td>
                      <td className="py-4 text-right">
                        <button 
                          className="text-accent hover:text-white transition-colors flex items-center justify-end w-full"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/twin`);
                          }}
                        >
                          <span className="text-sm mr-1 opacity-0 group-hover:opacity-100 transition-opacity">Digital Twin</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

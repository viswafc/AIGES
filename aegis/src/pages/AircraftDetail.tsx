import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Activity, Camera, AlertCircle, Wrench, CheckCircle2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { aircraftList, alertsList, telemetryData } from '../data/mockData';
import { clsx } from 'clsx';

const SUBSYSTEMS = ['Engines', 'APU', 'Landing Gear', 'Avionics', 'Structural', 'Hydraulics'];

export const AircraftDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Engines');
  const [showToast, setShowToast] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading state
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, [id]);

  const aircraft = aircraftList.find(a => a.id === id) || aircraftList[0];
  const aircraftAlerts = alertsList.filter(a => a.tailNumber === aircraft.id);
  const telemetry = telemetryData[aircraft.id] || [];
  
  const statusColor = aircraft.status === 'Critical' ? 'bg-status-critical' : aircraft.status === 'Watch' ? 'bg-status-warning' : 'bg-status-healthy';
  const statusTextColor = aircraft.status === 'Critical' ? 'text-status-critical' : aircraft.status === 'Watch' ? 'text-status-warning' : 'text-status-healthy';

  const handleGenerateWorkOrder = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  if (loading) {
    return (
      <div className="p-8 max-w-7xl mx-auto space-y-6 animate-pulse">
        <div className="h-10 bg-white/5 rounded w-1/4 mb-8" />
        <div className="h-64 bg-white/5 rounded-xl" />
        <div className="h-96 bg-white/5 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 relative">
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-8 right-8 bg-status-healthy text-navy font-bold px-6 py-4 rounded-xl shadow-2xl flex items-center z-50"
          >
            <CheckCircle2 className="mr-3" />
            Work Order Generated Successfully!
          </motion.div>
        )}
      </AnimatePresence>

      <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-white flex items-center text-sm mb-4 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Fleet
      </button>

      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center space-x-4 mb-2">
            <h1 className="text-4xl font-heading font-bold">{aircraft.tailNumber}</h1>
            <span className={clsx("px-4 py-1 rounded-full text-sm font-bold text-navy", statusColor)}>
              {aircraft.healthScore}% Health
            </span>
          </div>
          <p className="text-gray-400 text-lg">{aircraft.type} • Base: {aircraft.base}</p>
        </div>
        <button 
          onClick={() => navigate('/twin')}
          className="bg-navy-panel border border-white/10 hover:bg-white/10 px-6 py-2 rounded-lg font-medium transition-colors"
        >
          View in Digital Twin
        </button>
      </header>

      {/* Tabs */}
      <div className="flex space-x-1 border-b border-white/10 overflow-x-auto pb-px">
        {SUBSYSTEMS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={clsx(
              "px-6 py-3 font-medium text-sm whitespace-nowrap transition-colors border-b-2",
              activeTab === tab 
                ? "border-accent text-accent" 
                : "border-transparent text-gray-400 hover:text-white"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Telemetry & RUL (Span 2) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 space-y-6"
        >
          <div className="card p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-heading font-bold text-lg flex items-center">
                <Activity className="w-5 h-5 mr-2 text-accent" />
                Live Telemetry: {activeTab}
              </h3>
              <div className="flex items-center space-x-4 text-sm text-gray-400">
                <div className="flex items-center"><div className="w-3 h-3 bg-accent rounded-full mr-2"/>Vibration (mm/s)</div>
                <div className="flex items-center"><div className="w-3 h-3 bg-[#3B82F6] rounded-full mr-2"/>EGT (°C)</div>
              </div>
            </div>
            
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={telemetry} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="time" stroke="#5B6B7C" fontSize={12} tickMargin={10} />
                  <YAxis yAxisId="left" stroke="#5B6B7C" fontSize={12} tickFormatter={(val) => val.toFixed(1)} />
                  <YAxis yAxisId="right" orientation="right" stroke="#5B6B7C" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#13315C', borderColor: 'rgba(255,255,255,0.1)' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Line yAxisId="left" type="monotone" dataKey="vibration" stroke="#FF8C42" strokeWidth={2} dot={false} isAnimationActive={false} />
                  <Line yAxisId="right" type="monotone" dataKey="temperature" stroke="#3B82F6" strokeWidth={2} dot={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Visual Inspection Panel */}
          <div className="card p-6">
            <h3 className="font-heading font-bold text-lg flex items-center mb-4">
              <Camera className="w-5 h-5 mr-2 text-accent" />
              Vision AI Analysis (YOLOv11)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative bg-navy rounded-lg overflow-hidden border border-white/5 aspect-video flex items-center justify-center">
                {/* Simulated Image */}
                <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,0.1)_10px,rgba(255,255,255,0.1)_20px)]" />
                <span className="text-gray-500 font-medium z-10">Borescope Feed 1</span>
                
                {aircraft.status !== 'Healthy' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="absolute top-1/4 left-1/3 w-32 h-32 border-2 border-status-critical bg-status-critical/10 z-20 flex flex-col justify-end"
                  >
                    <div className="bg-status-critical text-white text-[10px] font-bold px-1 py-0.5 whitespace-nowrap -translate-y-full">
                      Micro-fracture 94%
                    </div>
                  </motion.div>
                )}
              </div>
              <div className="relative bg-navy rounded-lg overflow-hidden border border-white/5 aspect-video flex items-center justify-center">
                <div className="absolute inset-0 opacity-20 bg-[repeating-linear-gradient(-45deg,transparent,transparent_10px,rgba(255,255,255,0.1)_10px,rgba(255,255,255,0.1)_20px)]" />
                <span className="text-gray-500 font-medium z-10">Borescope Feed 2</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Sidebar (RUL & Action) */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          {/* RUL Card */}
          <div className="card p-6 flex flex-col items-center text-center">
            <h3 className="font-heading font-bold text-gray-400 w-full text-left mb-6">Remaining Useful Life (RUL)</h3>
            <div className="relative w-48 h-48 mb-4">
              <svg className="w-full h-full -rotate-90">
                <circle cx="96" cy="96" r="80" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
                <motion.circle 
                  cx="96" cy="96" r="80" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="12" 
                  strokeLinecap="round"
                  strokeDasharray="502" 
                  initial={{ strokeDashoffset: 502 }}
                  animate={{ strokeDashoffset: 502 - (502 * (aircraft.healthScore / 100)) }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className={statusTextColor} 
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-heading font-bold">{Math.floor(aircraft.healthScore * 0.4)}</span>
                <span className="text-sm text-gray-400 uppercase tracking-wider mt-1">Cycles</span>
              </div>
            </div>
            <p className="text-sm text-gray-400">LSTM prediction based on wear rates</p>
          </div>

          {/* Anomalies */}
          <div className="card p-6">
            <h3 className="font-heading font-bold mb-4 flex items-center">
              <AlertCircle className="w-4 h-4 mr-2" /> Recent Events
            </h3>
            <div className="space-y-3">
              {aircraftAlerts.length > 0 ? aircraftAlerts.map(alert => (
                <div key={alert.id} className="bg-navy p-3 rounded-lg border border-white/5 text-sm">
                  <div className="flex justify-between items-start mb-1">
                    <span className={clsx(
                      "text-[10px] uppercase tracking-wide font-bold px-2 py-0.5 rounded",
                      alert.severity === 'Critical' ? "bg-status-critical/20 text-status-critical" :
                      alert.severity === 'Warning' ? "bg-status-warning/20 text-status-warning" :
                      "bg-blue-500/20 text-blue-400"
                    )}>
                      {alert.severity}
                    </span>
                    <span className="text-gray-500 text-xs">
                      {new Date(alert.timeDetected).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-gray-300 mt-2 line-clamp-2">{alert.description}</p>
                </div>
              )) : (
                <p className="text-gray-500 text-sm">No recent anomalies detected.</p>
              )}
            </div>
          </div>

          {/* Recommendation */}
          <div className={clsx("card p-6 border-l-4", aircraft.status === 'Critical' ? 'border-l-status-critical' : 'border-l-accent')}>
            <h3 className="font-heading font-bold mb-4 flex items-center">
              <Wrench className="w-4 h-4 mr-2" /> Prescriptive Action
            </h3>
            {aircraft.status === 'Critical' ? (
              <>
                <p className="text-lg font-bold text-white mb-2">Replace LH Fuel Pump</p>
                <div className="flex items-center text-sm text-gray-400 mb-6">
                  <div className="w-1.5 h-1.5 rounded-full bg-status-healthy mr-2" />
                  AI Confidence: 94%
                </div>
                <div className="bg-navy rounded-lg p-3 text-sm mb-6 space-y-1">
                  <div className="flex justify-between"><span className="text-gray-500">Parts</span><span className="font-medium text-white">P/N 1094-B</span></div>
                  <div className="flex justify-between"><span className="text-gray-500">Est. Time</span><span className="font-medium text-white">4.5 Hrs</span></div>
                </div>
                <button 
                  onClick={handleGenerateWorkOrder}
                  className="w-full bg-accent hover:bg-accent/90 text-navy font-bold py-3 rounded-lg transition-colors"
                >
                  Generate Work Order
                </button>
              </>
            ) : (
              <>
                <p className="text-lg font-bold text-white mb-2">Continue Normal Operations</p>
                <p className="text-sm text-gray-400 mb-6">No immediate maintenance action required. System is monitoring mild degradation.</p>
                <button className="w-full bg-white/10 hover:bg-white/20 text-white font-medium py-3 rounded-lg transition-colors">
                  Acknowledge Status
                </button>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Activity, Battery, Wrench } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { clsx } from 'clsx';

// Simple mock sparkline data
const sparklineData = Array.from({ length: 20 }, (_, i) => ({ val: 50 + Math.random() * 20 - i * 1.5 }));

type ComponentStatus = 'Healthy' | 'Watch' | 'Critical';

interface HotspotProps {
  x: string;
  y: string;
  status: ComponentStatus;
  label: string;
  onClick: () => void;
}

const statusColors = {
  Healthy: 'bg-status-healthy',
  Watch: 'bg-status-warning',
  Critical: 'bg-status-critical',
};

const Hotspot = ({ x, y, status, label, onClick }: HotspotProps) => (
  <div 
    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-10"
    style={{ left: x, top: y }}
    onClick={onClick}
  >
    <div className={clsx("absolute inset-0 rounded-full animate-ping opacity-75", statusColors[status])} />
    <div className={clsx("relative w-6 h-6 rounded-full border-2 border-white flex items-center justify-center transition-transform group-hover:scale-125", statusColors[status])}>
      <span className="sr-only">{label}</span>
    </div>
    <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-navy-panel px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-white/10 shadow-lg">
      {label}
    </div>
  </div>
);

export const DigitalTwin = () => {
  const [isPredicted, setIsPredicted] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);

  const components = [
    { id: 'eng1', label: 'Engine LH', x: '35%', y: '45%', current: 'Healthy' as ComponentStatus, predicted: 'Watch' as ComponentStatus },
    { id: 'eng2', label: 'Engine RH', x: '65%', y: '45%', current: 'Watch' as ComponentStatus, predicted: 'Critical' as ComponentStatus },
    { id: 'apu', label: 'APU', x: '50%', y: '90%', current: 'Healthy' as ComponentStatus, predicted: 'Healthy' as ComponentStatus },
    { id: 'ldg', label: 'Landing Gear Main', x: '50%', y: '60%', current: 'Healthy' as ComponentStatus, predicted: 'Watch' as ComponentStatus },
    { id: 'av', label: 'Avionics (Nose)', x: '50%', y: '15%', current: 'Healthy' as ComponentStatus, predicted: 'Healthy' as ComponentStatus },
  ];

  const activeStatus = (comp: any): ComponentStatus => isPredicted ? comp.predicted : comp.current;

  return (
    <div className="p-8 max-w-7xl mx-auto h-[calc(100vh-4rem)] flex flex-col relative overflow-hidden">
      <header className="mb-6 flex justify-between items-end z-20">
        <div>
          <h1 className="text-3xl font-heading font-bold mb-2">Digital Twin: AC-102</h1>
          <p className="text-gray-400">Interactive telemetry mapping</p>
        </div>
        <div className="flex items-center space-x-4 bg-navy-panel p-1 rounded-lg border border-white/10">
          <button
            onClick={() => setIsPredicted(false)}
            className={clsx("px-4 py-2 rounded-md text-sm font-medium transition-colors", !isPredicted ? "bg-accent text-navy" : "text-gray-400 hover:text-white")}
          >
            Current State
          </button>
          <button
            onClick={() => setIsPredicted(true)}
            className={clsx("px-4 py-2 rounded-md text-sm font-medium transition-colors", isPredicted ? "bg-accent text-navy" : "text-gray-400 hover:text-white")}
          >
            Predicted (30 Days)
          </button>
        </div>
      </header>

      <div className="flex-1 relative flex items-center justify-center card bg-navy/30 overflow-hidden">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />
        
        {/* Simple Airplane SVG Silhouette */}
        <div className="relative w-full max-w-lg aspect-[3/4] opacity-80 pointer-events-none">
          <svg viewBox="0 0 300 400" className="w-full h-full drop-shadow-2xl">
            {/* Fuselage */}
            <path d="M150 20 C130 20, 120 60, 120 150 L120 320 C120 380, 140 390, 150 390 C160 390, 180 380, 180 320 L180 150 C180 60, 170 20, 150 20 Z" fill="#13315C" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
            {/* Wings */}
            <path d="M120 180 L20 250 L20 270 L120 230 Z" fill="#13315C" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
            <path d="M180 180 L280 250 L280 270 L180 230 Z" fill="#13315C" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
            {/* Tail */}
            <path d="M140 340 L90 370 L90 380 L140 360 Z" fill="#13315C" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
            <path d="M160 340 L210 370 L210 380 L160 360 Z" fill="#13315C" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
            <path d="M145 320 L155 320 L155 395 L145 395 Z" fill="#13315C" />
            {/* Engines */}
            <rect x="70" y="210" width="20" height="40" rx="10" fill="#0B2545" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
            <rect x="210" y="210" width="20" height="40" rx="10" fill="#0B2545" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
          </svg>

          {/* Hotspots */}
          <div className="absolute inset-0 pointer-events-auto">
            {components.map(comp => (
              <Hotspot
                key={comp.id}
                x={comp.x}
                y={comp.y}
                label={comp.label}
                status={activeStatus(comp)}
                onClick={() => setSelectedComponent(comp.id)}
              />
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="absolute bottom-6 left-6 card p-4 flex items-center space-x-6 z-20">
          <span className="text-sm font-medium text-gray-400 mr-2">Status:</span>
          {['Healthy', 'Watch', 'Critical'].map(status => (
            <div key={status} className="flex items-center text-sm">
              <div className={clsx("w-3 h-3 rounded-full mr-2", statusColors[status as ComponentStatus])} />
              {status}
            </div>
          ))}
        </div>

        {/* Component Detail Side Panel */}
        <AnimatePresence>
          {selectedComponent && (
            <motion.div 
              initial={{ x: 400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 400, opacity: 0 }}
              className="absolute right-0 top-0 bottom-0 w-80 bg-navy-panel border-l border-white/10 shadow-2xl p-6 z-30 flex flex-col"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-heading font-bold text-xl">
                  {components.find(c => c.id === selectedComponent)?.label}
                </h3>
                <button 
                  onClick={() => setSelectedComponent(null)}
                  className="text-gray-400 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-6 flex-1">
                <div className="bg-navy p-4 rounded-lg border border-white/5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-400">Current Health</span>
                    <span className={clsx(
                      "px-2 py-0.5 rounded text-xs font-bold", 
                      statusColors[activeStatus(components.find(c => c.id === selectedComponent)!)]
                    )}>
                      {activeStatus(components.find(c => c.id === selectedComponent)!)}
                    </span>
                  </div>
                  <div className="text-2xl font-bold font-heading">
                    {activeStatus(components.find(c => c.id === selectedComponent)!) === 'Critical' ? '42%' : '88%'}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-400 flex items-center mb-3">
                    <Activity size={16} className="mr-2 text-accent" /> Sensor Trend (24h)
                  </h4>
                  <div className="h-24 bg-navy rounded-lg p-2 border border-white/5">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={sparklineData}>
                        <Line type="monotone" dataKey="val" stroke="#FF8C42" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-navy p-4 rounded-lg border border-white/5">
                  <h4 className="text-sm font-medium text-gray-400 flex items-center mb-2">
                    <Battery size={16} className="mr-2 text-[#3B82F6]" /> RUL Prediction
                  </h4>
                  <div className="text-xl font-bold">
                    {activeStatus(components.find(c => c.id === selectedComponent)!) === 'Critical' ? '3 Cycles' : '450 Cycles'}
                  </div>
                </div>
              </div>
              
              <button 
                className="w-full bg-accent hover:bg-accent/90 text-navy font-bold py-3 rounded-lg transition-colors flex justify-center items-center mt-4"
              >
                <Wrench size={18} className="mr-2" /> Inspect Details
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

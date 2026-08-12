import { motion } from 'framer-motion';
import { 
  Wifi, 
  Cpu, 
  BrainCircuit, 
  LineChart, 
  Layers, 
  Activity, 
  Zap,
  HardDrive,
  Eye,
  ShieldAlert,
  MessageSquare
} from 'lucide-react';

export const Architecture = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12">
      <header className="mb-8">
        <h1 className="text-3xl font-heading font-bold mb-2">System Architecture</h1>
        <p className="text-gray-400">How AEGIS processes telemetry from edge to cloud</p>
      </header>

      {/* Data Flow Diagram */}
      <section>
        <h2 className="text-xl font-heading font-bold mb-6">Data Flow</h2>
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 overflow-x-auto pb-4">
          
          <div className="card p-6 flex flex-col items-center min-w-[150px] shrink-0">
            <Wifi className="w-8 h-8 text-blue-400 mb-3" />
            <div className="font-bold text-center">Aircraft Sensors</div>
            <div className="text-xs text-gray-400 mt-1 text-center">High-freq Telemetry</div>
          </div>
          
          <div className="hidden lg:block text-gray-500">→</div>
          <div className="lg:hidden text-gray-500">↓</div>

          <div className="card p-6 flex flex-col items-center min-w-[150px] shrink-0 bg-accent/10 border-accent/30">
            <Cpu className="w-8 h-8 text-accent mb-3" />
            <div className="font-bold text-center text-accent">Edge AI Node</div>
            <div className="text-xs text-gray-400 mt-1 text-center">Jetson / Pi 5</div>
          </div>

          <div className="hidden lg:block text-gray-500">→</div>
          <div className="lg:hidden text-gray-500">↓</div>

          <div className="card p-6 flex flex-col items-center min-w-[150px] shrink-0">
            <BrainCircuit className="w-8 h-8 text-purple-400 mb-3" />
            <div className="font-bold text-center">ML Models</div>
            <div className="text-xs text-gray-400 mt-1 text-center">Inference Engine</div>
          </div>

          <div className="hidden lg:block text-gray-500">→</div>
          <div className="lg:hidden text-gray-500">↓</div>

          <div className="card p-6 flex flex-col items-center min-w-[150px] shrink-0">
            <LineChart className="w-8 h-8 text-status-healthy mb-3" />
            <div className="font-bold text-center">Prediction</div>
            <div className="text-xs text-gray-400 mt-1 text-center">Summarized Insights</div>
          </div>

          <div className="hidden lg:block text-gray-500">→</div>
          <div className="lg:hidden text-gray-500">↓</div>

          <div className="card p-6 flex flex-col items-center min-w-[150px] shrink-0 border-white/20">
            <Layers className="w-8 h-8 text-white mb-3" />
            <div className="font-bold text-center">Cloud Dashboard</div>
            <div className="text-xs text-gray-400 mt-1 text-center">Web Application</div>
          </div>
        </div>
      </section>

      {/* AI Models */}
      <section>
        <h2 className="text-xl font-heading font-bold mb-6">Onboard AI Models</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card p-6 border-t-4 border-t-accent">
            <Activity className="w-6 h-6 text-accent mb-4" />
            <h3 className="font-bold text-lg mb-2">LSTM</h3>
            <p className="text-sm text-gray-400">Predicts Remaining Useful Life (RUL) by analyzing time-series degradation patterns.</p>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-6 border-t-4 border-t-blue-500">
            <Eye className="w-6 h-6 text-blue-500 mb-4" />
            <h3 className="font-bold text-lg mb-2">YOLOv11</h3>
            <p className="text-sm text-gray-400">Real-time computer vision for visual defect detection from borescope and external cameras.</p>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card p-6 border-t-4 border-t-status-critical">
            <ShieldAlert className="w-6 h-6 text-status-critical mb-4" />
            <h3 className="font-bold text-lg mb-2">Isolation Forest + XGBoost</h3>
            <p className="text-sm text-gray-400">Ensemble approach for multi-variate anomaly detection and failure classification.</p>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card p-6 border-t-4 border-t-purple-500">
            <MessageSquare className="w-6 h-6 text-purple-500 mb-4" />
            <h3 className="font-bold text-lg mb-2">Generative AI</h3>
            <p className="text-sm text-gray-400">Translates complex model outputs into prescriptive maintenance reports and chat.</p>
          </motion.div>
        </div>
      </section>

      {/* Why Edge AI */}
      <section>
        <h2 className="text-xl font-heading font-bold mb-6">Why Edge AI?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          <div className="bg-navy p-5 rounded-lg border border-white/5 flex flex-col items-center text-center">
            <Zap className="w-6 h-6 text-status-warning mb-3" />
            <h4 className="font-bold mb-2">Low Latency</h4>
            <p className="text-xs text-gray-400">Millisecond response times for critical in-flight anomalies.</p>
          </div>
          
          <div className="bg-navy p-5 rounded-lg border border-white/5 flex flex-col items-center text-center">
            <HardDrive className="w-6 h-6 text-gray-300 mb-3" />
            <h4 className="font-bold mb-2">Offline Inference</h4>
            <p className="text-xs text-gray-400">Models run continuously even without air-to-ground connectivity.</p>
          </div>
          
          <div className="bg-navy p-5 rounded-lg border border-white/5 flex flex-col items-center text-center">
            <Wifi className="w-6 h-6 text-blue-400 mb-3" />
            <h4 className="font-bold mb-2">Bandwidth Efficiency</h4>
            <p className="text-xs text-gray-400">Only sends kilobytes of summarized insights, not gigabytes of raw data.</p>
          </div>
          
          <div className="bg-navy p-5 rounded-lg border border-white/5 flex flex-col items-center text-center">
            <ShieldAlert className="w-6 h-6 text-status-healthy mb-3" />
            <h4 className="font-bold mb-2">Resilience</h4>
            <p className="text-xs text-gray-400">Distributed architecture prevents single points of failure.</p>
          </div>
          
          <div className="bg-navy p-5 rounded-lg border border-white/5 flex flex-col items-center text-center">
            <BrainCircuit className="w-6 h-6 text-purple-400 mb-3" />
            <h4 className="font-bold mb-2">Data Privacy</h4>
            <p className="text-xs text-gray-400">Sensitive telemetry never leaves the aircraft in raw form.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

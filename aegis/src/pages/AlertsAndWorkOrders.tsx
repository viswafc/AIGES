import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { alertsList, type Alert } from '../data/mockData';
import { ChevronDown, ChevronRight, FileText, X, CheckCircle2 } from 'lucide-react';
import { clsx } from 'clsx';

const severityColors = {
  Critical: 'bg-status-critical/20 text-status-critical border-status-critical',
  Warning: 'bg-status-warning/20 text-status-warning border-status-warning',
  Info: 'bg-blue-500/20 text-blue-400 border-blue-500',
};

export const AlertsAndWorkOrders = () => {
  const [filter, setFilter] = useState<'All' | 'Critical' | 'Warning' | 'Info'>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [selectedWO, setSelectedWO] = useState<Alert | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const filteredAlerts = alertsList.filter(a => filter === 'All' ? true : a.severity === filter);

  const handleCreateWO = (alert: Alert) => {
    setSelectedWO(alert);
  };

  const submitWO = () => {
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setSelectedWO(null);
    }, 2000);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-heading font-bold mb-2">Alerts & Work Orders</h1>
        <p className="text-gray-400">Prioritized maintenance tasks and AI insights</p>
      </header>

      {/* Filters */}
      <div className="flex space-x-2 mb-6 border-b border-white/10 pb-4">
        {['All', 'Critical', 'Warning', 'Info'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={clsx(
              "px-4 py-2 rounded-full text-sm font-medium transition-colors",
              filter === f 
                ? "bg-accent text-navy" 
                : "bg-navy-panel border border-white/10 text-gray-400 hover:text-white hover:bg-white/5"
            )}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.map(alert => {
          const isExpanded = expandedId === alert.id;
          return (
            <div key={alert.id} className="card overflow-hidden">
              <div 
                className="p-4 flex items-center cursor-pointer hover:bg-white/5 transition-colors"
                onClick={() => setExpandedId(isExpanded ? null : alert.id)}
              >
                <div className="mr-4">
                  {isExpanded ? <ChevronDown size={20} className="text-gray-400" /> : <ChevronRight size={20} className="text-gray-400" />}
                </div>
                
                <div className="flex-1 grid grid-cols-1 md:grid-cols-6 gap-4 items-center">
                  <div className="md:col-span-1">
                    <span className={clsx("px-2.5 py-1 rounded-sm text-xs font-bold uppercase tracking-wide border", severityColors[alert.severity])}>
                      {alert.severity}
                    </span>
                  </div>
                  <div className="font-bold text-lg md:col-span-1">{alert.tailNumber}</div>
                  <div className="text-gray-300 md:col-span-1">{alert.component}</div>
                  <div className="text-gray-400 text-sm truncate md:col-span-2">{alert.description}</div>
                  <div className="text-right text-sm text-gray-500 md:col-span-1 flex items-center justify-end">
                    <span className="mr-3 font-medium text-white">{alert.confidence}% Conf</span>
                    {new Date(alert.timeDetected).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </div>
                </div>
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-white/5 bg-navy/50 overflow-hidden"
                  >
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-accent font-medium mb-2">AI Reasoning & Evidence</h4>
                        <p className="text-sm text-gray-300 mb-4 bg-navy-panel p-3 rounded border border-white/5">
                          Ensemble model (Isolation Forest + XGBoost) detected anomaly. 
                          Vibration signatures indicate progressive bearing wear exceeding baseline by 2.4 standard deviations. 
                          Corroborated by subtle EGT increase.
                        </p>
                        <h4 className="text-accent font-medium mb-2">Recommended Action</h4>
                        <p className="text-sm text-gray-300 bg-navy-panel p-3 rounded border border-white/5 border-l-4 border-l-accent">
                          {alert.recommendation}
                        </p>
                      </div>
                      <div className="flex flex-col justify-end items-end space-y-4">
                        <div className="text-right">
                          <div className="text-sm text-gray-400 mb-1">Status</div>
                          <div className="font-bold">{alert.status}</div>
                        </div>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleCreateWO(alert); }}
                          className="bg-accent hover:bg-accent/90 text-navy font-bold px-6 py-3 rounded-lg flex items-center transition-colors"
                        >
                          <FileText size={18} className="mr-2" />
                          Create Work Order
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Work Order Modal */}
      <AnimatePresence>
        {selectedWO && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-navy-panel border border-white/10 rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden"
            >
              <div className="flex justify-between items-center p-6 border-b border-white/10 bg-navy">
                <h2 className="text-xl font-heading font-bold flex items-center">
                  <FileText className="mr-2 text-accent" /> Draft Work Order
                </h2>
                <button onClick={() => !showSuccess && setSelectedWO(null)} className="text-gray-400 hover:text-white">
                  <X size={20} />
                </button>
              </div>
              
              {showSuccess ? (
                <div className="p-12 flex flex-col items-center justify-center text-center">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-status-healthy mb-4">
                    <CheckCircle2 size={64} />
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-2">WO-{Math.floor(Math.random() * 90000) + 10000} Created</h3>
                  <p className="text-gray-400">Technician has been assigned and notified.</p>
                </div>
              ) : (
                <div className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <label className="text-gray-500 block mb-1">Aircraft Tail</label>
                      <div className="bg-navy p-2 rounded border border-white/5 font-mono">{selectedWO.tailNumber}</div>
                    </div>
                    <div>
                      <label className="text-gray-500 block mb-1">Component</label>
                      <div className="bg-navy p-2 rounded border border-white/5">{selectedWO.component}</div>
                    </div>
                    <div>
                      <label className="text-gray-500 block mb-1">Priority</label>
                      <div className="bg-navy p-2 rounded border border-white/5">{selectedWO.severity === 'Critical' ? 'High' : 'Normal'}</div>
                    </div>
                    <div>
                      <label className="text-gray-500 block mb-1">Est. Labor Hours</label>
                      <div className="bg-navy p-2 rounded border border-white/5">4.5 Hrs</div>
                    </div>
                  </div>

                  <div>
                    <label className="text-gray-500 block mb-1 text-sm">Action Required</label>
                    <textarea 
                      className="w-full bg-navy border border-white/10 rounded p-3 text-sm focus:outline-none focus:border-accent text-white"
                      rows={3}
                      defaultValue={selectedWO.recommendation}
                    />
                  </div>

                  <div>
                    <label className="text-gray-500 block mb-1 text-sm">Parts List</label>
                    <div className="bg-navy border border-white/10 rounded p-3 text-sm text-gray-300 font-mono">
                      1x P/N 1094-B (Bearing Assy)<br/>
                      2x P/N O-RING-22
                    </div>
                  </div>

                  <div className="flex justify-end space-x-4 pt-4 border-t border-white/10">
                    <button 
                      onClick={() => setSelectedWO(null)}
                      className="px-6 py-2 rounded-lg font-medium text-gray-300 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={submitWO}
                      className="bg-accent hover:bg-accent/90 text-navy font-bold px-8 py-2 rounded-lg transition-colors"
                    >
                      Submit Order
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

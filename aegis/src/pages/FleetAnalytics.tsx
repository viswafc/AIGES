import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const savingsData = [
  { month: 'Jan', actual: 400, predicted: 650 },
  { month: 'Feb', actual: 420, predicted: 680 },
  { month: 'Mar', actual: 380, predicted: 720 },
  { month: 'Apr', actual: 390, predicted: 750 },
  { month: 'May', actual: 350, predicted: 790 },
  { month: 'Jun', actual: 360, predicted: 820 },
];

const aogData = [
  { month: 'Jan', prevented: 2 },
  { month: 'Feb', prevented: 3 },
  { month: 'Mar', prevented: 1 },
  { month: 'Apr', prevented: 4 },
  { month: 'May', prevented: 5 },
  { month: 'Jun', prevented: 4 },
];

const healthTrendData = [
  { month: 'Jan', score: 82 },
  { month: 'Feb', score: 84 },
  { month: 'Mar', score: 87 },
  { month: 'Apr', score: 86 },
  { month: 'May', score: 90 },
  { month: 'Jun', score: 92 },
];

const failureTypesData = [
  { name: 'Bearing Wear', value: 45 },
  { name: 'Seal Leaks', value: 25 },
  { name: 'Sensor Faults', value: 15 },
  { name: 'Actuator Binding', value: 10 },
  { name: 'Other', value: 5 },
];

const COLORS = ['#FF8C42', '#3B82F6', '#2ECC71', '#FFC94D', '#8DA9C4'];

export const FleetAnalytics = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-heading font-bold mb-2">Fleet Analytics</h1>
        <p className="text-gray-400">High-level trends and ROI metrics</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Cost Savings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
          <h3 className="font-heading font-bold mb-6 text-lg">Maintenance Spend ($K)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={savingsData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="#8DA9C4" fontSize={12} />
                <YAxis stroke="#8DA9C4" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#13315C', borderColor: 'rgba(255,255,255,0.1)' }} />
                <Legend />
                <Line type="monotone" dataKey="actual" name="Actual Spend (AEGIS)" stroke="#2ECC71" strokeWidth={3} />
                <Line type="monotone" dataKey="predicted" name="Projected Spend (Legacy)" stroke="#FF4D4F" strokeDasharray="5 5" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* AOG Prevented */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-6">
          <h3 className="font-heading font-bold mb-6 text-lg">AOG Events Prevented</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={aogData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="month" stroke="#8DA9C4" fontSize={12} />
                <YAxis stroke="#8DA9C4" fontSize={12} />
                <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#13315C', borderColor: 'rgba(255,255,255,0.1)' }} />
                <Bar dataKey="prevented" name="Events Prevented" fill="#FF8C42" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Health Trend */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card p-6">
          <h3 className="font-heading font-bold mb-6 text-lg">Average Fleet Health Score</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={healthTrendData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="#8DA9C4" fontSize={12} />
                <YAxis domain={[70, 100]} stroke="#8DA9C4" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#13315C', borderColor: 'rgba(255,255,255,0.1)' }} />
                <Area type="monotone" dataKey="score" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Failure Breakdown */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card p-6">
          <h3 className="font-heading font-bold mb-6 text-lg">Detected Anomaly Breakdown</h3>
          <div className="h-64 flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={failureTypesData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {failureTypesData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#13315C', borderColor: 'rgba(255,255,255,0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

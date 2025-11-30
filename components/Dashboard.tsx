import React from 'react';
import GlassCard from './GlassCard';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { DollarSign, Package, AlertTriangle, TrendingUp } from 'lucide-react';

const data = [
  { name: 'Jan', sales: 4000, profit: 2400 },
  { name: 'Feb', sales: 3000, profit: 1398 },
  { name: 'Mar', sales: 2000, profit: 9800 },
  { name: 'Apr', sales: 2780, profit: 3908 },
  { name: 'May', sales: 1890, profit: 4800 },
  { name: 'Jun', sales: 2390, profit: 3800 },
  { name: 'Jul', sales: 3490, profit: 4300 },
];

const inventoryData = [
  { name: 'Raw Mat', value: 400 },
  { name: 'WIP', value: 300 },
  { name: 'Finished', value: 500 },
  { name: 'Returns', value: 100 },
];

const KPICard = ({ title, value, change, icon: Icon, color }: { title: string, value: string, change: string, icon: any, color: 'cyan' | 'purple' | 'pink' | 'green' }) => (
  <GlassCard className="flex items-center justify-between" neonColor={color}>
    <div>
      <p className="text-gray-400 text-xs font-mono uppercase tracking-widest mb-1">{title}</p>
      <h4 className="text-3xl font-bold text-white font-mono">{value}</h4>
      <span className="text-sm text-green-400 font-mono mt-1 block">{change} vs last month</span>
    </div>
    <div className={`p-3 rounded-xl bg-${color}-500/20 text-${color}-400`}>
      <Icon size={24} />
    </div>
  </GlassCard>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard title="Total Revenue" value="IDR 1.2B" change="+12.5%" icon={DollarSign} color="cyan" />
        <KPICard title="Active Orders" value="142" change="+3.2%" icon={Package} color="purple" />
        <KPICard title="Low Stock Alerts" value="5" change="-2" icon={AlertTriangle} color="pink" />
        <KPICard title="Net Profit" value="IDR 340M" change="+8.1%" icon={TrendingUp} color="green" />
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 min-h-[400px]" title="Revenue Analytics" neonColor="cyan">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#64748b'}} />
              <YAxis stroke="#64748b" tick={{fill: '#64748b'}} />
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.8)', borderColor: '#334155', borderRadius: '8px', backdropFilter: 'blur(4px)' }} 
                itemStyle={{ color: '#e2e8f0' }}
              />
              <Area type="monotone" dataKey="sales" stroke="#06b6d4" fillOpacity={1} fill="url(#colorSales)" strokeWidth={2} />
              <Area type="monotone" dataKey="profit" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorProfit)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard className="min-h-[400px]" title="Inventory Distribution" neonColor="purple">
           <ResponsiveContainer width="100%" height="100%">
            <BarChart data={inventoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} />
              <Tooltip 
                cursor={{fill: 'rgba(255,255,255,0.05)'}}
                contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.8)', borderColor: '#334155' }} 
              />
              <Bar dataKey="value" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Activity Feed */}
      <GlassCard title="Real-time System Activity">
        <div className="space-y-4">
          {[
            { time: '10:42 AM', user: 'Warehouse Bot', action: 'Completed picking for DO-8821', type: 'info' },
            { time: '10:38 AM', user: 'Finance Manager', action: 'Approved Purchase Order PO-991', type: 'success' },
            { time: '10:15 AM', user: 'System', action: 'Stock Alert: Quantum Processor X1 below threshold', type: 'warning' },
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors border-b border-white/5 last:border-0">
              <span className="text-xs font-mono text-gray-500 mt-1">{item.time}</span>
              <div className="flex-1">
                <p className="text-sm text-gray-300">
                  <span className="text-cyan-400 font-semibold">{item.user}</span> {item.action}
                </p>
              </div>
              <div className={`w-2 h-2 rounded-full mt-2 ${
                item.type === 'info' ? 'bg-blue-500' : 
                item.type === 'success' ? 'bg-green-500' : 'bg-red-500'
              } shadow-[0_0_8px_currentColor]`} />
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default Dashboard;
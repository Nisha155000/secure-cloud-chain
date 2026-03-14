import React from 'react';
import { 
  Users, 
  FileText, 
  ShieldCheck, 
  Globe, 
  TrendingUp, 
  IndianRupee, // Changed from DollarSign
  Clock, 
  Database 
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// Mock data updated for Davanagere GMU Nodes
const storageData = [
  { name: 'Hot', value: 312, color: '#ef4444' },
  { name: 'Warm', value: 428, color: '#f59e0b' },
  { name: 'Cold', value: 507, color: '#06b6d4' },
];

const activityData = [
  { name: 'Oct', backups: 145 },
  { name: 'Nov', backups: 180 },
  { name: 'Dec', backups: 160 },
  { name: 'Jan', backups: 210 },
  { name: 'Feb', backups: 225 },
  { name: 'Mar', backups: 110 },
];

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6 bg-[#020617] text-slate-200 min-h-screen">
      <header>
        <h1 className="text-2xl font-bold">GMU Command Center</h1>
        <p className="text-sm text-slate-400">Real-time monitoring & analytics — Davanagere, KA</p>
      </header>

      {/* Metric Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Users */}
        <div className="bg-[#0f172a] border border-slate-800 p-5 rounded-xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">Total Users</p>
              <h2 className="text-2xl font-bold mt-1">156</h2>
              <p className="text-xs text-emerald-500 mt-1 flex items-center gap-1">
                <TrendingUp size={12} /> 12% this month
              </p>
            </div>
            <div className="p-2 bg-slate-800/50 rounded-lg"><Users size={20} className="text-slate-400" /></div>
          </div>
        </div>

        {/* Monthly Cost in Rupees */}
        <div className="bg-[#0f172a] border border-slate-800 p-5 rounded-xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">Monthly Cost</p>
              <h2 className="text-2xl font-bold mt-1">₹3,52,750</h2>
              <p className="text-xs text-rose-500 mt-1 flex items-center gap-1">
                <TrendingUp size={12} className="rotate-180" /> 5% vs last month
              </p>
            </div>
            <div className="p-2 bg-slate-800/50 rounded-lg"><IndianRupee size={20} className="text-cyan-500" /></div>
          </div>
        </div>

        {/* Local Recovery Performance */}
        <div className="bg-[#0f172a] border border-slate-800 p-5 rounded-xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">Avg Recovery</p>
              <h2 className="text-2xl font-bold mt-1">0.8s</h2>
              <p className="text-xs text-slate-400 mt-1">GMU Local Network</p>
            </div>
            <div className="p-2 bg-slate-800/50 rounded-lg"><Clock size={20} className="text-cyan-500" /></div>
          </div>
        </div>

        {/* Storage Across GMU Nodes */}
        <div className="bg-[#0f172a] border border-slate-800 p-5 rounded-xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold text-slate-500 tracking-wider uppercase">Storage</p>
              <h2 className="text-2xl font-bold mt-1">2.84 TB</h2>
              <p className="text-xs text-slate-400 mt-1">Across 3 GMU-DVG nodes</p>
            </div>
            <div className="p-2 bg-slate-800/50 rounded-lg"><Database size={20} className="text-cyan-500" /></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Distribution Chart */}
        <div className="bg-[#0f172a] border border-slate-800 p-6 rounded-xl">
          <h3 className="text-sm font-bold mb-6">Storage Tier Distribution</h3>
          <div className="h-[250px] flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={storageData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {storageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 ml-4">
              {storageData.map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-xs">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-400">{item.name}</span>
                  <span className="font-bold">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Activity Trend */}
        <div className="bg-[#0f172a] border border-slate-800 p-6 rounded-xl">
          <h3 className="text-sm font-bold mb-6">Backup Activity Trend (DVG)</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" fontSize={10} axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#1e293b'}} contentStyle={{backgroundColor: '#0f172a', border: '1px solid #334155'}} />
                <Bar dataKey="backups" fill="#06b6d4" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Local Node Status Footer */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[#0f172a] border border-slate-800 p-6 rounded-xl">
          <h3 className="text-sm font-bold mb-4">Cost by Tier (Monthly)</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm border-b border-slate-800 pb-2">
              <span className="text-slate-400 font-mono">HOT_STORAGE_DVG</span>
              <span className="font-bold">₹1,74,300/mo</span>
            </div>
            <div className="flex justify-between items-center text-sm border-b border-slate-800 pb-2">
              <span className="text-slate-400 font-mono">WARM_STORAGE_DVG</span>
              <span className="font-bold">₹1,03,750/mo</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400 font-mono">COLD_STORAGE_DVG</span>
              <span className="font-bold">₹74,700/mo</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
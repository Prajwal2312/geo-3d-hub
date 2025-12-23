import React from 'react';
import { UserRole } from '../types';
import { 
  Briefcase, 
  IndianRupee, 
  Clock, 
  AlertTriangle, 
  TrendingUp, 
  CheckCircle 
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface DashboardProps {
  role: UserRole;
}

const Dashboard: React.FC<DashboardProps> = ({ role }) => {
  const stats = [
    { label: 'Active Projects', value: '12', icon: Briefcase, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Total Budget', value: '₹2.4 Cr', icon: IndianRupee, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Avg. Timeline', value: '14 Wks', icon: Clock, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Pending Alerts', value: '3', icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-100' },
  ];

  const data = [
    { name: 'Jan', value: 400 },
    { name: 'Feb', value: 300 },
    { name: 'Mar', value: 600 },
    { name: 'Apr', value: 800 },
    { name: 'May', value: 500 },
    { name: 'Jun', value: 900 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-bold text-slate-900">Welcome back, {role}</h1>
           <p className="text-slate-500">Here's what's happening in your workspace today.</p>
        </div>
        <div className="flex items-center gap-3">
           <button className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 transition">
             Download Report
           </button>
           <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition shadow-sm">
             + New Project
           </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bg}`}>
                <stat.icon size={24} className={stat.color} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs text-slate-400">
               <TrendingUp size={14} className="mr-1 text-green-500" />
               <span className="text-green-500 font-medium mr-1">+4.5%</span>
               <span>from last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
             <h3 className="font-semibold text-slate-800">Project Velocity</h3>
             <select className="text-sm border-none bg-slate-50 text-slate-500 rounded-lg px-2 py-1 focus:ring-0 cursor-pointer">
                <option>Last 6 Months</option>
                <option>Last Year</option>
             </select>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity Feed */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
           <h3 className="font-semibold text-slate-800 mb-6">Recent Activity</h3>
           <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-4">
                   <div className="mt-1">
                      <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                         <CheckCircle size={16} className="text-blue-600" />
                      </div>
                   </div>
                   <div>
                      <p className="text-sm font-medium text-slate-800">Phase 2 Completed: Foundation</p>
                      <p className="text-xs text-slate-500 mt-1">Project "Downtown Complex" updated by <span className="text-blue-600 cursor-pointer">Urban 3D Modelers</span></p>
                      <p className="text-xs text-slate-400 mt-2">2 hours ago</p>
                   </div>
                </div>
              ))}
           </div>
           <button className="w-full mt-6 py-2 text-sm text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition">
              View All Activity
           </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Button, Badge } from '../common/UIComponents';
import { PlusCircle, AlertTriangle, Activity, List, ChevronRight, TrendingUp } from 'lucide-react';
// import { RequestStatus } from '../../types';

interface EmployeeDashboardProps {
  onNavigate: (view: string) => void;
}

const EmployeeDashboard: React.FC<EmployeeDashboardProps> = ({ onNavigate }) => {
  const { currentUser, getEmployeeStats, requests } = useApp();
  const stats = getEmployeeStats();

  const recentRequests = requests
    .filter(r => r.reportedByUserId === currentUser.id)
    .slice(0, 5);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
          <p className="text-slate-500 mt-1">Welcome back, <span className="font-semibold text-slate-800">{currentUser.name}</span>. Here's your equipment overview.</p>
        </div>
        <Button onClick={() => onNavigate('create_request')} className="flex items-center gap-2 shadow-lg shadow-violet-500/25">
          <PlusCircle size={18} />
          Create Request
        </Button>
      </div>

      {/* Modern Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Critical */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 p-6 text-white shadow-xl shadow-rose-500/20 transition-transform hover:scale-[1.02]">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/20 blur-2xl"></div>
            <div className="relative z-10 flex justify-between items-start">
                <div>
                    <p className="text-rose-100 font-medium text-sm uppercase tracking-wider">Critical Items</p>
                    <h3 className="text-4xl font-bold mt-2">0</h3>
                </div>
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                    <AlertTriangle className="text-white" size={24} />
                </div>
            </div>
            <div className="mt-4 flex items-center gap-1 text-sm text-rose-100">
                <div className="w-2 h-2 rounded-full bg-rose-200"></div>
                System Healthy
            </div>
        </div>

        {/* Card 2: Active Equipment */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 p-6 text-white shadow-xl shadow-indigo-500/20 transition-transform hover:scale-[1.02]">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/20 blur-2xl"></div>
            <div className="relative z-10 flex justify-between items-start">
                <div>
                    <p className="text-indigo-100 font-medium text-sm uppercase tracking-wider">My Equipment</p>
                    <h3 className="text-4xl font-bold mt-2">{stats.totalEquipment}</h3>
                </div>
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                    <Activity className="text-white" size={24} />
                </div>
            </div>
             <div className="mt-4 flex items-center gap-1 text-sm text-indigo-100">
                <TrendingUp size={14} />
                100% Operational
            </div>
        </div>

        {/* Card 3: Pending Requests */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-6 text-white shadow-xl shadow-emerald-500/20 transition-transform hover:scale-[1.02]">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/20 blur-2xl"></div>
            <div className="relative z-10 flex justify-between items-start">
                <div>
                    <p className="text-emerald-100 font-medium text-sm uppercase tracking-wider">Open Requests</p>
                    <h3 className="text-4xl font-bold mt-2">{stats.inProgress}</h3>
                </div>
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                    <List className="text-white" size={24} />
                </div>
            </div>
            <div className="mt-4 flex items-center gap-1 text-sm text-emerald-100">
                 All on track
            </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <Card className="overflow-hidden border-0 !p-0">
        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-white">
          <h2 className="text-lg font-bold text-slate-800">Recent Requests</h2>
          <button onClick={() => onNavigate('my_requests')} className="text-sm font-semibold text-violet-600 hover:text-violet-700 hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 font-semibold">
                <tr>
                <th className="px-6 py-4 rounded-tl-lg">Subject</th>
                <th className="px-6 py-4">Equipment</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right rounded-tr-lg">Action</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
                {recentRequests.length === 0 ? (
                <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic bg-white">No requests found. Start by creating one!</td>
                </tr>
                ) : (
                recentRequests.map(req => (
                    <tr key={req.id} className="hover:bg-slate-50/80 transition-colors group bg-white">
                    <td className="px-6 py-4 font-semibold text-slate-800 group-hover:text-violet-700 transition-colors">{req.title}</td>
                    <td className="px-6 py-4 text-slate-600">{req.equipmentName}</td>
                    <td className="px-6 py-4 text-slate-500">{new Date(req.dateCreated).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                        <Badge status={req.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                        <button 
                        onClick={() => onNavigate(`request_details:${req.id}`)}
                        className="p-2 rounded-full text-slate-400 hover:text-violet-600 hover:bg-violet-50 transition-all"
                        >
                        <ChevronRight size={18} />
                        </button>
                    </td>
                    </tr>
                ))
                )}
            </tbody>
            </table>
        </div>
      </Card>
    </div>
  );
};

export default EmployeeDashboard;
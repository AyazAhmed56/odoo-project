import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Button, Badge } from '../common/UIComponents';
import { PlusCircle, AlertTriangle, Activity, List, ChevronRight, TrendingUp } from 'lucide-react';
import { RequestStatus } from '../../types';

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
          <h1 className="text-3xl font-bold text-black tracking-tight">Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back, <span className="font-semibold text-black">{currentUser.name}</span>. Here's your equipment overview.</p>
        </div>
        <Button onClick={() => onNavigate('create_request')} className="flex items-center gap-2">
          <PlusCircle size={18} />
          Create Request
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Critical (Keeping Red for Criticality, but styling clean) */}
        <div className="relative overflow-hidden rounded-2xl bg-white p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all group">
            <div className="absolute right-0 top-0 h-24 w-24 bg-red-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-gray-500 font-medium text-sm uppercase tracking-wider">Critical Items</p>
                    <h3 className="text-4xl font-bold mt-2 text-black">0</h3>
                </div>
                <div className="p-3 bg-red-100 rounded-xl text-red-600">
                    <AlertTriangle size={24} />
                </div>
            </div>
            <div className="mt-4 flex items-center gap-1 text-sm text-green-600 font-medium">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                System Healthy
            </div>
        </div>

        {/* Card 2: Active Equipment (Themed Green) */}
        <div className="relative overflow-hidden rounded-2xl bg-[#094715] p-6 text-white shadow-lg transition-transform hover:-translate-y-1">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/20 blur-2xl"></div>
            <div className="relative z-10 flex justify-between items-start">
                <div>
                    <p className="text-green-100 font-medium text-sm uppercase tracking-wider">My Equipment</p>
                    <h3 className="text-4xl font-bold mt-2">{stats.totalEquipment}</h3>
                </div>
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                    <Activity className="text-white" size={24} />
                </div>
            </div>
             <div className="mt-4 flex items-center gap-1 text-sm text-green-100">
                <TrendingUp size={14} />
                100% Operational
            </div>
        </div>

        {/* Card 3: Pending Requests */}
        <div className="relative overflow-hidden rounded-2xl bg-white p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all group">
            <div className="absolute right-0 top-0 h-24 w-24 bg-gray-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-gray-500 font-medium text-sm uppercase tracking-wider">Open Requests</p>
                    <h3 className="text-4xl font-bold mt-2 text-black">{stats.inProgress}</h3>
                </div>
                <div className="p-3 bg-gray-100 rounded-xl text-gray-600">
                    <List size={24} />
                </div>
            </div>
            <div className="mt-4 flex items-center gap-1 text-sm text-gray-500">
                 All on track
            </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <Card className="overflow-hidden border border-gray-200 !p-0">
        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-white">
          <h2 className="text-lg font-bold text-black">Recent Requests</h2>
          <button onClick={() => onNavigate('my_requests')} className="text-sm font-semibold text-[#094715] hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-black">
            <thead className="bg-gray-50 text-gray-500 font-semibold">
                <tr>
                <th className="px-6 py-4">Subject</th>
                <th className="px-6 py-4">Equipment</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
                {recentRequests.length === 0 ? (
                <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-400 italic bg-white">No requests found. Start by creating one!</td>
                </tr>
                ) : (
                recentRequests.map(req => (
                    <tr key={req.id} className="hover:bg-gray-50 transition-colors group bg-white">
                    <td className="px-6 py-4 font-semibold text-black group-hover:text-[#094715] transition-colors">{req.title}</td>
                    <td className="px-6 py-4 text-gray-600">{req.equipmentName}</td>
                    <td className="px-6 py-4 text-gray-500">{new Date(req.dateCreated).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                        <Badge status={req.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                        <button 
                        onClick={() => onNavigate(`request_details:${req.id}`)}
                        className="p-2 rounded-full text-gray-400 hover:text-[#094715] hover:bg-green-50 transition-all"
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
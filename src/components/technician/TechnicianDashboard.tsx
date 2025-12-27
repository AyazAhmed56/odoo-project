import React from 'react';
import { useApp } from '../../context/AppContext';
import { Button, Badge, Card } from '../common/UIComponents';
import { ClipboardList, AlertTriangle, Users, Calendar as CalendarIcon, ArrowRight, Zap } from 'lucide-react';

const TechnicianDashboard: React.FC<{ onNavigate: (view: string) => void }> = ({ onNavigate }) => {
  const { currentUser, getTechnicianStats, getFilteredRequests } = useApp();
  const stats = getTechnicianStats();

  // Get tasks only for this Work Center
  const myTasks = getFilteredRequests()
    .sort((a,b) => new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime());

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-black tracking-tight">Technician Hub</h1>
          <p className="text-gray-500 mt-1">
            Specialization: <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-green-50 text-[#094715] font-bold text-xs uppercase tracking-wide border border-green-100">{currentUser.specialization || 'General'}</span>
          </p>
        </div>
        <div className="flex gap-3">
          <Button onClick={() => onNavigate('board')} variant="secondary" className="flex items-center gap-2">
            <ClipboardList size={16} /> Task Board
          </Button>
          <Button onClick={() => onNavigate('calendar')} variant="outline" className="flex items-center gap-2">
            <CalendarIcon size={16} /> Calendar
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {/* Card 1: Urgent */}
         <div className="relative overflow-hidden rounded-2xl bg-white p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-gray-500 font-medium text-sm uppercase tracking-wider">Assignments</p>
                    <h3 className="text-4xl font-bold mt-2 text-black">{stats.assigned}</h3>
                </div>
                <div className="p-3 bg-red-50 text-red-600 rounded-xl">
                    <AlertTriangle size={24} />
                </div>
            </div>
             <div className="mt-4 flex items-center gap-1 text-sm text-red-600 font-medium">
                Requires Attention
            </div>
        </div>

        {/* Card 2: Active - Themed Green */}
        <div className="relative overflow-hidden rounded-2xl bg-[#094715] p-6 text-white shadow-lg transition-transform hover:-translate-y-1">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/20 blur-2xl"></div>
            <div className="relative z-10 flex justify-between items-start">
                <div>
                    <p className="text-green-100 font-medium text-sm uppercase tracking-wider">In Progress</p>
                    <h3 className="text-4xl font-bold mt-2">{stats.inProgress}</h3>
                </div>
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                    <Zap className="text-white" size={24} />
                </div>
            </div>
             <div className="mt-4 flex items-center gap-1 text-sm text-green-100">
                Current Workload
            </div>
        </div>

        {/* Card 3: Completed */}
        <div className="relative overflow-hidden rounded-2xl bg-white p-6 border border-gray-200 shadow-sm hover:shadow-md transition-all">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-gray-500 font-medium text-sm uppercase tracking-wider">Resolved</p>
                    <h3 className="text-4xl font-bold mt-2 text-black">{stats.completed}</h3>
                </div>
                <div className="p-3 bg-gray-100 text-gray-600 rounded-xl">
                    <ClipboardList size={24} />
                </div>
            </div>
             <div className="mt-4 flex items-center gap-1 text-sm text-gray-500">
                Lifetime Total
            </div>
        </div>
      </div>

      {/* Task Table */}
      <Card className="overflow-hidden border border-gray-200 !p-0">
        <div className="px-6 py-5 border-b border-gray-100 bg-white">
            <h2 className="text-lg font-bold text-black">Your Task Queue</h2>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-black">
                <thead className="bg-gray-50 text-gray-500 font-semibold">
                <tr>
                    <th className="px-6 py-4">Equipment</th>
                    <th className="px-6 py-4">Issue</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Action</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                {myTasks.slice(0, 5).map(task => (
                    <tr key={task.id} className="hover:bg-gray-50 transition-colors bg-white">
                    <td className="px-6 py-4">
                        <div className="font-bold text-black">{task.equipmentName}</div>
                        <div className="text-xs text-gray-400">{task.equipmentCategory}</div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{task.title}</td>
                    <td className="px-6 py-4">
                        <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-md tracking-wide ${
                        task.type === 'Corrective' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-blue-50 text-blue-600 border border-blue-100'
                        }`}>
                        {task.type}
                        </span>
                    </td>
                    <td className="px-6 py-4">
                        <Badge status={task.status} />
                    </td>
                    <td className="px-6 py-4 text-right">
                        <Button 
                        variant="ghost"
                        onClick={() => onNavigate(`task_details:${task.id}`)}
                        className="text-[#094715] hover:text-[#06320e] hover:bg-green-50 rounded-lg"
                        >
                        Open <ArrowRight size={14} className="ml-1" />
                        </Button>
                    </td>
                    </tr>
                ))}
                {myTasks.length === 0 && (
                    <tr>
                    <td colSpan={5} className="p-12 text-center text-gray-400">
                        No active tasks. Good job!
                    </td>
                    </tr>
                )}
                </tbody>
            </table>
          </div>
      </Card>
    </div>
  );
};

export default TechnicianDashboard;
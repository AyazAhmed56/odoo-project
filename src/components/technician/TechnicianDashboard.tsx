import React from 'react';
import { useApp } from '../../context/AppContext';
import { Button, Badge, Card } from '../common/UIComponents';
import { ClipboardList, AlertTriangle, Calendar as CalendarIcon, ArrowRight, Zap } from 'lucide-react';

const TechnicianDashboard: React.FC<{ onNavigate: (view: string) => void }> = ({ onNavigate }) => {
  const { currentUser, getTechnicianStats, requests } = useApp();
  const stats = getTechnicianStats();

  const myTasks = requests.filter(r => 
    r.assignedTechnicianId === currentUser.id || 
    (currentUser.specialization && r.equipmentCategory === currentUser.specialization)
  ).sort((a,b) => new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime());

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Technician Hub</h1>
          <p className="text-slate-500 mt-1">
            Specialization: <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-violet-100 text-violet-700 font-bold text-xs uppercase tracking-wide">{currentUser.specialization || 'General'}</span>
          </p>
        </div>
        <div className="flex gap-3">
          <Button onClick={() => onNavigate('board')} variant="secondary" className="flex items-center gap-2 shadow-lg shadow-slate-900/20">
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
         <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 p-6 text-white shadow-xl shadow-orange-500/20 transition-transform hover:scale-[1.02]">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/20 blur-2xl"></div>
            <div className="relative z-10 flex justify-between items-start">
                <div>
                    <p className="text-orange-100 font-medium text-sm uppercase tracking-wider">Assignments</p>
                    <h3 className="text-4xl font-bold mt-2">{stats.assigned}</h3>
                </div>
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                    <AlertTriangle className="text-white" size={24} />
                </div>
            </div>
             <div className="mt-4 flex items-center gap-1 text-sm text-orange-100">
                Requires Attention
            </div>
        </div>

        {/* Card 2: Active */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 p-6 text-white shadow-xl shadow-blue-500/20 transition-transform hover:scale-[1.02]">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/20 blur-2xl"></div>
            <div className="relative z-10 flex justify-between items-start">
                <div>
                    <p className="text-cyan-100 font-medium text-sm uppercase tracking-wider">In Progress</p>
                    <h3 className="text-4xl font-bold mt-2">{stats.inProgress}</h3>
                </div>
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                    <Zap className="text-white" size={24} />
                </div>
            </div>
             <div className="mt-4 flex items-center gap-1 text-sm text-cyan-100">
                Current Workload
            </div>
        </div>

        {/* Card 3: Completed */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500 to-violet-600 p-6 text-white shadow-xl shadow-purple-500/20 transition-transform hover:scale-[1.02]">
             <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/20 blur-2xl"></div>
            <div className="relative z-10 flex justify-between items-start">
                <div>
                    <p className="text-purple-100 font-medium text-sm uppercase tracking-wider">Resolved</p>
                    <h3 className="text-4xl font-bold mt-2">{stats.completed}</h3>
                </div>
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                    <ClipboardList className="text-white" size={24} />
                </div>
            </div>
             <div className="mt-4 flex items-center gap-1 text-sm text-purple-100">
                Lifetime Total
            </div>
        </div>
      </div>

      {/* Task Table */}
      <Card className="overflow-hidden border-0 !p-0">
        <div className="px-6 py-5 border-b border-slate-100 bg-white">
            <h2 className="text-lg font-bold text-slate-800">Your Task Queue</h2>
        </div>
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 font-semibold">
                <tr>
                    <th className="px-6 py-4">Equipment</th>
                    <th className="px-6 py-4">Issue</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Action</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                {myTasks.slice(0, 5).map(task => (
                    <tr key={task.id} className="hover:bg-slate-50/80 transition-colors bg-white">
                    <td className="px-6 py-4">
                        <div className="font-bold text-slate-800">{task.equipmentName}</div>
                        <div className="text-xs text-slate-400">{task.equipmentCategory}</div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{task.title}</td>
                    <td className="px-6 py-4">
                        <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-md tracking-wide ${
                        task.type === 'Corrective' ? 'bg-rose-50 text-rose-600 ring-1 ring-rose-200' : 'bg-blue-50 text-blue-600 ring-1 ring-blue-200'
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
                        className="text-violet-600 hover:text-violet-800 hover:bg-violet-50 rounded-lg"
                        >
                        Open <ArrowRight size={14} className="ml-1" />
                        </Button>
                    </td>
                    </tr>
                ))}
                {myTasks.length === 0 && (
                    <tr>
                    <td colSpan={5} className="p-12 text-center text-slate-400">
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
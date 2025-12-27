import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Badge } from '../common/UIComponents';
import { RequestStatus, RequestType } from '../../types';
import { AlertCircle, User as UserIcon } from 'lucide-react';

interface TaskBoardProps {
  onNavigate: (view: string) => void;
}

const TaskBoard: React.FC<TaskBoardProps> = ({ onNavigate }) => {
  const { currentUser, requests, users } = useApp();

  // Filter tasks for this technician
  const myTasks = requests.filter(r => 
    r.assignedTechnicianId === currentUser.id || 
    (currentUser.specialization && r.equipmentCategory === currentUser.specialization)
  );

  const columns = [
    { title: 'New / Assigned', status: RequestStatus.NEW },
    { title: 'In Progress', status: RequestStatus.IN_PROGRESS },
    { title: 'Repaired / Done', status: RequestStatus.REPAIRED },
    { title: 'Scrapped', status: RequestStatus.SCRAP },
  ];

  // Helper to check if overdue
  const isOverdue = (task: any) => {
    if (task.status === RequestStatus.REPAIRED || task.status === RequestStatus.SCRAP) return false;
    const targetDate = task.type === RequestType.PREVENTIVE ? task.dateScheduled : task.dateCreated;
    if (!targetDate) return false;
    
    // Simple logic: if created/scheduled more than 2 days ago and not done, it's "Overdue" for demo
    const date = new Date(targetDate);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    return diffDays > 2; 
  };

  const getAssigneeAvatar = (userId: string) => {
    const user = users.find(u => u.id === userId);
    return user ? user.name.charAt(0).toUpperCase() : '?';
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Maintenance Kanban Board</h1>
        <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-red-500 rounded-sm"></span>
                <span className="text-slate-600">Overdue</span>
            </div>
            <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-blue-500 rounded-sm"></span>
                <span className="text-slate-600">Standard</span>
            </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-x-auto">
        <div className="flex gap-6 min-w-[1000px] h-full pb-4">
          {columns.map(col => {
            const colTasks = myTasks.filter(t => t.status === col.status);
            return (
              <div key={col.title} className="flex-1 min-w-[280px] bg-slate-50 rounded-xl p-4 border border-slate-200 flex flex-col shadow-inner">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-700 uppercase text-xs tracking-wider">{col.title}</h3>
                  <span className="bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded-full text-xs font-bold shadow-sm">
                    {colTasks.length}
                  </span>
                </div>
                
                <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                  {colTasks.map(task => {
                    const overdue = isOverdue(task);
                    return (
                      <Card 
                        key={task.id} 
                        onClick={() => onNavigate(`task_details:${task.id}`)}
                        className={`cursor-pointer hover:shadow-lg transition-all relative overflow-hidden group
                          ${overdue ? 'border-l-4 border-l-red-500' : 'border-l-4 border-l-blue-500'}
                        `}
                      >
                        {overdue && (
                           <div className="absolute top-0 right-0 bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-bl">
                               OVERDUE
                           </div>
                        )}

                        <div className="flex justify-between items-start mb-2 mt-1">
                          <span className="text-xs font-bold text-slate-400">#{task.id.slice(-4)}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded uppercase font-semibold tracking-wide ${
                             task.type === 'Corrective' ? 'bg-rose-50 text-rose-700' : 'bg-indigo-50 text-indigo-700'
                          }`}>
                            {task.type}
                          </span>
                        </div>
                        
                        <h4 className="font-bold text-slate-900 mb-1 leading-snug group-hover:text-blue-700 transition-colors">
                            {task.title}
                        </h4>
                        
                        <div className="flex items-center gap-1 text-xs text-slate-500 mb-3">
                             <span className="font-medium">{task.equipmentName}</span>
                        </div>
                        
                        <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-2">
                           {/* Assignee Avatar */}
                          <div className="flex items-center gap-2">
                             <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 border border-white shadow-sm" title="Assigned Tech">
                                {getAssigneeAvatar(task.assignedTechnicianId)}
                             </div>
                             <span className="text-xs text-slate-400">{task.equipmentCategory}</span>
                          </div>

                          {task.priority === 'High' && (
                            <div className="text-xs text-red-600 font-bold flex items-center gap-1">
                               <AlertCircle size={12} /> High
                            </div>
                          )}
                        </div>
                      </Card>
                    );
                  })}
                  {colTasks.length === 0 && (
                    <div className="text-center py-10 text-slate-400 text-sm border-2 border-dashed border-slate-200 rounded-lg bg-slate-50/50">
                      Empty Stage
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TaskBoard;
import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Button, StatusPipeline } from '../common/UIComponents';
import { RequestStatus } from '../../types';
import { ArrowLeft, Save, Star, MessageSquare, AlertCircle } from 'lucide-react';

interface TaskDetailsProps {
  requestId: string;
  onBack: () => void;
}

const TaskDetails: React.FC<TaskDetailsProps> = ({ requestId, onBack }) => {
  const { requests, updateRequestStatus, currentUser, users } = useApp();
  const task = requests.find(r => r.id === requestId);
  
  // Local state for edits
  const [priority, setPriority] = useState('Medium');
  const [notes, setNotes] = useState('');

  // Sync state when task loads
  useEffect(() => {
    if (task) {
      setPriority(task.priority);
      setNotes(task.technicianNotes || '');
    }
  }, [task]);

  if (!task) return <div>Task not found</div>;

  const isTech = currentUser.role === 'TECHNICIAN';

  // Helper to render stars
  const renderStars = () => {
    const count = priority === 'High' ? 3 : priority === 'Medium' ? 2 : 1;
    return (
      <div className="flex gap-1 text-yellow-400">
        {[1, 2, 3].map(i => (
          <Star 
            key={i} 
            size={18} 
            fill={i <= count ? "currentColor" : "none"} 
            className={i <= count ? "text-yellow-400" : "text-slate-300 cursor-pointer"}
            onClick={() => isTech && setPriority(i === 3 ? 'High' : i === 2 ? 'Medium' : 'Low')}
          />
        ))}
      </div>
    );
  };

  const handleStatusChange = (newStatus: RequestStatus) => {
    if (!isTech) return;
    // Auto-save notes when status changes as well
    updateRequestStatus(task.id, newStatus, notes);
  };

  const saveNotes = () => {
    updateRequestStatus(task.id, task.status, notes);
    alert('Changes saved!');
  };

  const reporterName = users.find(u => u.id === task.reportedByUserId)?.name || 'Unknown User';
  const technicianName = users.find(u => u.id === task.assignedTechnicianId)?.name || 'Unassigned';

  return (
    <div className="max-w-6xl mx-auto pb-10">
      {/* Breadcrumb / Back */}
      <div className="flex items-center gap-2 mb-4 text-sm text-slate-500">
        <button onClick={onBack} className="hover:text-slate-800 flex items-center">
             <ArrowLeft size={16} className="mr-1" /> Back to List
        </button>
        <span>/</span>
        <span className="text-slate-900 font-medium">{task.title}</span>
      </div>

      {/* Main Card */}
      <div className="bg-white border border-slate-300 rounded shadow-sm">
        
        {/* Top Header Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-4 border-b border-slate-200 gap-4 bg-slate-50">
           <div className="flex gap-2">
               {/* Primary Actions (Tech only) */}
               {isTech && (
                 <Button variant="primary" onClick={saveNotes} className="flex items-center gap-2">
                    <Save size={16} /> Save Changes
                 </Button>
               )}
               <Button variant="outline" onClick={onBack}>Close</Button>
           </div>
           
           {/* Status Pipeline */}
           <div className="w-full md:w-auto">
               <StatusPipeline 
                  currentStatus={task.status} 
                  onStatusClick={isTech ? handleStatusChange : undefined} 
               />
           </div>
        </div>

        {/* Content Body */}
        <div className="p-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-6">{task.title}</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                {/* Left Column - Request Details */}
                <div className="space-y-6">
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 space-y-3">
                        <div className="flex justify-between">
                            <span className="text-sm text-slate-600">Created By:</span>
                            <span className="text-sm font-medium text-slate-900">{reporterName}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-sm text-slate-600">Date:</span>
                            <span className="text-sm font-medium text-slate-900">{new Date(task.dateCreated).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-sm text-slate-600">Type:</span>
                            <span className={`text-xs px-2 py-0.5 rounded font-medium ${task.type === 'Corrective' ? 'bg-rose-100 text-rose-700' : 'bg-blue-100 text-blue-700'}`}>
                                {task.type}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 border border-slate-200 rounded-lg">
                        <div className="w-10 h-10 bg-slate-100 rounded flex items-center justify-center text-slate-500 font-bold">
                            {task.equipmentName.charAt(0)}
                        </div>
                        <div>
                            <div className="text-sm font-bold text-slate-900">{task.equipmentName}</div>
                            <div className="text-xs text-slate-500">{task.equipmentCategory}</div>
                        </div>
                    </div>

                    {/* Employee Description (Notes from Employee) */}
                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-2">
                             <AlertCircle size={14} /> Reported Issue (From Employee)
                        </h3>
                        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-slate-800 text-sm leading-relaxed">
                            {task.description}
                        </div>
                    </div>
                </div>

                {/* Right Column - Technician Actions */}
                <div className="space-y-6">
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-600">Assigned Tech:</span>
                            <span className="text-sm font-medium text-slate-900">{technicianName}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-600">Priority:</span>
                            <div>{renderStars()}</div>
                        </div>
                            <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-600">Hours Logged:</span>
                            <span className="text-sm font-medium text-slate-900">{task.hoursSpent || 0} hrs</span>
                        </div>
                    </div>

                    {/* Technician Notes (Shared View) */}
                    <div className="flex-1 flex flex-col">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-2">
                            <MessageSquare size={14} /> Technician Notes
                        </h3>
                        
                        <div className="relative">
                            <textarea 
                                className={`w-full h-40 p-3 border rounded text-sm focus:ring-2 focus:ring-purple-500 outline-none leading-relaxed
                                    ${!isTech ? 'bg-slate-100 text-slate-600 border-slate-200 cursor-not-allowed' : 'bg-white text-slate-900 border-slate-300'}`}
                                placeholder={isTech ? "Enter resolution notes here..." : "Technician has not added notes yet."}
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                readOnly={!isTech}
                            />
                        </div>
                        {!isTech && (
                            <p className="text-xs text-slate-400 mt-2 italic">
                                Read-only: You can see what the technician writes here.
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetails;

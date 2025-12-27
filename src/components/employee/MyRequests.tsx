import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Badge, Button } from '../common/UIComponents';
import { XCircle } from 'lucide-react';

interface MyRequestsProps {
    onNavigate: (view: string) => void;
    filterEquipmentId?: string; // Optional filter param
}

const MyRequests: React.FC<MyRequestsProps> = ({ onNavigate, filterEquipmentId }) => {
  const { requests, currentUser, equipment } = useApp();
  
  let myRequests = requests.filter(r => r.reportedByUserId === currentUser.id);

  // Apply Filter if present
  if (filterEquipmentId) {
      myRequests = myRequests.filter(r => r.equipmentId === filterEquipmentId);
  }

  const equipmentName = filterEquipmentId ? equipment.find(e => e.id === filterEquipmentId)?.name : '';

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
                {filterEquipmentId ? `Maintenance History: ${equipmentName}` : 'My Maintenance Requests'}
            </h1>
            {filterEquipmentId && (
                <p className="text-sm text-slate-500 mt-1">Showing filtered results for specific asset.</p>
            )}
          </div>
          {filterEquipmentId && (
              <Button variant="outline" onClick={() => onNavigate('my_requests')} className="flex items-center gap-2 text-sm">
                  <XCircle size={16}/> Clear Filter
              </Button>
          )}
      </div>

      <div className="space-y-4">
        {myRequests.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-200">
            <p className="text-slate-500">
                {filterEquipmentId ? 'No requests found for this item.' : "You haven't raised any requests yet."}
            </p>
          </div>
        ) : (
          myRequests.map(req => (
            <Card 
              key={req.id} 
              className="flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:border-purple-300 transition-colors"
              onClick={() => onNavigate(`request_details:${req.id}`)}
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-bold text-slate-900">{req.title}</h3>
                  <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{req.equipmentName}</span>
                </div>
                <p className="text-sm text-slate-600 line-clamp-1">{req.description}</p>
                <div className="flex gap-4 mt-2 text-xs text-slate-400">
                  <span>Created: {new Date(req.dateCreated).toLocaleDateString()}</span>
                  <span>Type: {req.type}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-right hidden md:block">
                  <p className="text-xs text-slate-500">Technician</p>
                  <p className="text-sm font-medium text-slate-700">{req.assignedTechnicianId === 'unassigned' ? 'Pending Assignment' : 'Assigned'}</p>
                </div>
                <Badge status={req.status} />
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default MyRequests;
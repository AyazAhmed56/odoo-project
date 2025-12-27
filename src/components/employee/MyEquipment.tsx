import React from 'react';
import { useApp } from '../../context/AppContext';
import { Card, Badge, Button } from '../common/UIComponents';
import { Monitor, Printer, Wifi, Armchair, Calendar, Shield, MapPin, Wrench, Briefcase } from 'lucide-react';
import { Category } from '../../../types';

interface MyEquipmentProps {
  onNavigate: (view: string) => void;
}

const MyEquipment: React.FC<MyEquipmentProps> = ({ onNavigate }) => {
  const { equipment, currentUser, requests } = useApp();
  const myEquipment = equipment.filter(e => e.assignedToUserId === currentUser.id);

  const getIcon = (cat: Category) => {
    switch(cat) {
      case Category.COMPUTER: return <Monitor size={24} />;
      case Category.PRINTER: return <Printer size={24} />;
      case Category.WIFI: return <Wifi size={24} />;
      default: return <Armchair size={24} />;
    }
  };

  // Helper to count active requests for smart button
  const getRequestCount = (eqId: string) => {
    return requests.filter(r => r.equipmentId === eqId && r.status !== 'Repaired' && r.status !== 'Scrap').length;
  };

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold text-slate-900 mb-2">My Assigned Equipment</h1>
      <p className="text-slate-500 mb-8">Manage and track your allocated assets.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {myEquipment.map(eq => {
          const reqCount = getRequestCount(eq.id);
          
          return (
            <Card key={eq.id} className="flex flex-col h-full group">
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {getIcon(eq.category)}
                </div>
                <Badge status={eq.status} />
              </div>
              
              <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900 mb-1 leading-tight">{eq.name}</h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">{eq.category} • {eq.serialNumber}</p>
                  
                  <div className="space-y-2.5 text-sm text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-2.5">
                        <MapPin size={16} className="text-slate-400 shrink-0"/> 
                        <span className="truncate">{eq.location}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <Shield size={16} className="text-slate-400 shrink-0"/> 
                        <span className="truncate">Warranty: {eq.warrantyExpiration}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <Calendar size={16} className="text-slate-400 shrink-0"/> 
                        <span className="truncate">{eq.department}</span>
                    </div>
                  </div>
              </div>
              
              {/* SMART BUTTON AREA */}
              <div className="mt-6">
                 <Button 
                    variant="outline" 
                    className="w-full flex items-center justify-between group-hover:border-violet-300 group-hover:text-violet-700 transition-colors"
                    onClick={() => onNavigate(`my_requests_filter:${eq.id}`)}
                 >
                    <span className="flex items-center gap-2 font-semibold">
                        <Wrench size={16} /> 
                        Maintenance
                    </span>
                    {reqCount > 0 ? (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-500 text-white shadow-sm animate-pulse">
                            {reqCount} ACTIVE
                        </span>
                    ) : (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-100 text-slate-400">
                            0
                        </span>
                    )}
                 </Button>
              </div>
            </Card>
          );
        })}
        
        {myEquipment.length === 0 && (
          <div className="col-span-full text-center py-16 bg-white rounded-2xl border-2 border-dashed border-slate-200">
             <div className="w-16 h-16 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase size={24} />
             </div>
            <p className="text-slate-500 font-medium">No equipment currently assigned to you.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyEquipment;
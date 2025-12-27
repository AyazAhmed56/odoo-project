import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { WorkCenter } from '../../types';
import { Button } from '../common/UIComponents';
import { Building2, Plus, ArrowLeft, Save, X } from 'lucide-react';

interface WorkCenterScreenProps {
  onNavigate: (view: string) => void;
}

const WorkCenterScreen: React.FC<WorkCenterScreenProps> = ({ onNavigate }) => {
  const { workCenters, addWorkCenter, updateWorkCenter } = useApp();
  const [view, setView] = useState<'list' | 'form'>('list');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<WorkCenter>>({
    name: '',
    code: '',
    tags: [],
    alternativeWorkCenterIds: [],
    costPerHour: 0,
    capacity: 1,
    timeEfficiency: 100,
    oeeTarget: 80,
    description: '',
    isActive: true
  });

  const handleCreateNew = () => {
    setFormData({
      name: '',
      code: '',
      tags: [],
      alternativeWorkCenterIds: [],
      costPerHour: 0.00,
      capacity: 1,
      timeEfficiency: 100.00,
      oeeTarget: 90.00,
      description: '',
      isActive: true
    });
    setEditingId(null);
    setView('form');
  };

  const handleEdit = (wc: WorkCenter) => {
    setFormData({ ...wc });
    setEditingId(wc.id);
    setView('form');
  };

  const handleSave = () => {
    if (!formData.name || !formData.code) return;

    if (editingId) {
      updateWorkCenter({ ...formData, id: editingId } as WorkCenter);
    } else {
      addWorkCenter({
        ...formData,
        id: `wc-${Date.now()}`,
        createdAt: new Date().toISOString()
      } as WorkCenter);
    }
    setView('list');
  };

  const handleTagChange = (val: string) => {
      const tags = val.split(',').map(t => t.trim()).filter(t => t !== '');
      setFormData({...formData, tags});
  };

  const getAlternativeName = (id: string) => {
      const wc = workCenters.find(w => w.id === id);
      return wc ? wc.name : id;
  };

  // ---------------- VIEW: LIST (The Table) ----------------
  if (view === 'list') {
    return (
      <div className="h-full flex flex-col animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
            <div>
                 <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-slate-500">Overview /</span>
                    <span className="text-sm font-semibold text-slate-900">Manufacturing</span>
                 </div>
                 <h1 className="text-2xl font-bold text-slate-900">Work Centers</h1>
            </div>
            <Button onClick={handleCreateNew} className="flex items-center gap-2">
                <Plus size={18} /> New
            </Button>
        </div>

        {/* The List Table */}
        <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden flex-1">
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                        <tr>
                            <th className="px-4 py-3">Work Center</th>
                            <th className="px-4 py-3">Code</th>
                            <th className="px-4 py-3">Tag</th>
                            <th className="px-4 py-3">Alternative Workcenters</th>
                            <th className="px-4 py-3 text-right">Cost per hour</th>
                            <th className="px-4 py-3 text-right">Capacity</th>
                            <th className="px-4 py-3 text-right">Time Efficiency</th>
                            <th className="px-4 py-3 text-right">OEE Target</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {workCenters.map(wc => (
                            <tr 
                                key={wc.id} 
                                onClick={() => handleEdit(wc)}
                                className="hover:bg-blue-50 cursor-pointer transition-colors"
                            >
                                <td className="px-4 py-3 font-medium text-slate-900">{wc.name}</td>
                                <td className="px-4 py-3 text-slate-600">{wc.code}</td>
                                <td className="px-4 py-3">
                                    <div className="flex gap-1">
                                        {wc.tags.map((tag, idx) => (
                                            <span key={idx} className="bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full text-[10px] uppercase font-bold border border-purple-100">{tag}</span>
                                        ))}
                                    </div>
                                </td>
                                <td className="px-4 py-3 text-slate-500 italic">
                                    {wc.alternativeWorkCenterIds.map(id => getAlternativeName(id)).join(', ')}
                                </td>
                                <td className="px-4 py-3 text-right text-slate-700 font-mono">
                                    ${wc.costPerHour.toFixed(2)}
                                </td>
                                <td className="px-4 py-3 text-right text-slate-700">
                                    {wc.capacity.toFixed(2)}
                                </td>
                                <td className="px-4 py-3 text-right text-slate-700">
                                    {wc.timeEfficiency.toFixed(2)}%
                                </td>
                                <td className="px-4 py-3 text-right text-slate-900 font-bold">
                                    {wc.oeeTarget.toFixed(2)}%
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {workCenters.length === 0 && (
                    <div className="p-10 text-center text-slate-400">No work centers found. Click New to add one.</div>
                )}
            </div>
        </div>
      </div>
    );
  }

  // ---------------- VIEW: FORM (The Inputs) ----------------
  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
        {/* Form Header */}
        <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
                <Button variant="outline" onClick={() => setView('list')} className="p-2">
                    <ArrowLeft size={20} />
                </Button>
                <div>
                     <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                         {editingId ? 'Edit Work Center' : 'New Work Center'}
                     </div>
                     <h1 className="text-2xl font-bold text-slate-900">
                         {formData.name || 'Untitled'}
                     </h1>
                </div>
            </div>
            <div className="flex gap-2">
                <Button variant="outline" onClick={() => setView('list')}>Discard</Button>
                <Button onClick={handleSave} className="flex items-center gap-2">
                    <Save size={18} /> Save
                </Button>
            </div>
        </div>

        {/* Form Body - "Proper Form View" */}
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* General Information */}
                <div className="space-y-6">
                    <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-2">General Information</h3>
                    
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Work Center Name</label>
                            <input 
                                type="text" 
                                className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-[#094715] outline-none"
                                value={formData.name}
                                onChange={e => setFormData({...formData, name: e.target.value})}
                                placeholder="e.g. Assembly Line 1"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Code</label>
                            <input 
                                type="text" 
                                className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-[#094715] outline-none"
                                value={formData.code}
                                onChange={e => setFormData({...formData, code: e.target.value})}
                                placeholder="e.g. WC-001"
                            />
                        </div>

                         <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Tags (comma separated)</label>
                            <input 
                                type="text" 
                                className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-[#094715] outline-none"
                                value={formData.tags?.join(', ')}
                                onChange={e => handleTagChange(e.target.value)}
                                placeholder="e.g. Standard, Heavy Duty"
                            />
                        </div>

                         <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Alternative Work Centers</label>
                            <select 
                                className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-[#094715] outline-none"
                                value={formData.alternativeWorkCenterIds?.[0] || ''}
                                onChange={e => setFormData({...formData, alternativeWorkCenterIds: [e.target.value]})}
                            >
                                <option value="">None</option>
                                {workCenters.filter(w => w.id !== editingId).map(w => (
                                    <option key={w.id} value={w.id}>{w.name}</option>
                                ))}
                            </select>
                            <p className="text-xs text-slate-500 mt-1">Substitute if this WC is busy.</p>
                        </div>
                    </div>
                </div>

                {/* Production Information */}
                <div className="space-y-6">
                    <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-2">Production Information</h3>

                     <div className="grid grid-cols-2 gap-4">
                         <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Time Efficiency (%)</label>
                            <input 
                                type="number" 
                                className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-[#094715] outline-none"
                                value={formData.timeEfficiency}
                                onChange={e => setFormData({...formData, timeEfficiency: parseFloat(e.target.value)})}
                            />
                        </div>
                         <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Capacity</label>
                            <input 
                                type="number" 
                                className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-[#094715] outline-none"
                                value={formData.capacity}
                                onChange={e => setFormData({...formData, capacity: parseFloat(e.target.value)})}
                            />
                        </div>
                     </div>

                     <div className="grid grid-cols-2 gap-4">
                         <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">Cost per Hour</label>
                            <div className="relative">
                                <span className="absolute left-3 top-2 text-slate-500">$</span>
                                <input 
                                    type="number" 
                                    className="w-full pl-6 p-2 border border-slate-300 rounded focus:ring-2 focus:ring-[#094715] outline-none"
                                    value={formData.costPerHour}
                                    onChange={e => setFormData({...formData, costPerHour: parseFloat(e.target.value)})}
                                />
                            </div>
                        </div>
                         <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1">OEE Target (%)</label>
                            <input 
                                type="number" 
                                className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-[#094715] outline-none font-bold text-slate-900"
                                value={formData.oeeTarget}
                                onChange={e => setFormData({...formData, oeeTarget: parseFloat(e.target.value)})}
                            />
                        </div>
                     </div>

                     <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Description</label>
                        <textarea 
                            rows={3}
                            className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-[#094715] outline-none"
                            value={formData.description}
                            onChange={e => setFormData({...formData, description: e.target.value})}
                        />
                     </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default WorkCenterScreen;
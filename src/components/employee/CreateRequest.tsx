import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Button } from '../common/UIComponents';
import { Category, RequestType } from '../../types';
import { ArrowLeft, CheckCircle } from 'lucide-react';

const CreateRequest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { createRequest, equipment, currentUser } = useApp();
  const [submitted, setSubmitted] = useState(false);
  
  // Form State
  const [selectedCategory, setSelectedCategory] = useState<Category | ''>('');
  const [selectedEquipmentId, setSelectedEquipmentId] = useState('');
  const [description, setDescription] = useState('');
  const [title, setTitle] = useState('');
  const [reqType, setReqType] = useState<RequestType>(RequestType.CORRECTIVE);
  const [scheduledDate, setScheduledDate] = useState('');

  // Filter equipment based on current user assignment and selected category
  const filteredEquipment = equipment.filter(e => 
    e.assignedToUserId === currentUser.id && 
    (!selectedCategory || e.category === selectedCategory)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEquipmentId || !title || !description) return;

    const eq = equipment.find(e => e.id === selectedEquipmentId);
    if (!eq) return;

    createRequest({
      equipmentId: eq.id,
      equipmentName: eq.name,
      equipmentCategory: eq.category,
      reportedByUserId: currentUser.id,
      title,
      description,
      type: reqType,
      priority: reqType === RequestType.CORRECTIVE ? 'High' : 'Medium',
      dateScheduled: scheduledDate || undefined,
    });

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-2">
          <CheckCircle size={32} />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">Request Submitted!</h2>
        <p className="text-slate-500 max-w-md">
          Your maintenance request has been successfully created and assigned to the relevant technician team.
        </p>
        <div className="flex gap-3 mt-6">
          <Button onClick={onBack} variant="outline">Back to Dashboard</Button>
          <Button onClick={() => setSubmitted(false)}>Create Another</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={onBack} className="flex items-center text-slate-500 hover:text-slate-800 mb-6">
        <ArrowLeft size={18} className="mr-1" /> Back
      </button>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
        <h1 className="text-xl font-bold text-slate-900 mb-6">Create Maintenance Request</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Category Filter (Optional Helper) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Equipment Category</label>
              <select 
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as Category)}
              >
                <option value="">All Categories</option>
                {Object.values(Category).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Select Equipment <span className="text-red-500">*</span></label>
              <select 
                required
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                value={selectedEquipmentId}
                onChange={(e) => setSelectedEquipmentId(e.target.value)}
              >
                <option value="">-- Choose Asset --</option>
                {filteredEquipment.map(eq => (
                  <option key={eq.id} value={eq.id}>{eq.name} ({eq.category})</option>
                ))}
              </select>
              {filteredEquipment.length === 0 && (
                <p className="text-xs text-amber-600 mt-1">No equipment found for this category.</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Issue Title <span className="text-red-500">*</span></label>
            <input 
              required
              type="text"
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g., Printer Paper Jam"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Detailed Description <span className="text-red-500">*</span></label>
            <textarea 
              required
              rows={4}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
              placeholder="Describe the issue in detail..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Request Type</label>
              <div className="flex gap-4">
                <label className="flex items-center cursor-pointer">
                  <input 
                    type="radio" 
                    name="type" 
                    value={RequestType.CORRECTIVE}
                    checked={reqType === RequestType.CORRECTIVE}
                    onChange={() => setReqType(RequestType.CORRECTIVE)}
                    className="mr-2 text-blue-600 focus:ring-blue-500"
                  />
                  Corrective
                </label>
                <label className="flex items-center cursor-pointer">
                  <input 
                    type="radio" 
                    name="type" 
                    value={RequestType.PREVENTIVE}
                    checked={reqType === RequestType.PREVENTIVE}
                    onChange={() => setReqType(RequestType.PREVENTIVE)}
                    className="mr-2 text-blue-600 focus:ring-blue-500"
                  />
                  Preventive
                </label>
              </div>
            </div>

            {reqType === RequestType.PREVENTIVE && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Schedule Date</label>
                <input 
                  type="date"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                />
              </div>
            )}
          </div>

          <div className="pt-4 flex justify-end">
            <Button type="submit" disabled={!selectedEquipmentId || !title}>
              Submit Request
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateRequest;

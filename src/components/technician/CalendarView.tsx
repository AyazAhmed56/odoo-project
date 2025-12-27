import React from 'react';
import { useApp } from '../../context/AppContext';
import { RequestType } from '../../types';
import { Card, Badge, Button } from '../common/UIComponents';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';

interface CalendarViewProps {
    onNavigate: (view: string) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ onNavigate }) => {
    const { requests } = useApp();

    // Get preventive requests with dates
    const events = requests.filter(r => 
        r.type === RequestType.PREVENTIVE && 
        r.dateScheduled
    );

    const today = new Date();
    const currentMonth = today.toLocaleString('default', { month: 'long' });
    const currentYear = today.getFullYear();

    // Simple calendar grid generation (static 30 days for demo visual)
    const days = Array.from({ length: 30 }, (_, i) => {
        const d = new Date();
        d.setDate(today.getDate() - today.getDay() + i); // Start from approx beginning of week
        return d;
    });

    return (
        <div className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <CalendarIcon className="text-purple-700" /> Preventive Maintenance Schedule
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">View and manage scheduled routine checkups.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline"><ChevronLeft size={20}/></Button>
                    <div className="px-4 py-2 bg-white border border-slate-200 rounded font-bold text-slate-700 min-w-[150px] text-center">
                        {currentMonth} {currentYear}
                    </div>
                    <Button variant="outline"><ChevronRight size={20}/></Button>
                </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex-1 flex flex-col">
                {/* Week Header */}
                <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                        <div key={d} className="p-3 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">
                            {d}
                        </div>
                    ))}
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 flex-1 auto-rows-fr">
                    {days.map((date, idx) => {
                        const dateStr = date.toISOString().split('T')[0];
                        const dayEvents = events.filter(e => e.dateScheduled?.startsWith(dateStr));
                        const isToday = date.toDateString() === today.toDateString();

                        return (
                            <div key={idx} className={`border-b border-r border-slate-100 p-2 min-h-[120px] relative hover:bg-slate-50 transition-colors group ${idx % 7 === 6 ? 'border-r-0' : ''}`}>
                                <div className={`text-sm font-medium mb-2 w-7 h-7 flex items-center justify-center rounded-full ${isToday ? 'bg-purple-600 text-white' : 'text-slate-700'}`}>
                                    {date.getDate()}
                                </div>
                                
                                <div className="space-y-1">
                                    {dayEvents.map(ev => (
                                        <button 
                                            key={ev.id}
                                            onClick={() => onNavigate(`task_details:${ev.id}`)}
                                            className="w-full text-left text-[10px] bg-blue-50 text-blue-700 px-2 py-1 rounded border border-blue-100 truncate hover:bg-blue-100 font-medium block"
                                            title={ev.title}
                                        >
                                            {ev.equipmentName}
                                        </button>
                                    ))}
                                </div>

                                {/* Add Button (Appear on Hover) per PDF requirements to click date to schedule */}
                                <button className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 text-slate-400 hover:text-purple-600 transition-opacity">
                                    <div className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-lg leading-none pb-0.5">+</div>
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default CalendarView;
import React from 'react';
import { RequestStatus, EquipmentStatus, } from '../../../types';

export const Card: React.FC<{ children: React.ReactNode; className?: string; onClick?: () => void }> = ({ children, className = '', onClick }) => (
  <div 
    onClick={onClick} 
    className={`bg-white rounded-2xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-slate-100 p-6 ${onClick ? 'cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300' : ''} ${className}`}
  >
    {children}
  </div>
);

export const Badge: React.FC<{ status: string }> = ({ status }) => {
  let colorClass = 'bg-slate-100 text-slate-600 ring-1 ring-slate-200';

  switch (status) {
    // Request Statuses
    case RequestStatus.NEW:
      colorClass = 'bg-blue-50 text-blue-700 ring-1 ring-blue-200';
      break;
    case RequestStatus.IN_PROGRESS:
      colorClass = 'bg-amber-50 text-amber-700 ring-1 ring-amber-200';
      break;
    case RequestStatus.REPAIRED:
      colorClass = 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200';
      break;
    case RequestStatus.SCRAP:
      colorClass = 'bg-rose-50 text-rose-700 ring-1 ring-rose-200';
      break;
    // Equipment Statuses
    case EquipmentStatus.ACTIVE:
      colorClass = 'bg-emerald-100/50 text-emerald-700 ring-1 ring-emerald-200';
      break;
    case EquipmentStatus.MAINTENANCE:
      colorClass = 'bg-amber-100/50 text-amber-700 ring-1 ring-amber-200';
      break;
    case EquipmentStatus.SCRAPPED:
      colorClass = 'bg-slate-100 text-slate-500 ring-1 ring-slate-200';
      break;
    default:
      break;
  }

  return (
    <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide ${colorClass}`}>
      {status}
    </span>
  );
};

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost' }> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) => {
  const baseStyle = "px-5 py-2.5 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed text-sm active:scale-95";
  let variantStyle = "";
  
  switch(variant) {
    case 'primary': 
      variantStyle = "bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-indigo-500/30 border border-transparent"; 
      break;
    case 'secondary': 
      variantStyle = "bg-slate-800 text-white hover:bg-slate-900 hover:shadow-lg hover:shadow-slate-500/20"; 
      break;
    case 'danger': 
      variantStyle = "bg-rose-500 text-white hover:bg-rose-600 hover:shadow-lg hover:shadow-rose-500/30"; 
      break;
    case 'outline': 
      variantStyle = "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 shadow-sm"; 
      break;
    case 'ghost': 
      variantStyle = "text-slate-600 hover:bg-slate-100 hover:text-slate-900"; 
      break;
  }

  return (
    <button className={`${baseStyle} ${variantStyle} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const StatusPipeline: React.FC<{ currentStatus: RequestStatus; onStatusClick?: (s: RequestStatus) => void }> = ({ currentStatus, onStatusClick }) => {
  const steps = [
    RequestStatus.NEW,
    RequestStatus.IN_PROGRESS,
    RequestStatus.REPAIRED,
    RequestStatus.SCRAP
  ];

  return (
    <div className="flex bg-slate-100 p-1 rounded-xl">
      {steps.map((step) => {
        const isActive = step === currentStatus;
        return (
          <button
            key={step}
            onClick={() => onStatusClick && onStatusClick(step)}
            disabled={!onStatusClick}
            className={`
              flex-1 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300
              ${isActive 
                ? 'bg-white text-violet-700 shadow-md transform scale-100' 
                : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50 scale-95'}
            `}
          >
            {step}
          </button>
        );
      })}
    </div>
  );
};
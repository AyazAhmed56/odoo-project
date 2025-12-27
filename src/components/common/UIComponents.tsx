import React from 'react';
import { RequestStatus, EquipmentStatus, RequestType } from '../../types';

export const Card: React.FC<{ children: React.ReactNode; className?: string; onClick?: () => void }> = ({ children, className = '', onClick }) => (
  <div 
    onClick={onClick} 
    className={`bg-white rounded-2xl shadow-lg border border-gray-100 p-6 ${onClick ? 'cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300' : ''} ${className}`}
  >
    {children}
  </div>
);

export const Badge: React.FC<{ status: string }> = ({ status }) => {
  let colorClass = 'bg-gray-100 text-gray-800 border border-gray-200';

  switch (status) {
    // Request Statuses
    case RequestStatus.NEW:
      colorClass = 'bg-gray-100 text-gray-700 border border-gray-300';
      break;
    case RequestStatus.IN_PROGRESS:
      colorClass = 'bg-[#094715]/10 text-[#094715] border border-[#094715]/20';
      break;
    case RequestStatus.REPAIRED:
      colorClass = 'bg-[#094715] text-white border border-[#094715]';
      break;
    case RequestStatus.SCRAP:
      colorClass = 'bg-black text-white border border-black';
      break;
    // Equipment Statuses
    case EquipmentStatus.ACTIVE:
      colorClass = 'bg-[#094715]/10 text-[#094715] border border-[#094715]/20';
      break;
    case EquipmentStatus.MAINTENANCE:
      colorClass = 'bg-orange-50 text-orange-700 border border-orange-200';
      break;
    case EquipmentStatus.SCRAPPED:
      colorClass = 'bg-gray-900 text-white border border-gray-900';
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
      variantStyle = "bg-[#094715] text-white hover:bg-[#06320e] shadow-md hover:shadow-lg border border-transparent"; 
      break;
    case 'secondary': 
      variantStyle = "bg-black text-white hover:bg-gray-900 hover:shadow-lg"; 
      break;
    case 'danger': 
      variantStyle = "bg-red-600 text-white hover:bg-red-700 hover:shadow-lg"; 
      break;
    case 'outline': 
      variantStyle = "bg-white border border-gray-200 text-black hover:bg-gray-50 hover:border-gray-300 shadow-sm"; 
      break;
    case 'ghost': 
      variantStyle = "text-gray-600 hover:bg-gray-100 hover:text-black"; 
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
    <div className="flex bg-gray-100 p-1 rounded-xl">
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
                ? 'bg-[#094715] text-white shadow-md transform scale-100' 
                : 'text-gray-500 hover:text-black hover:bg-gray-200/50 scale-95'}
            `}
          >
            {step}
          </button>
        );
      })}
    </div>
  );
};
import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Layout, Sidebar, LogOut, Wrench, Briefcase, Building2 } from 'lucide-react';
import { Role } from './types';

// Components
import EmployeeDashboard from './components/employee/EmployeeDashboard';
import CreateRequest from './components/employee/CreateRequest';
import MyEquipment from './components/employee/MyEquipment';
import MyRequests from './components/employee/MyRequests';
import TaskDetails from './components/technician/TaskDetails';
import TechnicianDashboard from './components/technician/TechnicianDashboard';
import TaskBoard from './components/technician/TaskBoard';
import CalendarView from './components/technician/CalendarView';
import WorkCenterScreen from './components/technician/WorkCenterScreen'; // NEW
import { LoginScreen } from './components/auth/LoginScreen';

// --- Simple Layout Components ---

const SidebarComponent: React.FC<{ role: Role; currentView: string; onViewChange: (v: string) => void; onLogout: () => void }> = ({ role, currentView, onViewChange, onLogout }) => {
  const empLinks = [
    { id: 'dashboard', label: 'Dashboard', icon: <Layout size={20} /> },
    { id: 'my_equipment', label: 'My Equipment', icon: <Briefcase size={20} /> },
    { id: 'my_requests', label: 'My Requests', icon: <Wrench size={20} /> },
  ];

  const techLinks = [
    { id: 'dashboard', label: 'Dashboard', icon: <Layout size={20} /> },
    { id: 'work_center', label: 'Work Center', icon: <Building2 size={20} /> }, // NEW LINK
    { id: 'board', label: 'Task Board', icon: <Wrench size={20} /> },
    { id: 'calendar', label: 'Calendar', icon: <Layout size={20} /> },
  ];

  const links = role === 'EMPLOYEE' ? empLinks : techLinks;

  const isActive = (linkId: string) => {
      if (linkId === 'dashboard' && currentView === 'dashboard') return true;
      if (linkId !== 'dashboard' && currentView.includes(linkId)) return true;
      return false;
  };

  return (
    <div className="w-64 bg-[#094715] text-white flex flex-col h-screen fixed left-0 top-0 z-10 shadow-2xl">
      
      <div className="p-6 z-10">
        <div className="flex items-center gap-3 font-bold text-xl tracking-tight">
          <div className="w-9 h-9 bg-white text-[#094715] rounded-xl flex items-center justify-center shadow-lg">
            <span className="font-extrabold text-lg">G</span>
          </div>
          GearGuard
        </div>
        <div className="mt-2 ml-12">
            <span className="text-[10px] bg-black/20 border border-white/10 px-2 py-0.5 rounded-full text-white/80 font-bold uppercase tracking-wider">{role}</span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4 z-10">
        {links.map(link => (
          <button
            key={link.id}
            onClick={() => onViewChange(link.id)}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group relative overflow-hidden ${
              isActive(link.id) 
                ? 'bg-white text-[#094715] shadow-md font-bold' 
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            <div className={`relative z-10 flex items-center gap-3`}>
                {link.icon}
                <span className="text-sm">{link.label}</span>
            </div>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10 z-10">
        <button onClick={onLogout} className="w-full flex items-center gap-3 px-4 py-3 text-white/70 hover:text-white hover:bg-white/10 rounded-xl transition-colors">
          <LogOut size={20} />
          <span className="font-medium text-sm">Log Out</span>
        </button>
      </div>
    </div>
  );
};

// --- Main App Content ---

const AppContent: React.FC = () => {
  const { currentUser, isAuthenticated, logout } = useApp();
  const [currentView, setCurrentView] = useState('dashboard');

  if (!isAuthenticated || !currentUser) {
    return <LoginScreen />;
  }

  // Simple Router Switch
  const renderView = () => {
    if (currentUser.role === 'EMPLOYEE') {
      if (currentView === 'dashboard') return <EmployeeDashboard onNavigate={setCurrentView} />;
      if (currentView === 'create_request') return <CreateRequest onBack={() => setCurrentView('dashboard')} />;
      if (currentView === 'my_equipment') return <MyEquipment onNavigate={setCurrentView} />;
      if (currentView === 'my_requests') return <MyRequests onNavigate={setCurrentView} />;
      
      if (currentView.startsWith('my_requests_filter:')) {
          const eqId = currentView.split(':')[1];
          return <MyRequests onNavigate={setCurrentView} filterEquipmentId={eqId} />;
      }
      
      if (currentView.startsWith('request_details:')) {
          const id = currentView.split(':')[1];
          return <TaskDetails requestId={id} onBack={() => setCurrentView('my_requests')} />;
      }
    } else {
      // Technician Routes
      if (currentView === 'dashboard') return <TechnicianDashboard onNavigate={setCurrentView} />;
      if (currentView === 'work_center') return <WorkCenterScreen onNavigate={setCurrentView} />; // New View
      if (currentView === 'board') return <TaskBoard onNavigate={setCurrentView} />;
      if (currentView === 'calendar') return <CalendarView onNavigate={setCurrentView} />; 
      if (currentView.startsWith('task_details:')) return <TaskDetails requestId={currentView.split(':')[1]} onBack={() => setCurrentView('board')} />;
    }
    return <div>View not found</div>;
  };

  const handleLogout = () => {
    logout();
    setCurrentView('dashboard');
  };

  return (
    <div className="min-h-screen font-sans flex bg-white">
      <SidebarComponent 
        role={currentUser.role} 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        onLogout={handleLogout}
      />
      
      <main className="flex-1 ml-64 p-8 lg:p-10 overflow-y-auto h-screen scroll-smooth">
        <div className="max-w-7xl mx-auto pb-10">
           {renderView()}
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
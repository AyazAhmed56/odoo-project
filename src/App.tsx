import React, { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { Layout, LogOut, Wrench, Briefcase } from "lucide-react";
import { Role } from "./types";

// Components
import EmployeeDashboard from "./components/employee/EmployeeDashboard";
import CreateRequest from "./components/employee/CreateRequest";
import MyEquipment from "./components/employee/MyEquipment";
import MyRequests from "./components/employee/MyRequests";
import TaskDetails from "./components/technician/TaskDetails";
import TechnicianDashboard from "./components/technician/TechnicianDashboard";
import TaskBoard from "./components/technician/TaskBoard";
import CalendarView from "./components/technician/CalendarView"; // NEW
import { LoginScreen } from "./components/auth/LoginScreen";

// --- Simple Layout Components ---

const SidebarComponent: React.FC<{
  role: Role;
  currentView: string;
  onViewChange: (v: string) => void;
  onLogout: () => void;
}> = ({ role, currentView, onViewChange, onLogout }) => {
  const empLinks = [
    { id: "dashboard", label: "Dashboard", icon: <Layout size={20} /> },
    {
      id: "my_equipment",
      label: "My Equipment",
      icon: <Briefcase size={20} />,
    },
    { id: "my_requests", label: "My Requests", icon: <Wrench size={20} /> },
  ];

  const techLinks = [
    { id: "dashboard", label: "Dashboard", icon: <Layout size={20} /> },
    { id: "board", label: "Task Board", icon: <Wrench size={20} /> },
    { id: "calendar", label: "Calendar", icon: <Layout size={20} /> },
  ];

  const links = role === "EMPLOYEE" ? empLinks : techLinks;

  // Check simple startsWith to highlight active parent menu
  const isActive = (linkId: string) => {
    if (linkId === "dashboard" && currentView === "dashboard") return true;
    if (linkId !== "dashboard" && currentView.includes(linkId)) return true;
    return false;
  };

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col h-screen fixed left-0 top-0 z-10 border-r border-slate-800 shadow-2xl">
      {/* Subtle Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-950 pointer-events-none z-0"></div>

      <div className="p-6 z-10">
        <div className="flex items-center gap-3 font-bold text-xl tracking-tight">
          <div className="w-9 h-9 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <span className="text-white">G</span>
          </div>
          GearGuard
        </div>
        <div className="mt-2 ml-12">
          <span className="text-[10px] bg-slate-800 border border-slate-700 px-2 py-0.5 rounded-full text-slate-300 font-bold uppercase tracking-wider">
            {role}
          </span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4 z-10">
        {links.map((link) => (
          <button
            key={link.id}
            onClick={() => onViewChange(link.id)}
            className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group relative overflow-hidden ${
              isActive(link.id)
                ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md"
                : "text-slate-400 hover:text-white hover:bg-slate-800"
            }`}
          >
            <div className={`relative z-10 flex items-center gap-3`}>
              {link.icon}
              <span className="font-medium text-sm">{link.label}</span>
            </div>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800 z-10">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors"
        >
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
  const [currentView, setCurrentView] = useState("dashboard");

  if (!isAuthenticated || !currentUser) {
    return <LoginScreen />;
  }

  // Simple Router Switch
  const renderView = () => {
    if (currentUser.role === "EMPLOYEE") {
      if (currentView === "dashboard")
        return <EmployeeDashboard onNavigate={setCurrentView} />;
      if (currentView === "create_request")
        return <CreateRequest onBack={() => setCurrentView("dashboard")} />;
      if (currentView === "my_equipment")
        return <MyEquipment onNavigate={setCurrentView} />;
      if (currentView === "my_requests")
        return <MyRequests onNavigate={setCurrentView} />;

      // Filtered Request Route
      if (currentView.startsWith("my_requests_filter:")) {
        const eqId = currentView.split(":")[1];
        return (
          <MyRequests onNavigate={setCurrentView} filterEquipmentId={eqId} />
        );
      }

      if (currentView.startsWith("request_details:")) {
        const id = currentView.split(":")[1];
        return (
          <TaskDetails
            requestId={id}
            onBack={() => setCurrentView("my_requests")}
          />
        );
      }
    } else {
      if (currentView === "dashboard")
        return <TechnicianDashboard onNavigate={setCurrentView} />;
      if (currentView === "board")
        return <TaskBoard onNavigate={setCurrentView} />;
      if (currentView === "calendar")
        return <CalendarView onNavigate={setCurrentView} />; // New Calendar View
      if (currentView.startsWith("task_details:"))
        return (
          <TaskDetails
            requestId={currentView.split(":")[1]}
            onBack={() => setCurrentView("board")}
          />
        );
    }
    return <div>View not found</div>;
  };

  const handleLogout = () => {
    logout();
    setCurrentView("dashboard");
  };

  return (
    <div className="min-h-screen font-sans flex bg-[#f8fafc]">
      <SidebarComponent
        role={currentUser.role}
        currentView={currentView}
        onViewChange={setCurrentView}
        onLogout={handleLogout}
      />

      <main className="flex-1 ml-64 p-8 lg:p-10 overflow-y-auto h-screen scroll-smooth">
        <div className="max-w-7xl mx-auto pb-10">{renderView()}</div>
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

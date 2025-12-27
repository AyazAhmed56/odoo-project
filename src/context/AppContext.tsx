import React, { createContext, useContext, useState } from 'react';
import type { 
  Equipment, 
  MaintenanceRequest, 
  User, 
  Role, 
  Category, 
  EquipmentStatus, 
  RequestStatus, 
  RequestType 
} from '../../types';

// --- Mock Data ---

const MOCK_USERS: User[] = [
  { id: 'emp1', name: 'Alice Johnson', email: 'alice@odoo.com', role: 'EMPLOYEE' },
  { id: 'tech1', name: 'Bob Smith', email: 'bob@odoo.com', role: 'TECHNICIAN', specialization: Category.PRINTER }, // Bob handles everything in this demo
];

const MOCK_EQUIPMENT: Equipment[] = [
  // Alice's Equipment
  { 
    id: 'eq1', 
    name: 'HP LaserJet Pro', 
    category: Category.PRINTER, 
    location: 'Floor 2, Room 204', 
    status: EquipmentStatus.ACTIVE, 
    assignedToUserId: 'emp1',
    serialNumber: 'HP-9928-XJ',
    department: 'Administration',
    warrantyExpiration: '2024-12-31'
  },
  { 
    id: 'eq2', 
    name: 'Dell XPS 15', 
    category: Category.COMPUTER, 
    location: 'Floor 2, Desk 12', 
    status: EquipmentStatus.ACTIVE, 
    assignedToUserId: 'emp1',
    serialNumber: 'DEL-XPS-7741',
    department: 'Sales',
    warrantyExpiration: '2025-05-20'
  },
  { 
    id: 'eq4', 
    name: 'Office Chair Ergo', 
    category: Category.FURNITURE, 
    location: 'Floor 2, Desk 12', 
    status: EquipmentStatus.SCRAPPED, 
    assignedToUserId: 'emp1',
    serialNumber: 'FUR-CH-0021',
    department: 'Sales',
    warrantyExpiration: '2022-01-01'
  },
  { 
    id: 'eq5', 
    name: 'MacBook Pro M2', 
    category: Category.COMPUTER, 
    location: 'Floor 2, Desk 12', 
    status: EquipmentStatus.ACTIVE, 
    assignedToUserId: 'emp1',
    serialNumber: 'APL-MBP-9988',
    department: 'Sales',
    warrantyExpiration: '2026-08-15'
  },
  { 
    id: 'eq12', 
    name: 'Ubiquiti Access Point', 
    category: Category.WIFI, 
    location: 'Floor 2, Hallway South', 
    status: EquipmentStatus.ACTIVE, 
    assignedToUserId: 'emp1',
    serialNumber: 'UBNT-AP-5541',
    department: 'IT Infrastructure',
    warrantyExpiration: '2024-03-10'
  },
];

const MOCK_REQUESTS: MaintenanceRequest[] = [
  {
    id: 'req1',
    equipmentId: 'eq1',
    equipmentName: 'HP LaserJet Pro',
    equipmentCategory: Category.PRINTER,
    reportedByUserId: 'emp1',
    assignedTechnicianId: 'tech1', // Assigned to Bob
    title: 'Paper Jam Error',
    description: 'Printer keeps showing error code E-404 on tray 2.',
    type: RequestType.CORRECTIVE,
    status: RequestStatus.NEW,
    priority: 'High',
    dateCreated: '2023-10-25T09:00:00Z',
  },
  {
    id: 'req3',
    equipmentId: 'eq4',
    equipmentName: 'Office Chair Ergo',
    equipmentCategory: Category.FURNITURE,
    reportedByUserId: 'emp1',
    assignedTechnicianId: 'tech1', // Assigned to Bob
    title: 'Broken Wheel',
    description: 'One wheel fell off.',
    type: RequestType.CORRECTIVE,
    status: RequestStatus.SCRAP,
    priority: 'Low',
    dateCreated: '2023-09-15T10:00:00Z',
    dateCompleted: '2023-09-16T11:00:00Z',
    hoursSpent: 1,
    technicianNotes: 'Cannot be repaired. Scrapped.'
  },
  // Add a Preventive Request for Calendar Demo
  {
    id: 'req4',
    equipmentId: 'eq2',
    equipmentName: 'Dell XPS 15',
    equipmentCategory: Category.COMPUTER,
    reportedByUserId: 'emp1',
    assignedTechnicianId: 'tech1',
    title: 'Annual Thermal Paste Check',
    description: 'Preventive maintenance for laptop cooling system.',
    type: RequestType.PREVENTIVE,
    status: RequestStatus.NEW,
    priority: 'Medium',
    dateCreated: '2023-10-26T09:00:00Z',
    dateScheduled: new Date().toISOString().split('T')[0], // Scheduled for today
  }
];

interface AppContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  users: User[];
  equipment: Equipment[];
  requests: MaintenanceRequest[];
  login: (name: string, email: string, role: Role) => void;
  logout: () => void;
  createRequest: (req: Omit<MaintenanceRequest, 'id' | 'status' | 'dateCreated' | 'assignedTechnicianId'>) => void;
  updateRequestStatus: (id: string, status: RequestStatus, notes?: string, hours?: number) => void;
  getTechnicianStats: () => { assigned: number; inProgress: number; completed: number };
  getEmployeeStats: () => { totalEquipment: number; raised: number; inProgress: number; completed: number };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [equipment, setEquipment] = useState<Equipment[]>(MOCK_EQUIPMENT);
  const [requests, setRequests] = useState<MaintenanceRequest[]>(MOCK_REQUESTS);

  const login = (name: string, email: string, role: Role) => {
    // Exact match for the 2 demo users
    const existingUser = MOCK_USERS.find(u => 
      (u.email && u.email.toLowerCase() === email.toLowerCase())
    );

    if (existingUser) {
      setCurrentUser(existingUser);
    } else {
      // Fallback for random signups (assigning them to emp1 data logic mostly)
      const newUser: User = {
        id: `user-${Date.now()}`,
        name: name,
        email: email,
        role: role,
        specialization: role === 'TECHNICIAN' ? Category.PRINTER : undefined
      };
      setCurrentUser(newUser);

      // Give new employees stuff so they can test
      if (role === 'EMPLOYEE') {
        const starterKit: Equipment[] = [
            { 
              id: `eq-${Date.now()}-1`, 
              name: 'ThinkPad X1 Carbon', 
              category: Category.COMPUTER, 
              location: 'Desk A1', 
              status: EquipmentStatus.ACTIVE, 
              assignedToUserId: newUser.id,
              serialNumber: `TP-${Date.now()}`,
              department: 'General',
              warrantyExpiration: '2025-01-01'
            },
            { 
              id: `eq-${Date.now()}-2`, 
              name: 'Canon ImageClass', 
              category: Category.PRINTER, 
              location: 'Desk A1', 
              status: EquipmentStatus.ACTIVE, 
              assignedToUserId: newUser.id,
              serialNumber: `CN-${Date.now()}`,
              department: 'General',
              warrantyExpiration: '2025-01-01'
            },
        ];
        setEquipment(prev => [...prev, ...starterKit]);
      }
    }
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
  };

  const createRequest = (reqData: Omit<MaintenanceRequest, 'id' | 'status' | 'dateCreated' | 'assignedTechnicianId'>) => {
    // DEMO LOGIC: Always assign to Bob (tech1) so the state is shared immediately
    const bob = MOCK_USERS.find(u => u.id === 'tech1');
    
    const newRequest: MaintenanceRequest = {
      ...reqData,
      id: `req-${Date.now()}`,
      status: RequestStatus.NEW,
      dateCreated: new Date().toISOString(),
      assignedTechnicianId: bob ? bob.id : 'tech1', // FORCE ASSIGNMENT TO BOB
    };
    setRequests(prev => [newRequest, ...prev]);
    
    // Update equipment status
    setEquipment(prev => prev.map(eq => 
      eq.id === reqData.equipmentId ? { ...eq, status: EquipmentStatus.MAINTENANCE } : eq
    ));
  };

  const updateRequestStatus = (id: string, status: RequestStatus, notes?: string, hours?: number) => {
    setRequests(prev => prev.map(req => {
      if (req.id !== id) return req;
      
      const updatedReq = {
        ...req,
        status,
        technicianNotes: notes !== undefined ? notes : req.technicianNotes,
        hoursSpent: hours !== undefined ? hours : req.hoursSpent,
        dateCompleted: (status === RequestStatus.REPAIRED || status === RequestStatus.SCRAP) ? new Date().toISOString() : undefined
      };
      
      return updatedReq;
    }));

    // If scrapped or repaired, update equipment status globally
    if (status === RequestStatus.SCRAP) {
      const req = requests.find(r => r.id === id);
      if (req) {
        setEquipment(prev => prev.map(eq => 
          eq.id === req.equipmentId ? { ...eq, status: EquipmentStatus.SCRAPPED } : eq
        ));
      }
    } else if (status === RequestStatus.REPAIRED) {
      const req = requests.find(r => r.id === id);
      if (req) {
         setEquipment(prev => prev.map(eq => 
          eq.id === req.equipmentId ? { ...eq, status: EquipmentStatus.ACTIVE } : eq
        ));
      }
    }
  };

  const getTechnicianStats = () => {
    // For Bob, he sees everything assigned to tech1
    const myTasks = requests.filter(r => r.assignedTechnicianId === 'tech1'); 
    return {
      assigned: myTasks.filter(r => r.status === RequestStatus.NEW).length,
      inProgress: myTasks.filter(r => r.status === RequestStatus.IN_PROGRESS).length,
      completed: myTasks.filter(r => r.status === RequestStatus.REPAIRED || r.status === RequestStatus.SCRAP).length,
    };
  };

  const getEmployeeStats = () => {
    const userIdToCheck = currentUser?.id || 'emp1';
    const myEq = equipment.filter(e => e.assignedToUserId === userIdToCheck);
    const myReq = requests.filter(r => r.reportedByUserId === userIdToCheck);
    return {
      totalEquipment: myEq.length,
      raised: myReq.length,
      inProgress: myReq.filter(r => r.status === RequestStatus.IN_PROGRESS || r.status === RequestStatus.NEW).length,
      completed: myReq.filter(r => r.status === RequestStatus.REPAIRED || r.status === RequestStatus.SCRAP).length,
    };
  };

  return (
    <AppContext.Provider value={{ 
      currentUser, 
      isAuthenticated,
      users: MOCK_USERS,
      equipment, 
      requests, 
      login,
      logout, 
      createRequest, 
      updateRequestStatus,
      getTechnicianStats,
      getEmployeeStats
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Equipment, 
  MaintenanceRequest, 
  User, 
  Role, 
  Category, 
  EquipmentStatus, 
  RequestStatus, 
  RequestType,
  WorkCenter
} from '../types';

// --- Mock Data ---

const MOCK_WORK_CENTERS: WorkCenter[] = [
  { 
    id: 'wc-it', 
    name: 'IT Support & Infrastructure', 
    code: 'IT-001',
    tags: ['Standard', 'Digital'],
    alternativeWorkCenterIds: [],
    costPerHour: 45.00,
    capacity: 10,
    timeEfficiency: 95.00,
    oeeTarget: 85.00,
    description: 'Handles computers, printers, network, and software assets.', 
    isActive: true,
    createdAt: '2023-01-01'
  },
  { 
    id: 'wc-fac', 
    name: 'Facilities & Furniture', 
    code: 'FAC-002',
    tags: ['Physical', 'Heavy'],
    alternativeWorkCenterIds: ['wc-it'],
    costPerHour: 30.00,
    capacity: 5,
    timeEfficiency: 88.50,
    oeeTarget: 80.00,
    description: 'Responsible for desks, chairs, lighting, and general repairs.', 
    isActive: true,
    createdAt: '2023-01-01'
  },
  { 
    id: 'wc-asm', 
    name: 'Assembly Line 1', 
    code: 'ASM-101',
    tags: ['Production', 'Critical'],
    alternativeWorkCenterIds: ['wc-fac'],
    costPerHour: 120.00,
    capacity: 50,
    timeEfficiency: 100.00,
    oeeTarget: 92.50,
    description: 'Main product assembly line.', 
    isActive: true,
    createdAt: '2023-03-15'
  },
  { 
    id: 'wc-drl', 
    name: 'Drill Station 1', 
    code: 'DRL-05',
    tags: ['Machining'],
    alternativeWorkCenterIds: [],
    costPerHour: 65.50,
    capacity: 1,
    timeEfficiency: 100.00,
    oeeTarget: 75.00,
    description: 'High precision drilling station.', 
    isActive: true,
    createdAt: '2023-03-15'
  }
];

const MOCK_USERS: User[] = [
  { id: 'emp1', name: 'Alice Johnson', email: 'alice@odoo.com', role: 'EMPLOYEE' },
  { 
    id: 'tech1', 
    name: 'Bob Smith', 
    email: 'bob@odoo.com', 
    role: 'TECHNICIAN', 
    specialization: Category.PRINTER,
    workCenterId: 'wc-it' // Bob is in IT
  },
  { 
    id: 'tech2', 
    name: 'Charlie Facilities', 
    email: 'charlie@odoo.com', 
    role: 'TECHNICIAN', 
    specialization: Category.FURNITURE,
    workCenterId: 'wc-fac' // Charlie is in Facilities
  }
];

const MOCK_EQUIPMENT: Equipment[] = [
  { 
    id: 'eq1', 
    name: 'HP LaserJet Pro', 
    category: Category.PRINTER, 
    location: 'Floor 2, Room 204', 
    status: EquipmentStatus.ACTIVE, 
    assignedToUserId: 'emp1',
    workCenterId: 'wc-it', // Routed to IT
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
    workCenterId: 'wc-it', // Routed to IT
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
    workCenterId: 'wc-fac', // Routed to Facilities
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
    workCenterId: 'wc-it',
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
    workCenterId: 'wc-it',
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
    assignedTechnicianId: 'tech1', 
    workCenterId: 'wc-it',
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
    assignedTechnicianId: 'tech1',
    workCenterId: 'wc-fac',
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
  {
    id: 'req4',
    equipmentId: 'eq2',
    equipmentName: 'Dell XPS 15',
    equipmentCategory: Category.COMPUTER,
    reportedByUserId: 'emp1',
    assignedTechnicianId: 'tech1',
    workCenterId: 'wc-it',
    title: 'Annual Thermal Paste Check',
    description: 'Preventive maintenance for laptop cooling system.',
    type: RequestType.PREVENTIVE,
    status: RequestStatus.NEW,
    priority: 'Medium',
    dateCreated: '2023-10-26T09:00:00Z',
    dateScheduled: new Date().toISOString().split('T')[0],
  }
];

interface AppContextType {
  currentUser: User | null;
  isAuthenticated: boolean;
  users: User[];
  equipment: Equipment[];
  requests: MaintenanceRequest[];
  workCenters: WorkCenter[];
  login: (name: string, email: string, role: Role) => void;
  logout: () => void;
  createRequest: (req: Omit<MaintenanceRequest, 'id' | 'status' | 'dateCreated' | 'assignedTechnicianId' | 'workCenterId'>) => void;
  updateRequestStatus: (id: string, status: RequestStatus, notes?: string, hours?: number) => void;
  addWorkCenter: (wc: WorkCenter) => void;
  updateWorkCenter: (wc: WorkCenter) => void;
  getTechnicianStats: () => { assigned: number; inProgress: number; completed: number };
  getEmployeeStats: () => { totalEquipment: number; raised: number; inProgress: number; completed: number };
  getFilteredRequests: () => MaintenanceRequest[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [equipment, setEquipment] = useState<Equipment[]>(MOCK_EQUIPMENT);
  const [requests, setRequests] = useState<MaintenanceRequest[]>(MOCK_REQUESTS);
  const [workCenters, setWorkCenters] = useState<WorkCenter[]>(MOCK_WORK_CENTERS);

  const login = (name: string, email: string, role: Role) => {
    const existingUser = MOCK_USERS.find(u => 
      (u.email && u.email.toLowerCase() === email.toLowerCase())
    );

    if (existingUser) {
      setCurrentUser(existingUser);
    } else {
      const newUser: User = {
        id: `user-${Date.now()}`,
        name: name,
        email: email,
        role: role,
        // Default assignment for demo new users
        workCenterId: role === 'TECHNICIAN' ? 'wc-it' : undefined
      };
      setCurrentUser(newUser);

      if (role === 'EMPLOYEE') {
        const starterKit: Equipment[] = [
            { 
              id: `eq-${Date.now()}-1`, 
              name: 'ThinkPad X1 Carbon', 
              category: Category.COMPUTER, 
              location: 'Desk A1', 
              status: EquipmentStatus.ACTIVE, 
              assignedToUserId: newUser.id,
              workCenterId: 'wc-it',
              serialNumber: `TP-${Date.now()}`,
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

  const createRequest = (reqData: Omit<MaintenanceRequest, 'id' | 'status' | 'dateCreated' | 'assignedTechnicianId' | 'workCenterId'>) => {
    // 1. Find equipment to get correct Work Center
    const targetEq = equipment.find(e => e.id === reqData.equipmentId);
    if (!targetEq) return;

    // 2. Auto-assign to work center based on equipment
    const workCenterId = targetEq.workCenterId;

    // 3. Round-robin or default assignment logic could go here. 
    // For demo, we assign to 'unassigned' initially, or a default tech in that center.
    const defaultTech = MOCK_USERS.find(u => u.role === 'TECHNICIAN' && u.workCenterId === workCenterId);

    const newRequest: MaintenanceRequest = {
      ...reqData,
      id: `req-${Date.now()}`,
      workCenterId: workCenterId,
      status: RequestStatus.NEW,
      dateCreated: new Date().toISOString(),
      assignedTechnicianId: defaultTech ? defaultTech.id : 'unassigned', 
    };
    setRequests(prev => [newRequest, ...prev]);
    
    setEquipment(prev => prev.map(eq => 
      eq.id === reqData.equipmentId ? { ...eq, status: EquipmentStatus.MAINTENANCE } : eq
    ));
  };

  const updateRequestStatus = (id: string, status: RequestStatus, notes?: string, hours?: number) => {
    setRequests(prev => prev.map(req => {
      if (req.id !== id) return req;
      
      return {
        ...req,
        status,
        technicianNotes: notes !== undefined ? notes : req.technicianNotes,
        hoursSpent: hours !== undefined ? hours : req.hoursSpent,
        dateCompleted: (status === RequestStatus.REPAIRED || status === RequestStatus.SCRAP) ? new Date().toISOString() : undefined
      };
    }));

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

  const addWorkCenter = (wc: WorkCenter) => {
    setWorkCenters(prev => [...prev, wc]);
  };

  const updateWorkCenter = (wc: WorkCenter) => {
    setWorkCenters(prev => prev.map(w => w.id === wc.id ? wc : w));
  };

  // Helper to filter requests based on Role and Work Center
  const getFilteredRequests = () => {
    if (!currentUser) return [];
    if (currentUser.role === 'EMPLOYEE') {
      return requests.filter(r => r.reportedByUserId === currentUser.id);
    }
    // Technician: Only see requests in their Work Center
    return requests.filter(r => r.workCenterId === currentUser.workCenterId);
  };

  const getTechnicianStats = () => {
    // Only count stats for the Technician's Work Center
    const myWorkCenterRequests = getFilteredRequests(); 
    return {
      assigned: myWorkCenterRequests.filter(r => r.status === RequestStatus.NEW).length,
      inProgress: myWorkCenterRequests.filter(r => r.status === RequestStatus.IN_PROGRESS).length,
      completed: myWorkCenterRequests.filter(r => r.status === RequestStatus.REPAIRED || r.status === RequestStatus.SCRAP).length,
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
      workCenters, 
      login,
      logout, 
      createRequest, 
      updateRequestStatus,
      addWorkCenter,
      updateWorkCenter,
      getTechnicianStats,
      getEmployeeStats,
      getFilteredRequests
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
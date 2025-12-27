export type Role = 'EMPLOYEE' | 'TECHNICIAN';

export enum Category {
  PRINTER = 'Printer',
  COMPUTER = 'Computer',
  WIFI = 'WiFi',
  FURNITURE = 'Furniture'
}

export enum EquipmentStatus {
  ACTIVE = 'Active',
  SCRAPPED = 'Scrapped',
  MAINTENANCE = 'Under Maintenance'
}

export enum RequestStatus {
  NEW = 'New',
  IN_PROGRESS = 'In Progress',
  REPAIRED = 'Repaired',
  SCRAP = 'Scrap'
}

export enum RequestType {
  CORRECTIVE = 'Corrective',
  PREVENTIVE = 'Preventive'
}

export interface Equipment {
  id: string;
  name: string;
  category: Category;
  location: string;
  status: EquipmentStatus;
  assignedToUserId: string;
  image?: string;
  // New Fields per PDF
  serialNumber: string;
  department: string;
  warrantyExpiration: string;
}

export interface MaintenanceRequest {
  id: string;
  equipmentId: string;
  equipmentName: string;
  equipmentCategory: Category;
  reportedByUserId: string;
  assignedTechnicianId: string;
  title: string;
  description: string;
  type: RequestType;
  status: RequestStatus;
  priority: 'Low' | 'Medium' | 'High';
  dateCreated: string;
  dateScheduled?: string; // For preventive
  dateCompleted?: string;
  technicianNotes?: string;
  hoursSpent?: number;
}

export interface User {
  id: string;
  name: string;
  email?: string;
  role: Role;
  specialization?: Category; // For technicians
}
/**
 * Service types for FixMitra repair store
 */

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ServiceCategory;
  duration: number; // in minutes
}

export type ServiceCategory = 
  | "mobile"
  | "laptop"
  | "tablet"
  | "accessories"
  | "other";

export interface Appointment {
  id: string;
  serviceId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  date: Date;
  status: AppointmentStatus;
  notes?: string;
}

export type AppointmentStatus = 
  | "pending"
  | "confirmed"
  | "in-progress"
  | "completed"
  | "cancelled";

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: Date;
  appointmentCount: number;
}

export interface RepairJob {
  id: string;
  appointmentId: string;
  description: string;
  status: RepairStatus;
  estimatedCost: number;
  actualCost?: number;
  startDate: Date;
  completionDate?: Date;
  notes?: string;
}

export type RepairStatus =
  | "assessment"
  | "in-progress"
  | "on-hold"
  | "completed"
  | "failed";

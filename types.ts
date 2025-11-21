export enum UserRole {
  ADMIN = 'admin',
  AGENT = 'agent'
}

export enum StatusType {
  LEAD = 'Lead',
  NEGOTIATION = 'Negotiation',
  SOLD = 'Sold',
  CLOSED = 'Closed',
  INACTIVE = 'Inactive'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  token?: string;
}

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  status: StatusType;
  assignedAgentId?: string;
  budget: number;
  notes?: string;
  createdAt: string;
}

export interface Product {
  id: string;
  title: string;
  address: string;
  price: number;
  status: StatusType;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  imageUrl?: string;
  assignedAgentId?: string;
}

export interface Agent {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  active: boolean;
  salesVolume: number;
}

export interface Status {
  id: string;
  label: string;
  color: string;
  type: StatusType;
}
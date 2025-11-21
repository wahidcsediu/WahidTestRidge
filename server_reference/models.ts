// ---------------------------------------------------------
// NOTE: This code is for the Backend Server setup.
// It does not run in the browser. Copy this to your Node.js project.
// ---------------------------------------------------------

import mongoose, { Schema, Document } from 'mongoose';

// --- User Model (Agent/Admin) ---
export interface IUser extends Document {
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
  role: 'admin' | 'agent';
  active: boolean;
  salesVolume: number;
}

const UserSchema = new Schema<IUser>({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['admin', 'agent'], default: 'agent' },
  active: { type: Boolean, default: true },
  salesVolume: { type: Number, default: 0 }
}, { timestamps: true });

export const User = mongoose.model<IUser>('User', UserSchema);

// --- Customer Model ---
export interface ICustomer extends Document {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  status: string;
  assignedAgent: mongoose.Types.ObjectId;
  budget: number;
  notes: string;
}

const CustomerSchema = new Schema<ICustomer>({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  status: { type: String, default: 'Lead' },
  assignedAgent: { type: Schema.Types.ObjectId, ref: 'User' },
  budget: { type: Number },
  notes: { type: String }
}, { timestamps: true });

export const Customer = mongoose.model<ICustomer>('Customer', CustomerSchema);

// --- Product (Property) Model ---
export interface IProduct extends Document {
  title: string;
  address: string;
  price: number;
  status: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  imageUrl: string;
  assignedAgent: mongoose.Types.ObjectId;
}

const ProductSchema = new Schema<IProduct>({
  title: { type: String, required: true },
  address: { type: String, required: true },
  price: { type: Number, required: true },
  status: { type: String, default: 'Available' },
  bedrooms: { type: Number },
  bathrooms: { type: Number },
  sqft: { type: Number },
  imageUrl: { type: String },
  assignedAgent: { type: Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export const Product = mongoose.model<IProduct>('Product', ProductSchema);
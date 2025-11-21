// ---------------------------------------------------------
// NOTE: This code is for the Backend Server setup.
// It does not run in the browser. Copy this to your Node.js project.
// ---------------------------------------------------------

import { Request, Response } from 'express';
import { User, Customer, Product } from './models'; // Assume models are in same folder
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';

// --- Auth Controller ---
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });
    
    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
    
    res.json({ token, user: { id: user._id, name: user.firstName, role: user.role } });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// --- Customer Controller ---
export const getCustomers = async (req: Request, res: Response) => {
  try {
    // Admin sees all, Agent sees assigned (logic simplified here)
    const customers = await Customer.find().sort({ createdAt: -1 });
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching customers' });
  }
};

export const createCustomer = async (req: Request, res: Response) => {
  try {
    const newCustomer = new Customer(req.body);
    await newCustomer.save();
    res.status(201).json(newCustomer);
  } catch (error) {
    res.status(400).json({ message: 'Error creating customer' });
  }
};

// --- Product Controller ---
export const getProducts = async (req: Request, res: Response) => {
    try {
      const products = await Product.find().sort({ createdAt: -1 });
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching products' });
    }
};
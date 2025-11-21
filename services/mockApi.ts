import { User, UserRole, Customer, Product, Agent, StatusType } from '../types';
import { MOCK_DELAY } from '../constants';

// Helper to simulate async delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock Data Storage (In memory for session, ideally would use localStorage for persistence in a real demo)
// Initializing with some empty arrays as requested, but adding the Admin/Agent for login.

const MOCK_USERS: User[] = [
  { id: '1', name: 'System Admin', email: 'admin@user.com', role: UserRole.ADMIN },
  { id: '2', name: 'John Agent', email: 'agent@user.com', role: UserRole.AGENT },
];

// Mock Database
class MockDatabase {
  customers: Customer[] = [];
  products: Product[] = [];
  agents: Agent[] = [
    { id: '2', firstName: 'John', lastName: 'Agent', email: 'agent@user.com', phone: '555-0101', active: true, salesVolume: 1500000 }
  ];

  constructor() {
    // Load from local storage if available to persist between reloads
    const storedCustomers = localStorage.getItem('rp_customers');
    const storedProducts = localStorage.getItem('rp_products');
    const storedAgents = localStorage.getItem('rp_agents');

    if (storedCustomers) this.customers = JSON.parse(storedCustomers);
    if (storedProducts) this.products = JSON.parse(storedProducts);
    if (storedAgents && JSON.parse(storedAgents).length > 1) this.agents = JSON.parse(storedAgents);
  }

  persist() {
    localStorage.setItem('rp_customers', JSON.stringify(this.customers));
    localStorage.setItem('rp_products', JSON.stringify(this.products));
    localStorage.setItem('rp_agents', JSON.stringify(this.agents));
  }
}

const db = new MockDatabase();

export const api = {
  auth: {
    login: async (email: string, password: string): Promise<User> => {
      await delay(MOCK_DELAY);
      // Hardcoded validation as requested
      if (password !== '123456') throw new Error('Invalid credentials');
      
      const user = MOCK_USERS.find(u => u.email === email);
      if (!user) throw new Error('User not found');
      
      return { ...user, token: 'mock-jwt-token-xyz' };
    }
  },
  
  customers: {
    getAll: async (): Promise<Customer[]> => {
      await delay(MOCK_DELAY);
      return [...db.customers];
    },
    create: async (data: Omit<Customer, 'id' | 'createdAt'>): Promise<Customer> => {
      await delay(MOCK_DELAY);
      const newCustomer: Customer = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString()
      };
      db.customers.push(newCustomer);
      db.persist();
      return newCustomer;
    },
    delete: async (id: string): Promise<void> => {
        await delay(MOCK_DELAY);
        db.customers = db.customers.filter(c => c.id !== id);
        db.persist();
    }
  },

  products: {
    getAll: async (): Promise<Product[]> => {
      await delay(MOCK_DELAY);
      return [...db.products];
    },
    create: async (data: Omit<Product, 'id'>): Promise<Product> => {
      await delay(MOCK_DELAY);
      const newProduct: Product = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
      };
      db.products.push(newProduct);
      db.persist();
      return newProduct;
    },
    delete: async (id: string): Promise<void> => {
        await delay(MOCK_DELAY);
        db.products = db.products.filter(p => p.id !== id);
        db.persist();
    }
  },

  agents: {
    getAll: async (): Promise<Agent[]> => {
      await delay(MOCK_DELAY);
      return [...db.agents];
    },
    create: async (data: Omit<Agent, 'id' | 'salesVolume'>): Promise<Agent> => {
      await delay(MOCK_DELAY);
      const newAgent: Agent = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        salesVolume: 0
      };
      db.agents.push(newAgent);
      db.persist();
      return newAgent;
    },
    delete: async (id: string): Promise<void> => {
      await delay(MOCK_DELAY);
      db.agents = db.agents.filter(a => a.id !== id);
      db.persist();
    }
  },
  
  // Utils to seed data for testing
  seed: async () => {
    if (db.customers.length > 0) return;
    
    const customers: Customer[] = [
        { id: 'c1', firstName: 'Alice', lastName: 'Vance', email: 'alice@test.com', phone: '555-1234', status: StatusType.LEAD, budget: 450000, createdAt: new Date().toISOString() },
        { id: 'c2', firstName: 'Robert', lastName: 'Chen', email: 'rob@test.com', phone: '555-5678', status: StatusType.NEGOTIATION, budget: 850000, createdAt: new Date().toISOString() },
        { id: 'c3', firstName: 'Sarah', lastName: 'Miller', email: 'sarah@test.com', phone: '555-9999', status: StatusType.SOLD, budget: 1200000, createdAt: new Date().toISOString() },
    ];
    
    const products: Product[] = [
        { id: 'p1', title: 'Modern Loft', address: '123 Downtown Ave', price: 450000, status: StatusType.LEAD, bedrooms: 2, bathrooms: 2, sqft: 1200 },
        { id: 'p2', title: 'Suburban Family Home', address: '45 Maple Dr', price: 850000, status: StatusType.NEGOTIATION, bedrooms: 4, bathrooms: 3, sqft: 2400 },
    ];
    
    db.customers = customers;
    db.products = products;
    db.persist();
    
    // Force reload to reflect changes
    window.location.reload();
  }
};
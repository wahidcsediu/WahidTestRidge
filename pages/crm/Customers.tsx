import React, { useEffect, useState } from 'react';
import { api } from '../../services/mockApi';
import { Customer, StatusType } from '../../types';
import { Button } from '../../components/ui/Button';
import { Plus, Phone, Mail, Trash2 } from 'lucide-react';
import { STATUS_COLORS } from '../../constants';
import { motion } from 'framer-motion';

export const Customers: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCustomers = async () => {
    setLoading(true);
    const data = await api.customers.getAll();
    setCustomers(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  const handleDelete = async (id: string) => {
    if(window.confirm('Are you sure?')) {
        await api.customers.delete(id);
        fetchCustomers();
    }
  };

  const handleSeed = async () => {
      await api.seed();
      fetchCustomers();
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
            <h2 className="text-2xl font-bold text-white font-serif">Customers</h2>
            <p className="text-neutral-400 text-sm">Manage leads and client relationships</p>
        </div>
        <div className="flex space-x-3">
            {customers.length === 0 && <Button variant="outline" onClick={handleSeed}>Seed Data</Button>}
            <Button icon={<Plus size={16} />}>Add Customer</Button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-neutral-500">Loading CRM Data...</div>
      ) : customers.length === 0 ? (
         <div className="text-center py-20 border border-dashed border-neutral-800 rounded-xl">
            <p className="text-neutral-400">No customers found.</p>
            <p className="text-xs text-neutral-600 mt-2">Click "Seed Data" to generate test records.</p>
         </div>
      ) : (
        <div className="bg-neutral-900/50 border border-neutral-800 rounded-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-800 bg-neutral-900/80 text-xs uppercase text-neutral-500 tracking-wider">
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Contact</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Budget</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer, i) => (
                <motion.tr 
                    key={customer.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-neutral-800/50 hover:bg-neutral-800/30 transition-colors"
                >
                  <td className="p-4">
                    <div className="font-medium text-white">{customer.firstName} {customer.lastName}</div>
                    <div className="text-xs text-neutral-500">Added {new Date(customer.createdAt).toLocaleDateString()}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-col space-y-1 text-sm">
                        <div className="flex items-center text-neutral-400"><Mail size={12} className="mr-2"/> {customer.email}</div>
                        <div className="flex items-center text-neutral-400"><Phone size={12} className="mr-2"/> {customer.phone}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${STATUS_COLORS[customer.status] || 'bg-neutral-800 text-white'}`}>
                        {customer.status}
                    </span>
                  </td>
                  <td className="p-4 text-neutral-300">
                    ${customer.budget.toLocaleString()}
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => handleDelete(customer.id)} className="text-neutral-600 hover:text-red-500 transition-colors">
                        <Trash2 size={16} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
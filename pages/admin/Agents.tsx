import React, { useEffect, useState } from 'react';
import { api } from '../../services/mockApi';
import { Agent } from '../../types';
import { Button } from '../../components/ui/Button';
import { Plus, ShieldCheck, Trash2, User } from 'lucide-react';
import { motion } from 'framer-motion';

export const Agents: React.FC = () => {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAgents = async () => {
    setLoading(true);
    const data = await api.agents.getAll();
    setAgents(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchAgents();
  }, []);

  const handleDelete = async (id: string) => {
      if(window.confirm('Are you sure? This will revoke access.')) {
          await api.agents.delete(id);
          fetchAgents();
      }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
            <h2 className="text-2xl font-bold text-white font-serif">Agent Roster</h2>
            <p className="text-neutral-400 text-sm">Manage access and performance</p>
        </div>
        <Button icon={<Plus size={16} />}>New Agent</Button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-neutral-500">Loading Agents...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {agents.map((agent, i) => (
                <motion.div 
                    key={agent.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-neutral-900/50 border border-neutral-800 p-6 rounded-xl flex items-center space-x-4"
                >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-neutral-700 to-neutral-800 flex items-center justify-center text-neutral-300">
                        <User size={24} />
                    </div>
                    <div className="flex-1">
                        <h4 className="text-white font-semibold">{agent.firstName} {agent.lastName}</h4>
                        <p className="text-neutral-500 text-sm">{agent.email}</p>
                        <p className="text-neutral-600 text-xs mt-1">Volume: ${agent.salesVolume.toLocaleString()}</p>
                    </div>
                    <div className="flex flex-col items-end space-y-2">
                         <span className={`px-2 py-0.5 rounded text-xs ${agent.active ? 'bg-green-900/30 text-green-500' : 'bg-red-900/30 text-red-500'}`}>
                            {agent.active ? 'Active' : 'Inactive'}
                         </span>
                         <button onClick={() => handleDelete(agent.id)} className="text-neutral-600 hover:text-red-500 transition-colors p-1">
                            <Trash2 size={16} />
                         </button>
                    </div>
                </motion.div>
            ))}
        </div>
      )}
      
      <div className="mt-8 p-6 bg-red-950/20 border border-red-900/30 rounded-xl">
          <div className="flex items-start space-x-3">
            <ShieldCheck className="text-red-500 mt-1" />
            <div>
                <h3 className="text-red-400 font-semibold">Admin Controls</h3>
                <p className="text-neutral-400 text-sm mt-1">
                    You can reset passwords and force logout agents here. 
                    Currently, email notifications are disabled in this demo environment.
                </p>
            </div>
          </div>
      </div>
    </div>
  );
};
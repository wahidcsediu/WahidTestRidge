import React from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { DollarSign, Users, Home, TrendingUp, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const StatCard = ({ label, value, icon: Icon, trend }: { label: string, value: string, icon: any, trend?: string }) => (
    <motion.div 
        whileHover={{ y: -5 }}
        className="bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 p-6 rounded-xl relative overflow-hidden group"
    >
        <div className="absolute top-0 right-0 w-24 h-24 bg-red-900/10 rounded-full -mr-12 -mt-12 transition-all group-hover:bg-red-900/20" />
        <div className="relative z-10 flex justify-between items-start">
            <div>
                <p className="text-neutral-500 text-sm font-medium mb-1">{label}</p>
                <h3 className="text-2xl font-bold text-white font-serif">{value}</h3>
                {trend && <p className="text-green-500 text-xs mt-2 flex items-center"><TrendingUp size={12} className="mr-1" /> {trend} from last month</p>}
            </div>
            <div className="p-3 bg-neutral-800 rounded-lg text-neutral-300 group-hover:text-red-400 transition-colors">
                <Icon size={20} />
            </div>
        </div>
    </motion.div>
);

export const Dashboard: React.FC = () => {
  const { user } = useAuth();

  if (user?.role === UserRole.ADMIN) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-end">
            <div>
                <h2 className="text-2xl font-bold text-white font-serif">Admin Overview</h2>
                <p className="text-neutral-400">Welcome back, Administrator.</p>
            </div>
            <div className="text-sm text-neutral-500 border border-neutral-800 px-3 py-1 rounded-full bg-neutral-900">
                System Status: <span className="text-green-500">Online</span>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard label="Total Revenue" value="$4,250,000" icon={DollarSign} trend="+12.5%" />
            <StatCard label="Active Agents" value="14" icon={Users} trend="+2" />
            <StatCard label="Properties Listed" value="85" icon={Home} trend="+5%" />
            <StatCard label="Active Deals" value="32" icon={Activity} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
             <div className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-6 h-64 flex flex-col justify-center items-center">
                <Activity className="text-neutral-700 mb-4" size={48} />
                <p className="text-neutral-500">Sales Performance Chart Placeholder</p>
                <p className="text-xs text-neutral-600">(Integration with Recharts would go here)</p>
             </div>
             <div className="bg-neutral-900/50 border border-neutral-800 rounded-xl p-6">
                <h3 className="text-white font-semibold mb-4">Recent System Activity</h3>
                <ul className="space-y-4">
                    {[1,2,3].map(i => (
                        <li key={i} className="flex items-center text-sm">
                            <div className="w-2 h-2 bg-red-500 rounded-full mr-3" />
                            <span className="text-neutral-400">New agent registration approved</span>
                            <span className="ml-auto text-xs text-neutral-600">2h ago</span>
                        </li>
                    ))}
                </ul>
             </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
         <div className="flex justify-between items-end">
            <div>
                <h2 className="text-2xl font-bold text-white font-serif">My Dashboard</h2>
                <p className="text-neutral-400">Let's close some deals today, {user?.name}.</p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard label="My Sales Volume" value="$1,200,000" icon={DollarSign} trend="+8%" />
            <StatCard label="My Active Leads" value="12" icon={Users} />
            <StatCard label="Pending Closings" value="3" icon={Home} />
        </div>

        <div className="bg-neutral-900/30 border border-neutral-800 rounded-xl p-6 mt-8">
            <h3 className="text-white font-semibold mb-4">Tasks for Today</h3>
            <div className="space-y-3">
                <div className="flex items-center p-3 bg-neutral-900 rounded-lg border border-neutral-800">
                    <input type="checkbox" className="mr-3 rounded bg-neutral-800 border-neutral-700 text-red-600 focus:ring-red-900" />
                    <span className="text-neutral-300">Call Sarah Miller regarding offer</span>
                </div>
                <div className="flex items-center p-3 bg-neutral-900 rounded-lg border border-neutral-800">
                    <input type="checkbox" className="mr-3 rounded bg-neutral-800 border-neutral-700 text-red-600 focus:ring-red-900" />
                    <span className="text-neutral-300">Prepare contract for 45 Maple Dr</span>
                </div>
            </div>
        </div>
    </div>
  );
};
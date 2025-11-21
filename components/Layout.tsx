import React from 'react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import { LogOut, LayoutDashboard, Users, Home, Briefcase, Settings, Menu, X } from 'lucide-react';
import { Link, useLocation, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  if (!user) return <Navigate to="/login" />;

  const isActive = (path: string) => location.pathname === path;

  const NavItem = ({ path, icon: Icon, label }: { path: string; icon: any; label: string }) => (
    <Link
      to={path}
      onClick={() => setIsMobileMenuOpen(false)}
      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
        isActive(path) 
          ? 'bg-gradient-to-r from-red-900/40 to-transparent text-red-100 border-l-4 border-red-600' 
          : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
      }`}
    >
      <Icon size={20} className={isActive(path) ? 'text-red-500' : 'text-neutral-500 group-hover:text-white'} />
      <span className="font-medium">{label}</span>
    </Link>
  );

  return (
    <div className="min-h-screen bg-dark-bg text-neutral-200 flex overflow-hidden">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-dark-card border-r border-dark-border transform transition-transform duration-300 lg:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:static lg:block`}>
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-dark-border">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-red-900 rounded-lg flex items-center justify-center shadow-lg shadow-red-900/30">
                <span className="text-white font-serif font-bold text-lg">R</span>
              </div>
              <h1 className="text-xl font-serif font-bold tracking-tight text-white">Ridge Park</h1>
            </div>
            <p className="text-xs text-neutral-500 mt-1 ml-10 uppercase tracking-wider">Real Estate CRM</p>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            <div className="mb-6">
                <p className="px-4 text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-3">Main</p>
                <NavItem path="/" icon={LayoutDashboard} label="Dashboard" />
            </div>

            <div className="mb-6">
                <p className="px-4 text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-3">Management</p>
                <NavItem path="/customers" icon={Users} label="Customers" />
                <NavItem path="/properties" icon={Home} label="Properties" />
                {user.role === UserRole.ADMIN && (
                    <NavItem path="/agents" icon={Briefcase} label="Agents" />
                )}
            </div>
            
            {/* Temporary mock links for visual completeness */}
            <div>
                 <p className="px-4 text-xs font-semibold text-neutral-600 uppercase tracking-wider mb-3">System</p>
                 <div className="px-4 py-3 text-neutral-600 flex items-center space-x-3 cursor-not-allowed opacity-50">
                    <Settings size={20} />
                    <span>Settings</span>
                 </div>
            </div>
          </nav>

          <div className="p-4 border-t border-dark-border">
            <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-900/50 border border-neutral-800">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-red-900/30 flex items-center justify-center text-red-400 font-bold">
                        {user.name.charAt(0)}
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-medium text-white">{user.name}</span>
                        <span className="text-xs text-neutral-500 capitalize">{user.role}</span>
                    </div>
                </div>
                <button onClick={logout} className="text-neutral-500 hover:text-red-500 transition-colors">
                    <LogOut size={18} />
                </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-dark-bg relative">
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between p-4 border-b border-dark-border bg-dark-card">
            <span className="font-serif font-bold text-white">Ridge Park</span>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white">
                {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 lg:p-8 relative">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-red-900/10 to-transparent pointer-events-none" />
            
            <div className="max-w-7xl mx-auto relative z-10">
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        {children}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
      </main>
    </div>
  );
};
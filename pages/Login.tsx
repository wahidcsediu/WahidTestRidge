import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { motion } from 'framer-motion';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('admin@user.com');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-900/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-800/10 rounded-full blur-[120px]" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-neutral-900/60 backdrop-blur-xl border border-neutral-800 rounded-2xl p-8 shadow-2xl shadow-black">
            <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-900 rounded-2xl flex items-center justify-center shadow-lg shadow-red-900/30 mx-auto mb-4">
                    <span className="text-white font-serif font-bold text-3xl">R</span>
                </div>
                <h2 className="text-2xl font-serif font-bold text-white">Ridge Park CRM</h2>
                <p className="text-neutral-400 mt-2 text-sm">Enter your credentials to access the workspace</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">Email Address</label>
                    <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-red-900 focus:border-transparent transition-all"
                        placeholder="name@company.com"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">Password</label>
                    <input 
                        type="password" 
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-red-900 focus:border-transparent transition-all"
                        placeholder="••••••••"
                    />
                </div>

                {error && (
                    <div className="bg-red-950/50 border border-red-900/50 text-red-400 text-sm p-3 rounded-lg">
                        {error}
                    </div>
                )}

                <Button type="submit" className="w-full py-3" isLoading={loading}>
                    Sign In
                </Button>
            </form>

            <div className="mt-8 text-center">
                <p className="text-xs text-neutral-500">
                    Protected by Ridge Park Internal Security.<br/>
                    Unauthorized access is prohibited.
                </p>
            </div>
            
            <div className="mt-4 pt-4 border-t border-neutral-800 flex justify-between text-xs text-neutral-600">
                <button onClick={() => {setEmail('admin@user.com'); setPassword('123456')}} className="hover:text-white">Fill Admin</button>
                <button onClick={() => {setEmail('agent@user.com'); setPassword('123456')}} className="hover:text-white">Fill Agent</button>
            </div>
        </div>
      </motion.div>
    </div>
  );
};
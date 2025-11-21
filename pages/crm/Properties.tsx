import React, { useEffect, useState } from 'react';
import { api } from '../../services/mockApi';
import { Product, StatusType } from '../../types';
import { Button } from '../../components/ui/Button';
import { Plus, MapPin, BedDouble, Bath, Trash2 } from 'lucide-react';
import { STATUS_COLORS } from '../../constants';
import { motion } from 'framer-motion';

export const Properties: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    setLoading(true);
    const data = await api.products.getAll();
    setProducts(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: string) => {
      if(window.confirm('Are you sure?')) {
          await api.products.delete(id);
          fetchProducts();
      }
  }

  const handleSeed = async () => {
    await api.seed();
    fetchProducts();
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
            <h2 className="text-2xl font-bold text-white font-serif">Properties</h2>
            <p className="text-neutral-400 text-sm">Listings and inventory</p>
        </div>
        <div className="flex space-x-3">
             {products.length === 0 && <Button variant="outline" onClick={handleSeed}>Seed Data</Button>}
            <Button icon={<Plus size={16} />}>Add Property</Button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 text-neutral-500">Loading Listings...</div>
      ) : products.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-neutral-800 rounded-xl">
            <p className="text-neutral-400">No properties listed.</p>
            <p className="text-xs text-neutral-600 mt-2">Click "Seed Data" to generate test records.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, i) => (
                <motion.div 
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-neutral-900/50 border border-neutral-800 rounded-xl overflow-hidden group hover:border-neutral-700 transition-colors"
                >
                    <div className="h-48 bg-neutral-800 relative">
                        {/* Placeholder Image */}
                        <img 
                            src={`https://picsum.photos/seed/${product.id}/400/300`} 
                            alt={product.title} 
                            className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" 
                        />
                        <div className="absolute top-3 right-3">
                             <span className={`px-2 py-1 rounded-full text-xs font-medium border bg-black/50 backdrop-blur-md ${STATUS_COLORS[product.status]}`}>
                                {product.status}
                            </span>
                        </div>
                    </div>
                    <div className="p-5">
                        <h3 className="text-lg font-bold text-white font-serif mb-1">{product.title}</h3>
                        <div className="flex items-center text-neutral-400 text-sm mb-4">
                            <MapPin size={14} className="mr-1" />
                            {product.address}
                        </div>
                        
                        <div className="flex justify-between items-center py-3 border-t border-neutral-800/50">
                             <div className="flex space-x-4 text-sm text-neutral-400">
                                <span className="flex items-center"><BedDouble size={14} className="mr-1" /> {product.bedrooms}</span>
                                <span className="flex items-center"><Bath size={14} className="mr-1" /> {product.bathrooms}</span>
                             </div>
                             <span className="text-neutral-500 text-sm">{product.sqft} sqft</span>
                        </div>

                        <div className="mt-3 pt-3 border-t border-neutral-800/50 flex justify-between items-center">
                            <span className="text-xl font-bold text-white">${product.price.toLocaleString()}</span>
                             <button onClick={() => handleDelete(product.id)} className="text-neutral-600 hover:text-red-500 p-2">
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
      )}
    </div>
  );
};
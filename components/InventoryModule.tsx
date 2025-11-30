
import React, { useState } from 'react';
import GlassCard from './GlassCard';
import { MOCK_PRODUCTS } from '../constants';
import { Archive, AlertTriangle, ArrowDown, ArrowUp, LayoutGrid, List, Search, Filter } from 'lucide-react';

const InventoryModule: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list'); // Default to list as requested
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = MOCK_PRODUCTS.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-3xl font-mono font-bold text-white tracking-tight">Inventory & WMS</h2>
           <p className="text-gray-400">Real-time stock monitoring and warehouse operations.</p>
        </div>
        <div className="flex gap-2">
           <button className="px-4 py-2 bg-purple-600/20 text-purple-300 border border-purple-500/50 rounded-lg hover:bg-purple-600/30 transition-all flex items-center gap-2">
             <ArrowDown size={16} /> Goods Receipt
           </button>
           <button className="px-4 py-2 bg-cyan-600/20 text-cyan-300 border border-cyan-500/50 rounded-lg hover:bg-cyan-600/30 transition-all flex items-center gap-2">
             <ArrowUp size={16} /> Dispatch
           </button>
        </div>
      </div>

      <GlassCard className="p-0 overflow-hidden" neonColor="none">
         <div className="p-4 border-b border-white/10 flex flex-col md:flex-row gap-4 justify-between items-center">
            {/* Search */}
            <div className="relative flex-1 w-full max-w-md">
                <Search className="absolute left-3 top-3 text-gray-500" size={18} />
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search Product Name, SKU..." 
                  className="w-full bg-black/30 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white focus:border-cyan-500 focus:outline-none"
                />
            </div>
            
            {/* View Toggle */}
            <div className="flex bg-black/30 p-1 rounded-lg border border-white/10">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white/10 text-cyan-400' : 'text-gray-500 hover:text-white'}`}
                >
                    <LayoutGrid size={18} />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-white/10 text-cyan-400' : 'text-gray-500 hover:text-white'}`}
                >
                    <List size={18} />
                </button>
            </div>
         </div>

         {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
              {filteredProducts.map((product) => (
                <div key={product.id} className={`group relative p-4 rounded-xl border transition-all ${product.stock < product.minStock ? 'bg-pink-900/10 border-pink-500/30' : 'bg-white/5 border-white/10 hover:border-cyan-500/30'}`}>
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 rounded-lg bg-white/5 text-gray-300 group-hover:bg-cyan-500/20 group-hover:text-cyan-400 transition-colors">
                      <Archive size={24} />
                    </div>
                    {product.stock < product.minStock && (
                      <span className="flex items-center gap-1 text-xs text-pink-500 font-bold border border-pink-500/30 px-2 py-1 rounded bg-pink-500/10">
                        <AlertTriangle size={12} /> LOW
                      </span>
                    )}
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-1 truncate" title={product.name}>{product.name}</h3>
                  <p className="text-xs text-gray-400 font-mono mb-4">{product.sku}</p>
                  
                  <div className="flex justify-between items-end border-t border-white/10 pt-4">
                    <div>
                      <p className="text-xs text-gray-500 uppercase">On Hand</p>
                      <p className="text-2xl font-mono font-bold text-white">{product.stock}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase text-right">Unit Price</p>
                      <p className="text-sm font-mono text-cyan-300">{product.price.toLocaleString()}</p>
                    </div>
                  </div>

                  {/* Progress Bar for Stock Level */}
                  <div className="absolute bottom-0 left-0 h-1 bg-gray-800 w-full rounded-b-xl overflow-hidden">
                    <div 
                      className={`h-full ${product.stock < product.minStock ? 'bg-pink-500' : 'bg-cyan-500'}`} 
                      style={{ width: `${Math.min((product.stock / 200) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
         ) : (
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead className="bg-white/5 text-gray-400 text-xs uppercase font-mono tracking-wider">
                     <tr>
                        <th className="p-4">Product Info</th>
                        <th className="p-4">SKU</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Stock Level</th>
                        <th className="p-4 text-right">Price (IDR)</th>
                        <th className="p-4 text-right">Status</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-sm">
                     {filteredProducts.map((product) => (
                        <tr key={product.id} className="hover:bg-white/5 transition-colors">
                           <td className="p-4">
                              <div className="flex items-center gap-3">
                                 <div className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-gray-400">
                                    <Archive size={16} />
                                 </div>
                                 <span className="font-bold text-white">{product.name}</span>
                              </div>
                           </td>
                           <td className="p-4 font-mono text-gray-400">{product.sku}</td>
                           <td className="p-4 text-gray-300">
                              <span className="px-2 py-1 rounded bg-white/5 text-xs border border-white/10">
                                 {product.category}
                              </span>
                           </td>
                           <td className="p-4">
                              <div className="flex items-center gap-3">
                                 <div className="w-24 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                                    <div 
                                       className={`h-full ${product.stock < product.minStock ? 'bg-pink-500' : 'bg-cyan-500'}`} 
                                       style={{ width: `${Math.min((product.stock / 200) * 100, 100)}%` }}
                                    />
                                 </div>
                                 <span className={`font-mono font-bold ${product.stock < product.minStock ? 'text-pink-400' : 'text-white'}`}>
                                    {product.stock}
                                 </span>
                              </div>
                           </td>
                           <td className="p-4 text-right font-mono text-cyan-300">{product.price.toLocaleString()}</td>
                           <td className="p-4 text-right">
                              {product.stock < product.minStock ? (
                                 <span className="inline-flex items-center gap-1 text-[10px] font-bold text-pink-500 border border-pink-500/30 px-2 py-1 rounded bg-pink-500/10 uppercase">
                                    <AlertTriangle size={10} /> Low Stock
                                 </span>
                              ) : (
                                 <span className="inline-flex items-center gap-1 text-[10px] font-bold text-green-500 border border-green-500/30 px-2 py-1 rounded bg-green-500/10 uppercase">
                                    In Stock
                                 </span>
                              )}
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         )}
      </GlassCard>
    </div>
  );
};

export default InventoryModule;


import React, { useState } from 'react';
import GlassCard from './GlassCard';
import { MOCK_PRODUCTS, MOCK_SUPPLIERS, MOCK_PURCHASE_ORDERS } from '../constants';
import { Plus, Search, Filter, ShoppingBag, ArrowLeft, CheckCircle, XCircle, Clock, FileText, ChevronRight, User, DollarSign, Trash2 } from 'lucide-react';
import { PurchaseStatus, PurchaseOrder } from '../types';

// Simulated Roles for Demo Purposes
type UserRole = 'ADMIN' | 'PURCHASING_MANAGER' | 'FINANCE_HEAD';

const PurchaseModule: React.FC = () => {
  const [view, setView] = useState<'list' | 'create' | 'details'>('list');
  const [selectedPO, setSelectedPO] = useState<PurchaseOrder | null>(null);
  const [cart, setCart] = useState<{id: string, qty: number, cost: number}[]>([]);
  const [selectedSupplierId, setSelectedSupplierId] = useState<string>(MOCK_SUPPLIERS[0].id);
  
  // Demo State for Role Simulation
  const [currentUserRole, setCurrentUserRole] = useState<UserRole>('PURCHASING_MANAGER');

  const handleCreatePO = () => {
    // In a real app, send to GAS
    const newPO: PurchaseOrder = {
      id: `PO-${Date.now()}`,
      supplierId: selectedSupplierId,
      supplierName: MOCK_SUPPLIERS.find(s => s.id === selectedSupplierId)?.name || 'Unknown',
      date: new Date().toISOString().split('T')[0],
      status: PurchaseStatus.PENDING_APPROVAL_MANAGER,
      items: cart.map(c => ({
        productId: c.id,
        productName: MOCK_PRODUCTS.find(p => p.id === c.id)?.name || '',
        quantity: c.qty,
        unitCost: c.cost
      })),
      total: calculateTotal()
    };
    
    // Optimistic update for demo
    MOCK_PURCHASE_ORDERS.unshift(newPO);
    alert(`Purchase Order Created! Email sent to Purchasing Manager.`);
    setView('list');
    setCart([]);
  };

  const handleApprove = (po: PurchaseOrder) => {
    let nextStatus = po.status;
    let message = "";

    if (currentUserRole === 'PURCHASING_MANAGER' && po.status === PurchaseStatus.PENDING_APPROVAL_MANAGER) {
      nextStatus = PurchaseStatus.PENDING_APPROVAL_FINANCE;
      message = "Approved by Manager. Notification sent to Finance Head.";
    } else if (currentUserRole === 'FINANCE_HEAD' && po.status === PurchaseStatus.PENDING_APPROVAL_FINANCE) {
      nextStatus = PurchaseStatus.APPROVED;
      message = "Approved by Finance. PO Issued to Supplier.";
    }

    // Update Local State for Demo
    if (selectedPO) {
        const updated = { ...selectedPO, status: nextStatus };
        setSelectedPO(updated);
        // Update mock list
        const idx = MOCK_PURCHASE_ORDERS.findIndex(p => p.id === po.id);
        if (idx !== -1) MOCK_PURCHASE_ORDERS[idx].status = nextStatus;
    }
    alert(message);
  };

  const handleReject = (po: PurchaseOrder) => {
    const updated = { ...po, status: PurchaseStatus.REJECTED };
    if (selectedPO) setSelectedPO(updated);
     const idx = MOCK_PURCHASE_ORDERS.findIndex(p => p.id === po.id);
     if (idx !== -1) MOCK_PURCHASE_ORDERS[idx].status = PurchaseStatus.REJECTED;
    alert(`PO Rejected by ${currentUserRole.replace('_', ' ')}.`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case PurchaseStatus.APPROVED: return 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20';
      case PurchaseStatus.PENDING_APPROVAL_MANAGER: return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      case PurchaseStatus.PENDING_APPROVAL_FINANCE: return 'text-purple-400 bg-purple-400/10 border-purple-400/20';
      case PurchaseStatus.REJECTED: return 'text-red-500 bg-red-500/10 border-red-500/20';
      case PurchaseStatus.RECEIVED: return 'text-green-400 bg-green-400/10 border-green-400/20';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }
  };

  const calculateTotal = () => {
    return cart.reduce((acc, item) => acc + (item.cost * item.qty), 0);
  };

  const removeFromCart = (index: number) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const updateCartItem = (index: number, field: 'qty' | 'cost', value: number) => {
    const newCart = [...cart];
    // Prevent negative values
    if (isNaN(value) || value < 0) value = 0;
    newCart[index] = { ...newCart[index], [field]: value };
    setCart(newCart);
  };

  // --- DETAIL VIEW ---
  if (view === 'details' && selectedPO) {
    const steps = [
        { status: PurchaseStatus.PENDING_APPROVAL_MANAGER, label: 'Manager Review', role: 'PURCHASING_MANAGER' },
        { status: PurchaseStatus.PENDING_APPROVAL_FINANCE, label: 'Finance Review', role: 'FINANCE_HEAD' },
        { status: PurchaseStatus.APPROVED, label: 'Approved', role: 'SYSTEM' }
    ];

    const currentStepIndex = steps.findIndex(s => s.status === selectedPO.status);
    const isApproved = selectedPO.status === PurchaseStatus.APPROVED;
    const isRejected = selectedPO.status === PurchaseStatus.REJECTED;

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <button onClick={() => setView('list')} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                    <ArrowLeft size={18} /> Back to List
                </button>
                <div className="px-3 py-1 bg-white/10 rounded-full text-xs text-gray-300 font-mono">
                    Viewing as: <span className="text-cyan-400 font-bold">{currentUserRole.replace('_', ' ')}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Workflow Status */}
                <GlassCard className="lg:col-span-3" title="Approval Workflow">
                    <div className="flex flex-col md:flex-row items-center justify-between relative px-4 py-6">
                         {/* Connecting Line */}
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-white/5 -z-0 hidden md:block transform -translate-y-1/2"></div>

                        {/* Step 1: Created */}
                        <div className="flex flex-col items-center z-10 bg-[#050505] p-2">
                             <div className="w-10 h-10 rounded-full bg-green-500 text-black flex items-center justify-center font-bold shadow-[0_0_15px_rgba(34,197,94,0.5)]">
                                <CheckCircle size={20}/>
                             </div>
                             <p className="mt-2 text-sm text-green-400 font-bold">Created</p>
                             <p className="text-xs text-gray-500">{selectedPO.date}</p>
                        </div>

                        {/* Middle Steps */}
                        {steps.slice(0, 2).map((step, idx) => {
                             let stepStatus = 'pending'; // pending, active, completed, rejected
                             
                             if (isRejected) {
                                 stepStatus = 'rejected';
                             } else if (isApproved) {
                                 stepStatus = 'completed';
                             } else {
                                // Logic to determine if step is active or passed
                                if (selectedPO.status === step.status) stepStatus = 'active';
                                // Simple logic: if status is Finance, Manager is done
                                if (selectedPO.status === PurchaseStatus.PENDING_APPROVAL_FINANCE && step.status === PurchaseStatus.PENDING_APPROVAL_MANAGER) stepStatus = 'completed';
                             }

                             return (
                                <div key={idx} className="flex flex-col items-center z-10 bg-[#050505] p-2">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                                        stepStatus === 'completed' ? 'bg-green-500 text-black shadow-[0_0_15px_rgba(34,197,94,0.5)]' :
                                        stepStatus === 'active' ? 'bg-cyan-500 text-black animate-pulse shadow-[0_0_15px_rgba(6,182,212,0.5)]' :
                                        stepStatus === 'rejected' ? 'bg-red-500 text-white' :
                                        'bg-gray-800 text-gray-500'
                                    }`}>
                                        {stepStatus === 'completed' ? <CheckCircle size={20}/> : 
                                         stepStatus === 'rejected' ? <XCircle size={20}/> :
                                         stepStatus === 'active' ? <Clock size={20}/> : <div className="w-3 h-3 bg-gray-600 rounded-full"/>}
                                    </div>
                                    <p className={`mt-2 text-sm font-bold ${
                                        stepStatus === 'active' ? 'text-cyan-400' : 
                                        stepStatus === 'completed' ? 'text-green-400' : 
                                        stepStatus === 'rejected' ? 'text-red-500' : 'text-gray-600'
                                    }`}>{step.label}</p>
                                </div>
                             );
                        })}

                        {/* Final Step: Approved */}
                        <div className="flex flex-col items-center z-10 bg-[#050505] p-2">
                             <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                                 isApproved ? 'bg-green-500 text-black shadow-[0_0_15px_rgba(34,197,94,0.5)]' : 
                                 isRejected ? 'bg-red-900/50 text-red-500 border border-red-500' :
                                 'bg-gray-800 text-gray-500'
                             }`}>
                                {isApproved ? <FileText size={20}/> : isRejected ? <XCircle size={20}/> : <FileText size={20}/>}
                             </div>
                             <p className={`mt-2 text-sm font-bold ${isApproved ? 'text-green-400' : isRejected ? 'text-red-500' : 'text-gray-600'}`}>
                                 {isRejected ? 'Rejected' : 'PO Issued'}
                             </p>
                        </div>
                    </div>
                </GlassCard>

                <GlassCard className="lg:col-span-2" title={`PO Details: ${selectedPO.id}`}>
                    <div className="space-y-4">
                        <div className="flex justify-between border-b border-white/10 pb-4">
                            <div>
                                <p className="text-xs text-gray-500 uppercase">Supplier</p>
                                <h3 className="text-xl text-white font-bold">{selectedPO.supplierName}</h3>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-gray-500 uppercase">Total Amount</p>
                                <h3 className="text-xl text-cyan-400 font-mono font-bold">IDR {selectedPO.total.toLocaleString()}</h3>
                            </div>
                        </div>
                        {/* Items Placeholder - since mock doesn't strictly have items array populated fully for list view */}
                        <div className="bg-black/20 rounded-lg p-4">
                            <p className="text-sm text-gray-400 italic text-center">
                                Items list would appear here. (Simulated items based on Total cost)
                            </p>
                        </div>
                    </div>
                </GlassCard>

                {/* Actions Panel */}
                <GlassCard title="Actions">
                     <div className="space-y-4">
                        {/* Simulation Control */}
                        <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg mb-4">
                            <label className="text-xs text-blue-300 block mb-1">Simulate Role:</label>
                            <select 
                                value={currentUserRole} 
                                onChange={(e) => setCurrentUserRole(e.target.value as UserRole)}
                                className="w-full bg-black border border-blue-500/30 rounded px-2 py-1 text-sm text-white focus:outline-none"
                            >
                                <option value="ADMIN">Admin (View Only)</option>
                                <option value="PURCHASING_MANAGER">Purchasing Manager</option>
                                <option value="FINANCE_HEAD">Finance Head</option>
                            </select>
                        </div>

                        {!isApproved && !isRejected && (
                             (currentUserRole === 'PURCHASING_MANAGER' && selectedPO.status === PurchaseStatus.PENDING_APPROVAL_MANAGER) ||
                             (currentUserRole === 'FINANCE_HEAD' && selectedPO.status === PurchaseStatus.PENDING_APPROVAL_FINANCE)
                        ) ? (
                            <div className="flex flex-col gap-2">
                                <button 
                                    onClick={() => handleApprove(selectedPO)}
                                    className="w-full py-3 bg-green-600 hover:bg-green-500 text-white rounded-lg font-bold shadow-lg shadow-green-900/20 transition-all flex items-center justify-center gap-2"
                                >
                                    <CheckCircle size={18}/> Approve Order
                                </button>
                                <button 
                                    onClick={() => handleReject(selectedPO)}
                                    className="w-full py-3 bg-red-900/50 hover:bg-red-900/80 border border-red-500/50 text-red-200 rounded-lg font-bold transition-all flex items-center justify-center gap-2"
                                >
                                    <XCircle size={18}/> Reject Order
                                </button>
                            </div>
                        ) : (
                            <div className="text-center py-4">
                                <p className="text-sm text-gray-500">
                                    {isApproved ? 'Order is fully approved.' : 
                                     isRejected ? 'Order is rejected.' : 
                                     'No actions available for your role at this stage.'}
                                </p>
                            </div>
                        )}
                     </div>
                </GlassCard>
            </div>
        </div>
    );
  }

  // --- CREATE VIEW ---
  if (view === 'create') {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-mono font-bold text-white flex items-center gap-3">
            <span className="p-2 bg-green-500/20 rounded-lg text-green-400"><ShoppingBag size={20}/></span>
            Create Purchase Order
          </h2>
          <button 
            onClick={() => setView('list')}
            className="px-4 py-2 rounded-lg border border-white/20 hover:bg-white/10 text-gray-300 transition-colors"
          >
            Cancel
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <GlassCard className="lg:col-span-2" title="Catalog Selection">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_PRODUCTS.map(product => {
                const estimatedCost = Math.round(product.price * 0.6); // Simulating cost price
                return (
                  <div key={product.id} className="p-4 rounded-xl bg-black/40 border border-white/10 hover:border-green-500/50 transition-all group relative overflow-hidden">
                    <div className="flex justify-between items-start z-10 relative">
                      <div>
                        <h4 className="font-bold text-white group-hover:text-green-400 transition-colors">{product.name}</h4>
                        <p className="text-sm text-gray-400 font-mono">{product.sku}</p>
                      </div>
                      <span className="text-xs bg-gray-800 px-2 py-1 rounded text-gray-300">Current: {product.stock}</span>
                    </div>
                    <div className="mt-4 flex justify-between items-center z-10 relative">
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase">Est. Cost</p>
                        <span className="font-mono text-green-300">IDR {estimatedCost.toLocaleString()}</span>
                      </div>
                      <button 
                        onClick={() => setCart([...cart, { id: product.id, qty: 10, cost: estimatedCost }])}
                        className="p-2 rounded-lg bg-white/5 hover:bg-green-500 hover:text-black transition-all"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          <div className="space-y-6">
             <GlassCard title="Supplier Details">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Select Supplier</label>
                    <select 
                        value={selectedSupplierId}
                        onChange={(e) => setSelectedSupplierId(e.target.value)}
                        className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-green-500 focus:outline-none"
                    >
                      {MOCK_SUPPLIERS.map(s => (
                          <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                      <p className="text-xs text-gray-400">Contact Person</p>
                      <p className="text-sm text-white">{MOCK_SUPPLIERS.find(s => s.id === selectedSupplierId)?.contactPerson}</p>
                      <p className="text-xs text-gray-400 mt-2">Email</p>
                      <p className="text-sm text-white">{MOCK_SUPPLIERS.find(s => s.id === selectedSupplierId)?.email}</p>
                  </div>
                </div>
             </GlassCard>

             <GlassCard title="Order Summary">
                <div className="space-y-4">
                    <div className="max-h-[400px] overflow-y-auto pr-2 space-y-3 custom-scrollbar">
                        {cart.length === 0 ? (
                        <p className="text-sm text-gray-600 italic text-center py-4">No items added to PO</p>
                        ) : (
                            cart.map((item, i) => {
                                const prod = MOCK_PRODUCTS.find(p => p.id === item.id);
                                return (
                                    <div key={item.id} className="flex flex-col text-sm bg-white/5 p-3 rounded-lg border border-white/5 group hover:border-white/10 transition-colors">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-gray-200 font-medium truncate pr-2">{prod?.name}</span>
                                            <button 
                                                onClick={() => removeFromCart(i)}
                                                className="text-gray-500 hover:text-red-400 p-1 rounded hover:bg-red-500/10 transition-all"
                                                title="Remove Item"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                        
                                        <div className="grid grid-cols-2 gap-3">
                                            <div>
                                                <label className="text-[10px] text-gray-500 uppercase font-bold mb-1 block">Unit Cost</label>
                                                <div className="relative">
                                                    <span className="absolute left-2 top-1.5 text-xs text-gray-500">Rp</span>
                                                    <input 
                                                        type="number" 
                                                        value={item.cost} 
                                                        onChange={(e) => updateCartItem(i, 'cost', parseInt(e.target.value) || 0)}
                                                        className="w-full bg-black/50 border border-white/10 rounded px-2 py-1 pl-7 text-green-400 text-xs font-mono focus:border-green-500 outline-none"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                 <label className="text-[10px] text-gray-500 uppercase font-bold mb-1 block">Qty</label>
                                                 <input 
                                                    type="number" 
                                                    value={item.qty} 
                                                    onChange={(e) => updateCartItem(i, 'qty', parseInt(e.target.value) || 0)}
                                                    className="w-full bg-black/50 border border-white/10 rounded px-2 py-1 text-white text-xs font-mono focus:border-green-500 outline-none text-center"
                                                 />
                                            </div>
                                        </div>
                                        <div className="text-right mt-2 pt-2 border-t border-white/5">
                                            <span className="text-[10px] text-gray-500 mr-1">Subtotal:</span>
                                            <span className="text-xs text-green-500 font-mono">{(item.qty * item.cost).toLocaleString()}</span>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                    
                    <div className="border-t border-white/10 pt-4 flex justify-between items-end">
                        <span className="text-gray-400 text-sm">Total Estimated Cost</span>
                        <span className="text-xl font-mono font-bold text-green-400">IDR {calculateTotal().toLocaleString()}</span>
                    </div>

                    <button 
                    onClick={handleCreatePO}
                    disabled={cart.length === 0}
                    className="w-full py-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg font-bold text-white shadow-[0_0_15px_rgba(16,185,129,0.4)] hover:shadow-[0_0_25px_rgba(16,185,129,0.6)] disabled:opacity-50 disabled:cursor-not-allowed transition-all mt-4"
                    >
                    Submit for Approval
                    </button>
                </div>
            </GlassCard>
          </div>
        </div>
      </div>
    );
  }

  // --- LIST VIEW ---
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-mono font-bold text-white tracking-tight">Purchasing</h2>
          <p className="text-gray-400">Manage suppliers, purchase orders, and procurement.</p>
        </div>
        <button 
          onClick={() => setView('create')}
          className="flex items-center gap-2 px-6 py-3 bg-green-600/20 hover:bg-green-600/30 border border-green-500/30 rounded-xl font-semibold backdrop-blur-md transition-all group text-green-400"
        >
          <Plus size={18} className="group-hover:rotate-90 transition-transform" />
          <span>New Purchase Order</span>
        </button>
      </div>

      {/* KPI Cards for Purchasing */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard neonColor="none" className="p-4 flex items-center justify-between">
              <div>
                  <p className="text-xs text-gray-500 uppercase">Pending Approval</p>
                  <h3 className="text-2xl font-mono font-bold text-white">2</h3>
              </div>
              <div className="p-3 bg-yellow-500/20 rounded-lg text-yellow-400"><Clock size={24}/></div>
          </GlassCard>
           <GlassCard neonColor="none" className="p-4 flex items-center justify-between">
              <div>
                  <p className="text-xs text-gray-500 uppercase">Monthly Spend</p>
                  <h3 className="text-2xl font-mono font-bold text-white">197M</h3>
              </div>
              <div className="p-3 bg-green-500/20 rounded-lg text-green-400"><DollarSign size={24}/></div>
          </GlassCard>
           <GlassCard neonColor="none" className="p-4 flex items-center justify-between">
              <div>
                  <p className="text-xs text-gray-500 uppercase">Active Suppliers</p>
                  <h3 className="text-2xl font-mono font-bold text-white">3</h3>
              </div>
              <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400"><User size={24}/></div>
          </GlassCard>
      </div>

      <GlassCard className="p-0 overflow-hidden" neonColor="none">
        {/* Toolbar */}
        <div className="p-4 border-b border-white/10 flex gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-3 text-gray-500" size={18} />
            <input 
              type="text" 
              placeholder="Search PO ID, Supplier..." 
              className="w-full bg-black/30 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white focus:border-green-500 focus:outline-none"
            />
          </div>
          <button className="p-2 border border-white/10 rounded-lg hover:bg-white/5 text-gray-400">
            <Filter size={20} />
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-white/5 text-gray-400 text-xs uppercase font-mono tracking-wider">
              <tr>
                <th className="p-4 font-semibold">PO ID</th>
                <th className="p-4 font-semibold">Supplier</th>
                <th className="p-4 font-semibold">Date</th>
                <th className="p-4 font-semibold">Total Cost</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {MOCK_PURCHASE_ORDERS.map((order) => {
                 // Simple mapping for display purposes
                 let displayStatus = order.status.replace('PENDING_APPROVAL_', 'PENDING: ').replace('_', ' ');
                 
                 return (
                    <tr key={order.id} className="hover:bg-white/5 transition-colors cursor-pointer" onClick={() => { setSelectedPO(order); setView('details'); }}>
                    <td className="p-4 font-mono text-green-300 font-medium">{order.id}</td>
                    <td className="p-4 font-semibold text-white">{order.supplierName}</td>
                    <td className="p-4 text-gray-400">{order.date}</td>
                    <td className="p-4 font-mono">IDR {order.total.toLocaleString()}</td>
                    <td className="p-4">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold border uppercase ${getStatusColor(order.status)}`}>
                        {displayStatus}
                        </span>
                    </td>
                    <td className="p-4 text-right">
                        <button 
                            onClick={(e) => { e.stopPropagation(); setSelectedPO(order); setView('details'); }}
                            className="text-sm text-gray-400 hover:text-white flex items-center justify-end gap-1 hover:text-green-400 transition-all ml-auto"
                        >
                            Review <ChevronRight size={14} />
                        </button>
                    </td>
                    </tr>
                 );
              })}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
};

export default PurchaseModule;

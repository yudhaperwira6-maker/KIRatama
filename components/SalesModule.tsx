
import React, { useState, useEffect } from 'react';
import GlassCard from './GlassCard';
import { MOCK_ORDERS, MOCK_PRODUCTS, MOCK_SUPPLIERS, MOCK_CUSTOMERS, MOCK_RETURNS, MOCK_USERS_LIST } from '../constants';
import { Plus, Check, Search, Filter, X, Info, Box, Tag, User, ArrowLeft, Printer, FileText, CreditCard, Truck, MoreVertical, LayoutDashboard, ShoppingCart, Users, RotateCcw, TrendingUp, DollarSign, Download, BadgeCheck, Phone, MapPin, Edit, Trash2, Save, Loader2, CheckCircle, XCircle, RefreshCcw } from 'lucide-react';
import { Product, SalesOrder, OrderStatus, PaymentStatus, Customer, ReturnOrder } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

// --- SESSION PERSISTENCE ---
let sessionCustomers = [...MOCK_CUSTOMERS];
let sessionReturns = [...MOCK_RETURNS];

const SalesModule: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'orders' | 'customers' | 'returns'>('dashboard');
  const [view, setView] = useState<'list' | 'create' | 'details' | 'return-details'>('list');
  const [cart, setCart] = useState<{id: string, qty: number, price: number}[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<SalesOrder | null>(null);
  const [showInvoice, setShowInvoice] = useState(false);

  // --- MANUAL ENTRY STATE ---
  const [manualProductId, setManualProductId] = useState('');
  const [manualQuantity, setManualQuantity] = useState(1);
  const [manualSearchTerm, setManualSearchTerm] = useState('');
  const [showProductDropdown, setShowProductDropdown] = useState(false);

  // --- CUSTOMER STATE ---
  const [customerView, setCustomerView] = useState<'list' | 'form'>('list');
  const [customers, setCustomers] = useState<Customer[]>(sessionCustomers);
  const [customerSearchTerm, setCustomerSearchTerm] = useState('');
  const [isEditingCustomer, setIsEditingCustomer] = useState(false);
  const [isSavingCustomer, setIsSavingCustomer] = useState(false);
  const [customerFormData, setCustomerFormData] = useState<Customer>({
    id: '', name: '', email: '', phone: '', address: '', status: 'ACTIVE', joinDate: ''
  });

  // --- RETURNS STATE ---
  const [returns, setReturns] = useState<ReturnOrder[]>(sessionReturns);
  const [selectedReturn, setSelectedReturn] = useState<ReturnOrder | null>(null);

  // --- ORDER SUBMISSION STATE ---
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>('');
  const [salesRepName, setSalesRepName] = useState<string>('');
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  
  const [salesRepFilter, setSalesRepFilter] = useState<string>('ALL');

  useEffect(() => {
    if (!selectedCustomerId && customers.length > 0) {
      setSelectedCustomerId(customers[0].id);
    }
    if (!salesRepName) {
        setSalesRepName(MOCK_USERS_LIST[0].name);
    }
  }, [customers]);

  const handleCreateOrder = async () => {
    if (cart.length === 0) return;
    setIsSubmittingOrder(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const customer = customers.find(c => c.id === selectedCustomerId);
    const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    
    const newOrder: SalesOrder = {
        id: `SO-2024-${Math.floor(Math.random() * 10000)}`,
        customerId: selectedCustomerId,
        customerName: customer?.name || 'Unknown Customer',
        salesRep: salesRepName || 'Unknown Agent',
        date: new Date().toISOString().split('T')[0],
        status: OrderStatus.PENDING,
        paymentStatus: PaymentStatus.UNPAID,
        total: total,
        items: cart.map(c => {
            const p = MOCK_PRODUCTS.find(prod => prod.id === c.id);
            return {
                productId: c.id,
                productName: p?.name || 'Unknown Product',
                quantity: c.qty,
                price: c.price
            };
        })
    };
    
    MOCK_ORDERS.unshift(newOrder);
    setIsSubmittingOrder(false);
    alert(`Order ${newOrder.id} submitted successfully!`);
    setCart([]);
    setManualProductId('');
    setManualSearchTerm('');
    setManualQuantity(1);
    setSalesRepName(MOCK_USERS_LIST[0].name);
    setView('list');
    setActiveTab('orders');
  };

  const addToCart = (productId: string) => {
    const product = MOCK_PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    setCart(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing) {
        return prev.map(item => 
          item.id === productId ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { id: productId, qty: 1, price: product.price }];
    });
  };

  const handleAddManualItem = () => {
    if (!manualProductId) return;
    const product = MOCK_PRODUCTS.find(p => p.id === manualProductId);
    if (!product) return;

    const qty = manualQuantity > 0 ? manualQuantity : 1;
    
    setCart(prev => {
      const existing = prev.find(item => item.id === manualProductId);
      if (existing) {
        return prev.map(item => 
          item.id === manualProductId ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { id: manualProductId, qty: qty, price: product.price }];
    });
    setManualProductId('');
    setManualSearchTerm('');
    setManualQuantity(1);
    setShowProductDropdown(false);
  };

  const updateCartItem = (id: string, field: 'qty' | 'price', value: number) => {
      if (value < 0) return;
      setCart(prev => prev.map(item => {
          if (item.id === id) {
              return { ...item, [field]: value };
          }
          return item;
      }));
  };

  const removeCartItem = (id: string) => {
      setCart(prev => prev.filter(i => i.id !== id));
  };

  const handleUpdateStatus = (status: OrderStatus) => {
    if (selectedOrder) {
      setSelectedOrder({ ...selectedOrder, status });
      alert(`Order status updated to ${status}`);
    }
  };

  const handleEditCustomer = (customer: Customer) => {
    setCustomerFormData(customer);
    setIsEditingCustomer(true);
    setCustomerView('form');
  };

  const handleAddCustomer = () => {
    setCustomerFormData({
        id: '', name: '', email: '', phone: '', address: '', status: 'ACTIVE', joinDate: new Date().toISOString().split('T')[0]
    });
    setIsEditingCustomer(false);
    setCustomerView('form');
  };

  const handleSaveCustomer = async () => {
    if (!customerFormData.name || !customerFormData.email) {
        alert("Validation Error: Name and Email are required");
        return;
    }
    setIsSavingCustomer(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    let updatedCustomers;
    if (isEditingCustomer) {
        updatedCustomers = customers.map(c => c.id === customerFormData.id ? customerFormData : c);
    } else {
        const newCustomer = { ...customerFormData, id: `C${Date.now().toString().slice(-4)}` };
        updatedCustomers = [...customers, newCustomer];
    }
    setCustomers(updatedCustomers);
    sessionCustomers = updatedCustomers;
    setIsSavingCustomer(false);
    alert(`Customer "${customerFormData.name}" has been ${isEditingCustomer ? 'updated' : 'created'} successfully.`);
    setCustomerView('list');
  };

  const handleDeleteCustomer = (id: string) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
        const updatedCustomers = customers.filter(c => c.id !== id);
        setCustomers(updatedCustomers);
        sessionCustomers = updatedCustomers;
    }
  };

  const handleUpdateReturnStatus = (status: 'APPROVED' | 'REFUNDED' | 'REJECTED') => {
    if (!selectedReturn) return;
    const updatedReturn = { ...selectedReturn, status };
    const updatedList = returns.map(r => r.id === selectedReturn.id ? updatedReturn : r);
    setReturns(updatedList);
    sessionReturns = updatedList;
    setSelectedReturn(updatedReturn);
    alert(`RMA ${selectedReturn.id} status updated to ${status}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'DELIVERED': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'PENDING': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'SHIPPED': return 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20';
      case 'APPROVED': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
      default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
    }
  };

  const InvoiceModal = () => {
    if (!showInvoice || !selectedOrder) return null;
    return (
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in" onClick={() => setShowInvoice(false)}>
        <div className="w-full max-w-3xl bg-white text-black rounded-lg shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
           <div className="p-8">
              <div className="flex justify-between items-start border-b border-gray-200 pb-6 mb-6">
                 <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">INVOICE</h1>
                    <p className="text-gray-500 mt-1">#{selectedOrder.id}</p>
                 </div>
                 <div className="text-right">
                    <h3 className="text-lg font-bold text-cyan-700">KIRATAMA ERP</h3>
                    <p className="text-sm text-gray-500">Neo Jakarta HQ, Sector 1<br/>Indonesia</p>
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-8 mb-8">
                 <div>
                    <p className="text-xs uppercase font-bold text-gray-400 mb-1">Bill To</p>
                    <p className="font-bold text-gray-900">{selectedOrder.customerName}</p>
                    <p className="text-sm text-gray-600">ID: {selectedOrder.customerId}</p>
                 </div>
                 <div className="text-right">
                    <p className="text-xs uppercase font-bold text-gray-400 mb-1">Date</p>
                    <p className="font-bold text-gray-900">{selectedOrder.date}</p>
                    <p className="text-xs uppercase font-bold text-gray-400 mb-1 mt-2">Sales Rep</p>
                    <p className="font-bold text-gray-900">{selectedOrder.salesRep || '-'}</p>
                 </div>
              </div>

              <table className="w-full text-left mb-8">
                 <thead className="bg-gray-100 text-gray-500 text-xs uppercase font-bold">
                    <tr>
                       <th className="p-3">Item</th>
                       <th className="p-3 text-right">Qty</th>
                       <th className="p-3 text-right">Price</th>
                       <th className="p-3 text-right">Total</th>
                    </tr>
                 </thead>
                 <tbody className="text-sm text-gray-700 divide-y divide-gray-100">
                    {selectedOrder.items.map((item, idx) => (
                       <tr key={idx}>
                          <td className="p-3 font-medium">{item.productName}</td>
                          <td className="p-3 text-right">{item.quantity}</td>
                          <td className="p-3 text-right">{item.price.toLocaleString()}</td>
                          <td className="p-3 text-right font-bold">{(item.price * item.quantity).toLocaleString()}</td>
                       </tr>
                    ))}
                 </tbody>
              </table>

              <div className="flex justify-end">
                 <div className="w-64 space-y-2">
                    <div className="flex justify-between text-sm">
                       <span className="text-gray-600">Subtotal</span>
                       <span className="font-medium">{selectedOrder.total.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                       <span className="text-gray-600">Tax (11%)</span>
                       <span className="font-medium">{Math.floor(selectedOrder.total * 0.11).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-2 mt-2">
                       <span>Total</span>
                       <span className="text-cyan-700">{Math.floor(selectedOrder.total * 1.11).toLocaleString()}</span>
                    </div>
                 </div>
              </div>

              <div className="mt-12 pt-6 border-t border-gray-200 text-center text-xs text-gray-400">
                 <p>Thank you for your business. Please process payment within 14 days.</p>
              </div>
           </div>
           <div className="bg-gray-50 p-4 flex justify-end gap-3 border-t border-gray-200">
              <button onClick={() => setShowInvoice(false)} className="px-4 py-2 text-gray-600 hover:text-gray-800 font-medium">Close</button>
              <button onClick={() => alert("Printing...")} className="px-4 py-2 bg-gray-900 text-white rounded hover:bg-black font-medium flex items-center gap-2">
                 <Printer size={16}/> Print
              </button>
           </div>
        </div>
      </div>
    );
  };

  const ProductDetailsModal = () => {
    if (!selectedProduct) return null;
    return (
      <div 
        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in" 
        onClick={() => setSelectedProduct(null)}
      >
        <div className="w-full max-w-2xl transform transition-all" onClick={e => e.stopPropagation()}>
          <GlassCard neonColor="cyan" className="relative">
            <button className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full" onClick={() => setSelectedProduct(null)}>
              <X size={20} />
            </button>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-1/3 aspect-square bg-gradient-to-br from-cyan-900/40 to-blue-900/40 rounded-xl border border-cyan-500/20 flex items-center justify-center">
                <Box size={64} className="text-cyan-400 opacity-50" />
              </div>
              <div className="flex-1 space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/20 text-cyan-400 uppercase border border-cyan-500/30">{selectedProduct.category}</span>
                    <span className="text-xs text-gray-500 font-mono">{selectedProduct.sku}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{selectedProduct.name}</h3>
                  <div className="flex items-center gap-2 mt-2">
                     <p className="text-2xl font-mono text-cyan-300">IDR {selectedProduct.price.toLocaleString()}</p>
                     <div className="ml-auto px-2 py-1 bg-white rounded flex flex-col items-center">
                        <div className="flex gap-[1px]">
                          {Array.from({length: 20}).map((_, i) => (
                             <div key={i} className={`h-4 w-[1px] ${Math.random() > 0.5 ? 'bg-black' : 'bg-transparent'}`}></div>
                          ))}
                        </div>
                        <span className="text-[6px] text-black font-mono">{selectedProduct.sku}</span>
                     </div>
                  </div>
                </div>
                <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                   <p className="text-sm text-gray-300 leading-relaxed">{selectedProduct.description || "No description available."}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 flex justify-end gap-3">
                   <button onClick={() => setSelectedProduct(null)} className="px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 text-gray-300">Close</button>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    );
  };

  const renderCustomerForm = () => (
      <GlassCard className="max-w-3xl mx-auto" title={isEditingCustomer ? "Edit Customer" : "Add New Customer"}>
          <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                      <label className="text-xs uppercase text-gray-500 font-bold">Customer Name <span className="text-red-500">*</span></label>
                      <input type="text" value={customerFormData.name} onChange={e => setCustomerFormData({...customerFormData, name: e.target.value})} className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 outline-none disabled:opacity-50" disabled={isSavingCustomer} />
                  </div>
                  <div className="space-y-2">
                      <label className="text-xs uppercase text-gray-500 font-bold">Email Address <span className="text-red-500">*</span></label>
                      <input type="email" value={customerFormData.email} onChange={e => setCustomerFormData({...customerFormData, email: e.target.value})} className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 outline-none disabled:opacity-50" disabled={isSavingCustomer} />
                  </div>
                  <div className="space-y-2">
                      <label className="text-xs uppercase text-gray-500 font-bold">Phone Number</label>
                      <input type="text" value={customerFormData.phone} onChange={e => setCustomerFormData({...customerFormData, phone: e.target.value})} className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 outline-none disabled:opacity-50" disabled={isSavingCustomer} />
                  </div>
                   <div className="space-y-2">
                      <label className="text-xs uppercase text-gray-500 font-bold">Status</label>
                      <select value={customerFormData.status} onChange={e => setCustomerFormData({...customerFormData, status: e.target.value as 'ACTIVE' | 'INACTIVE'})} className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 outline-none disabled:opacity-50" disabled={isSavingCustomer}>
                          <option value="ACTIVE">Active</option>
                          <option value="INACTIVE">Inactive</option>
                      </select>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                      <label className="text-xs uppercase text-gray-500 font-bold">Address</label>
                      <textarea value={customerFormData.address} onChange={e => setCustomerFormData({...customerFormData, address: e.target.value})} className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 outline-none h-24 disabled:opacity-50" disabled={isSavingCustomer} />
                  </div>
              </div>
              <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
                  <button onClick={() => setCustomerView('list')} disabled={isSavingCustomer} className="px-6 py-2 border border-white/10 rounded-lg hover:bg-white/5 text-gray-300 disabled:opacity-50 transition-colors">Cancel</button>
                  <button onClick={handleSaveCustomer} disabled={isSavingCustomer} className="px-6 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg text-white font-bold flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed transition-all shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                      {isSavingCustomer ? <><Loader2 size={18} className="animate-spin"/> Saving...</> : <><Save size={18} /> {isEditingCustomer ? 'Update Customer' : 'Save Customer'}</>}
                  </button>
              </div>
          </div>
      </GlassCard>
  );

  const renderDashboard = () => {
    const salesByRep: Record<string, number> = {};
    MOCK_ORDERS.forEach(order => {
        const rep = order.salesRep || 'Unassigned';
        salesByRep[rep] = (salesByRep[rep] || 0) + order.total;
    });
    const salesRepData = Object.entries(salesByRep).map(([name, value]) => ({ name, value })).sort((a,b) => b.value - a.value);

    return (
    <div className="space-y-6 animate-fade-in">
       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <GlassCard neonColor="cyan">
             <div className="flex justify-between items-start">
                <div>
                   <p className="text-xs text-gray-400 uppercase">Total Revenue</p>
                   <h3 className="text-2xl font-mono font-bold text-white mt-1">IDR 158M</h3>
                   <p className="text-xs text-green-400 mt-1 flex items-center gap-1"><TrendingUp size={12}/> +12%</p>
                </div>
                <div className="p-3 bg-cyan-500/20 rounded-lg text-cyan-400"><DollarSign size={24}/></div>
             </div>
          </GlassCard>
           <GlassCard neonColor="blue">
             <div className="flex justify-between items-start">
                <div>
                   <p className="text-xs text-gray-400 uppercase">Orders</p>
                   <h3 className="text-2xl font-mono font-bold text-white mt-1">142</h3>
                   <p className="text-xs text-blue-400 mt-1 flex items-center gap-1"><ShoppingCart size={12}/> Active</p>
                </div>
                <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400"><Box size={24}/></div>
             </div>
          </GlassCard>
           <GlassCard neonColor="purple">
             <div className="flex justify-between items-start">
                <div>
                   <p className="text-xs text-gray-400 uppercase">Customers</p>
                   <h3 className="text-2xl font-mono font-bold text-white mt-1">84</h3>
                   <p className="text-xs text-purple-400 mt-1 flex items-center gap-1"><Users size={12}/> +4 New</p>
                </div>
                <div className="p-3 bg-purple-500/20 rounded-lg text-purple-400"><Users size={24}/></div>
             </div>
          </GlassCard>
           <GlassCard neonColor="pink">
             <div className="flex justify-between items-start">
                <div>
                   <p className="text-xs text-gray-400 uppercase">Returns</p>
                   <h3 className="text-2xl font-mono font-bold text-white mt-1">2</h3>
                   <p className="text-xs text-pink-400 mt-1 flex items-center gap-1"><RotateCcw size={12}/> Action Req</p>
                </div>
                <div className="p-3 bg-pink-500/20 rounded-lg text-pink-400"><RotateCcw size={24}/></div>
             </div>
          </GlassCard>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <GlassCard title="Sales Trend">
             <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                   <AreaChart data={[
                      {name: 'Mon', val: 4000}, {name: 'Tue', val: 3000}, {name: 'Wed', val: 5000},
                      {name: 'Thu', val: 2780}, {name: 'Fri', val: 6890}, {name: 'Sat', val: 4390}, {name: 'Sun', val: 7490}
                   ]}>
                      <defs>
                        <linearGradient id="colorSalesVal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/>
                      <XAxis dataKey="name" stroke="#64748b"/>
                      <YAxis stroke="#64748b"/>
                      <Tooltip contentStyle={{backgroundColor: '#0f172a', borderColor: '#334155'}}/>
                      <Area type="monotone" dataKey="val" stroke="#06b6d4" fillOpacity={1} fill="url(#colorSalesVal)" />
                   </AreaChart>
                </ResponsiveContainer>
             </div>
          </GlassCard>
          
           <GlassCard title="Top Sales Representatives">
             <div className="space-y-4">
                {salesRepData.map((rep, i) => (
                   <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 border border-transparent hover:border-white/10 transition-all">
                      <div className="text-lg font-bold text-gray-600 font-mono w-6">0{i+1}</div>
                      <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400 text-xs font-bold border border-cyan-500/30">
                         {rep.name.substring(0,2).toUpperCase()}
                      </div>
                      <div className="flex-1">
                         <h4 className="text-white font-medium">{rep.name}</h4>
                         <div className="h-1.5 w-full bg-gray-800 rounded-full mt-1.5 overflow-hidden">
                             <div className="h-full bg-cyan-500" style={{ width: `${(rep.value / salesRepData[0].value) * 100}%` }}></div>
                         </div>
                      </div>
                      <div className="text-right">
                         <p className="text-cyan-400 font-mono font-bold text-sm">{(rep.value / 1000000).toFixed(1)}M</p>
                      </div>
                   </div>
                ))}
             </div>
          </GlassCard>
       </div>
    </div>
  );
  };

  const renderCustomers = () => {
      if (customerView === 'form') return renderCustomerForm();
      const filteredCustomers = customers.filter(c => 
          c.name.toLowerCase().includes(customerSearchTerm.toLowerCase()) ||
          c.email.toLowerCase().includes(customerSearchTerm.toLowerCase())
      );
      return (
        <div className="animate-fade-in space-y-6">
            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 text-gray-500" size={18} />
                    <input type="text" value={customerSearchTerm} onChange={(e) => setCustomerSearchTerm(e.target.value)} placeholder="Search Customers..." className="w-full bg-black/30 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white focus:border-cyan-500 focus:outline-none" />
                </div>
                <button onClick={handleAddCustomer} className="px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg font-semibold flex items-center gap-2 transition-all">
                    <Plus size={18} /> Add Customer
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCustomers.map(cust => (
                    <GlassCard key={cust.id} className="relative group p-0 overflow-hidden">
                        <div className="p-4 bg-gradient-to-br from-white/5 to-transparent">
                            <div className="flex justify-between items-start mb-2">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-black flex items-center justify-center font-bold text-white border border-white/10">{cust.name.substring(0,2).toUpperCase()}</div>
                                <div className="flex gap-2">
                                     <button onClick={() => handleEditCustomer(cust)} className="p-1 text-gray-400 hover:text-white hover:bg-white/10 rounded"><Edit size={14} /></button>
                                     <button onClick={() => handleDeleteCustomer(cust.id)} className="p-1 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded"><Trash2 size={14} /></button>
                                </div>
                            </div>
                            <h3 className="text-lg font-bold text-white mb-1 truncate">{cust.name}</h3>
                            <div className="flex items-center gap-2"><span className={`w-2 h-2 rounded-full ${cust.status === 'ACTIVE' ? 'bg-green-500' : 'bg-red-500'}`} /><p className="text-xs text-gray-500 font-mono">{cust.id}</p></div>
                        </div>
                        <div className="p-4 space-y-3 bg-black/20">
                            <div className="space-y-2 text-sm text-gray-300">
                                <div className="flex items-center gap-2 truncate"><User size={14} className="text-cyan-500 shrink-0"/> {cust.email}</div>
                                <div className="flex items-center gap-2 truncate"><Phone size={14} className="text-cyan-500 shrink-0"/> {cust.phone || 'N/A'}</div>
                                <div className="flex items-center gap-2 truncate"><MapPin size={14} className="text-cyan-500 shrink-0"/> {cust.address}</div>
                            </div>
                            <div className="pt-3 mt-2 border-t border-white/5 flex justify-between items-center">
                                <span className="text-xs text-gray-500">History</span>
                                <span className="text-xs font-mono text-cyan-400">{MOCK_ORDERS.filter(o => o.customerId === cust.id).length} Orders</span>
                            </div>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </div>
      );
  };

  const renderReturnDetails = () => {
    if (!selectedReturn) return null;
    return (
        <div className="space-y-6 animate-fade-in">
             <div className="flex justify-between items-center">
              <button onClick={() => setView('list')} className="flex items-center gap-2 text-gray-400 hover:text-white"><ArrowLeft size={18}/> Back to Returns</button>
              <div className="flex items-center gap-3">
                 <span className="text-gray-400 font-mono text-sm">{selectedReturn.date}</span>
                 <span className={`px-3 py-1 rounded-full text-xs font-bold border ${selectedReturn.status === 'APPROVED' ? 'text-green-400 bg-green-500/10 border-green-500/20' : selectedReturn.status === 'PENDING' ? 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20' : selectedReturn.status === 'REFUNDED' ? 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20' : 'text-red-400 bg-red-500/10 border-red-500/20'}`}>{selectedReturn.status}</span>
              </div>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <GlassCard title={`RMA Details: ${selectedReturn.id}`}>
                    <div className="space-y-4">
                        <div><p className="text-xs text-gray-500 uppercase">Customer</p><p className="text-lg font-bold text-white">{selectedReturn.customerName}</p></div>
                        <div><p className="text-xs text-gray-500 uppercase">Original Order</p><p className="text-lg font-mono text-cyan-400">{selectedReturn.orderId}</p></div>
                        <div><p className="text-xs text-gray-500 uppercase">Reason for Return</p><div className="p-3 bg-white/5 rounded-lg text-gray-300 italic">"{selectedReturn.reason}"</div></div>
                        <div><p className="text-xs text-gray-500 uppercase">Refund Amount</p><p className="text-2xl font-mono font-bold text-white">IDR {selectedReturn.amount.toLocaleString()}</p></div>
                    </div>
                </GlassCard>
                <GlassCard title="Actions">
                    <div className="space-y-3">
                        {selectedReturn.status === 'PENDING' && (
                            <>
                                <button onClick={() => handleUpdateReturnStatus('APPROVED')} className="w-full py-3 bg-green-600/20 hover:bg-green-600/30 border border-green-500/30 text-green-400 rounded-lg font-bold flex items-center justify-center gap-2"><CheckCircle size={18} /> Approve Request</button>
                                <button onClick={() => handleUpdateReturnStatus('REJECTED')} className="w-full py-3 bg-red-600/20 hover:bg-red-600/30 border border-red-500/30 text-red-400 rounded-lg font-bold flex items-center justify-center gap-2"><XCircle size={18} /> Reject Request</button>
                            </>
                        )}
                        {selectedReturn.status === 'APPROVED' && (
                            <button onClick={() => handleUpdateReturnStatus('REFUNDED')} className="w-full py-3 bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/30 text-cyan-400 rounded-lg font-bold flex items-center justify-center gap-2"><RefreshCcw size={18} /> Process Refund</button>
                        )}
                        {(selectedReturn.status === 'REFUNDED' || selectedReturn.status === 'REJECTED') && (
                            <div className="text-center text-gray-500 py-4"><p>No further actions available.</p></div>
                        )}
                    </div>
                </GlassCard>
           </div>
        </div>
    );
  };

  const renderReturns = () => (
     <div className="animate-fade-in">
        <GlassCard title="RMA Requests (Returns)">
           <div className="overflow-x-auto">
              <table className="w-full text-left">
                 <thead className="bg-white/5 text-gray-400 text-xs uppercase font-mono">
                    <tr><th className="p-4">RMA ID</th><th className="p-4">Order Ref</th><th className="p-4">Customer</th><th className="p-4">Reason</th><th className="p-4">Status</th><th className="p-4 text-right">Action</th></tr>
                 </thead>
                 <tbody className="divide-y divide-white/5">
                    {returns.map(rma => (
                       <tr key={rma.id} className="hover:bg-white/5">
                          <td className="p-4 font-mono text-pink-400">{rma.id}</td>
                          <td className="p-4 font-mono text-gray-400">{rma.orderId}</td>
                          <td className="p-4 text-white">{rma.customerName}</td>
                          <td className="p-4 text-gray-300">{rma.reason}</td>
                          <td className="p-4">
                             <span className={`px-2 py-1 rounded text-[10px] font-bold border uppercase ${rma.status === 'APPROVED' ? 'text-green-400 bg-green-500/10 border-green-500/20' : rma.status === 'PENDING' ? 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20' : rma.status === 'REFUNDED' ? 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20' : 'text-red-400 bg-red-500/10 border-red-500/20'}`}>{rma.status}</span>
                          </td>
                          <td className="p-4 text-right">
                             <button onClick={() => { setSelectedReturn(rma); setView('return-details'); }} className="text-xs text-gray-400 hover:text-white border border-white/10 px-2 py-1 rounded hover:bg-white/10">Manage</button>
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </GlassCard>
     </div>
  );

  const renderCreateOrder = () => {
    const filteredProducts = MOCK_PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(manualSearchTerm.toLowerCase()) || 
        p.sku.toLowerCase().includes(manualSearchTerm.toLowerCase())
    );

    return (
     <div className="space-y-6 animate-fade-in">
        {showProductDropdown && <div className="fixed inset-0 z-40" onClick={() => setShowProductDropdown(false)} />}
        
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-mono font-bold text-white">New Sales Order</h2>
          <button onClick={() => setView('list')} className="px-4 py-2 rounded-lg border border-white/20 hover:bg-white/10 text-gray-300">Cancel</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Changed from Grid to Vertical List Container */}
          <GlassCard className="lg:col-span-2" title="Product Catalog">
            <div className="flex flex-col space-y-3 max-h-[600px] overflow-y-auto custom-scrollbar pr-2">
              {MOCK_PRODUCTS.map(product => (
                <div key={product.id} className="p-3 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-500/50 hover:bg-white/10 transition-all group flex flex-row items-center justify-between gap-4">
                  {/* Product Info */}
                  <div className="flex-1 min-w-0 cursor-pointer" onClick={() => setSelectedProduct(product)}>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded bg-black/40 flex items-center justify-center text-cyan-500">
                             <Box size={20} />
                        </div>
                        <div>
                            <h4 className="font-bold text-white group-hover:text-cyan-400 transition-colors truncate">{product.name}</h4>
                            <div className="flex items-center gap-2">
                                <span className="text-xs text-gray-400 font-mono">{product.sku}</span>
                                <span className="text-[10px] bg-gray-800 px-1.5 py-0.5 rounded text-gray-300">Stock: {product.stock}</span>
                            </div>
                        </div>
                    </div>
                  </div>

                  {/* Price & Actions */}
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-cyan-300 font-medium whitespace-nowrap">IDR {product.price.toLocaleString()}</span>
                    <div className="flex gap-2">
                      <button onClick={() => setSelectedProduct(product)} className="p-2 rounded-lg bg-black/40 hover:bg-white/20 text-gray-400 hover:text-white transition-all"><Info size={16} /></button>
                      <button onClick={() => addToCart(product.id)} className="p-2 rounded-lg bg-cyan-600/20 hover:bg-cyan-500 hover:text-black border border-cyan-500/30 text-cyan-400 transition-all"><Plus size={16} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard title="Current Order" className={showProductDropdown ? "z-50 relative overflow-visible" : ""}>
            <div className="space-y-4 mb-6">
              <div className="space-y-2">
                <label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Customer</label>
                <select value={selectedCustomerId} onChange={(e) => setSelectedCustomerId(e.target.value)} className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 focus:outline-none">
                   {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                 <label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Sales Representative</label>
                 <div className="relative">
                    <User className="absolute left-3 top-3 text-gray-500" size={16} />
                    <select value={salesRepName} onChange={(e) => setSalesRepName(e.target.value)} className="w-full bg-black/50 border border-white/20 rounded-lg pl-10 pr-3 py-3 text-white focus:border-cyan-500 focus:outline-none appearance-none">
                      <option value="" disabled>Select Representative</option>
                      {MOCK_USERS_LIST.map(user => (<option key={user.id} value={user.name}>{user.name} ({user.roleName})</option>))}
                    </select>
                 </div>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-3 relative mt-4">
                  <p className="text-xs uppercase text-gray-500 font-bold tracking-wider">Quick Add Item</p>
                  <div className="flex gap-2">
                      <div className={`relative flex-1 ${showProductDropdown ? 'z-50' : ''}`}>
                          <input type="text" value={manualSearchTerm} onChange={(e) => { setManualSearchTerm(e.target.value); setManualProductId(''); setShowProductDropdown(true); }} onFocus={() => setShowProductDropdown(true)} placeholder="Search Product..." className="w-full bg-black/50 border border-white/20 rounded-lg p-2 text-sm text-white focus:border-cyan-500 outline-none placeholder-gray-600" />
                          {showProductDropdown && (
                              <div className="absolute top-full left-0 w-full max-h-48 overflow-y-auto bg-[#0a0a0a] border border-white/20 rounded-lg mt-1 z-50 custom-scrollbar shadow-xl">
                                  {filteredProducts.length === 0 ? (
                                      <div className="p-3 text-sm text-gray-500 text-center">No products found</div>
                                  ) : (
                                      filteredProducts.map(p => (
                                          <div key={p.id} onClick={() => { setManualProductId(p.id); setManualSearchTerm(p.name); setShowProductDropdown(false); }} className="p-2 hover:bg-white/10 cursor-pointer text-sm text-gray-300 flex justify-between">
                                              <span>{p.name}</span>
                                              <span className="text-gray-500 text-xs font-mono">{p.stock} left</span>
                                          </div>
                                      ))
                                  )}
                              </div>
                          )}
                      </div>
                      <input type="number" min="1" value={manualQuantity} onChange={(e) => setManualQuantity(parseInt(e.target.value) || 0)} className="w-20 bg-black/50 border border-white/20 rounded-lg p-2 text-sm text-white focus:border-cyan-500 outline-none" />
                      <button onClick={handleAddManualItem} className="p-2 bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/30 rounded-lg text-cyan-400 transition-colors"><Plus size={18} /></button>
                  </div>
              </div>

              <div className="border-t border-white/10 my-4 pt-4">
                <h4 className="text-sm text-gray-400 mb-2">Items: {cart.length}</h4>
                <ul className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                   {cart.map((item) => (
                      <li key={item.id} className="flex flex-col text-sm text-gray-300 bg-white/5 p-3 rounded-lg group hover:bg-white/10 transition-colors gap-2">
                        <div className="flex justify-between items-start">
                            <span className="block font-medium">{MOCK_PRODUCTS.find(p => p.id === item.id)?.name}</span>
                            <button onClick={() => removeCartItem(item.id)} className="p-1 text-gray-500 hover:text-red-400 transition-colors"><Trash2 size={14}/></button>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="flex-1">
                                <label className="text-[10px] text-gray-500 uppercase block mb-1">Unit Price</label>
                                <div className="relative">
                                    <span className="absolute left-2 top-1.5 text-xs text-gray-500">Rp</span>
                                    <input type="number" className="w-full bg-black/30 border border-white/10 rounded px-1 py-1 pl-7 text-xs focus:border-cyan-500 outline-none text-white font-mono" value={item.price} onChange={(e) => updateCartItem(item.id, 'price', parseInt(e.target.value) || 0)} />
                                </div>
                            </div>
                            <div className="w-16">
                                <label className="text-[10px] text-gray-500 uppercase block mb-1">Qty</label>
                                <input type="number" className="w-full bg-black/30 border border-white/10 rounded px-1 py-1 text-center text-xs focus:border-cyan-500 outline-none text-white font-mono" value={item.qty} onChange={(e) => updateCartItem(item.id, 'qty', parseInt(e.target.value) || 0)} />
                            </div>
                        </div>
                         <div className="text-right pt-1">
                             <span className="text-xs text-cyan-400 font-mono">{(item.price * item.qty).toLocaleString()}</span>
                         </div>
                      </li>
                   ))}
                </ul>
                <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-end">
                    <span className="text-sm text-gray-400">Total Estimate</span>
                    <span className="text-xl font-mono font-bold text-cyan-400">IDR {cart.reduce((acc, item) => acc + (item.price * item.qty), 0).toLocaleString()}</span>
                </div>
              </div>
            </div>
            <button onClick={handleCreateOrder} disabled={cart.length === 0 || isSubmittingOrder} className="w-full py-3 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg font-bold text-white shadow-[0_0_15px_rgba(6,182,212,0.4)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                {isSubmittingOrder ? <><Loader2 className="animate-spin" size={20} /> Processing...</> : "Submit Order"}
            </button>
          </GlassCard>
        </div>
     </div>
    );
  };

  const renderDetails = () => {
    if (!selectedOrder) return null;
    return (
       <div className="space-y-6 animate-fade-in">
           <div className="flex justify-between items-center">
              <button onClick={() => setView('list')} className="flex items-center gap-2 text-gray-400 hover:text-white"><ArrowLeft size={18}/> Back</button>
              <div className="flex items-center gap-3">
                 <span className="text-gray-400 font-mono text-sm">{selectedOrder.date}</span>
                 <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(selectedOrder.status)}`}>{selectedOrder.status}</span>
              </div>
           </div>
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="space-y-6 lg:col-span-2">
                 <GlassCard title={`Order ${selectedOrder.id}`}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                       <div>
                          <h4 className="text-sm font-bold text-white uppercase mb-4 flex items-center gap-2"><User size={16} className="text-cyan-400"/> Customer</h4>
                          <div className="bg-white/5 rounded-xl p-4 border border-white/5"><p className="text-white font-bold text-lg">{selectedOrder.customerName}</p><p className="text-gray-400 text-sm">ID: <span className="font-mono">{selectedOrder.customerId}</span></p></div>
                       </div>
                       <div>
                          <h4 className="text-sm font-bold text-white uppercase mb-4 flex items-center gap-2"><Truck size={16} className="text-cyan-400"/> Shipping</h4>
                          <div className="bg-white/5 rounded-xl p-4 border border-white/5"><p className="text-sm text-gray-300">Courier: <span className="text-white">Internal Fleet</span></p><p className="text-sm text-gray-300">Tracking: <span className="font-mono text-cyan-400">TRK-{selectedOrder.id.split('-')[1]}</span></p></div>
                       </div>
                    </div>
                     <div className="mb-6">
                         <h4 className="text-sm font-bold text-white uppercase mb-2 flex items-center gap-2"><User size={16} className="text-cyan-400"/> Sales Representative</h4>
                         <p className="text-gray-300 text-sm ml-6">{selectedOrder.salesRep}</p>
                     </div>
                    <div>
                       <h4 className="text-sm font-bold text-white uppercase mb-4 flex items-center gap-2"><Box size={16} className="text-cyan-400"/> Items</h4>
                       <table className="w-full text-left bg-black/20 rounded-xl overflow-hidden">
                          <thead className="bg-white/5 text-gray-500 text-xs uppercase font-mono"><tr><th className="p-3">Product</th><th className="p-3 text-center">Qty</th><th className="p-3 text-right">Total</th></tr></thead>
                          <tbody className="divide-y divide-white/5 text-sm">
                             {selectedOrder.items.map((item, idx) => (
                                <tr key={idx}><td className="p-3">{item.productName}</td><td className="p-3 text-center">{item.quantity}</td><td className="p-3 text-right text-cyan-300 font-mono">{(item.quantity * item.price).toLocaleString()}</td></tr>
                             ))}
                          </tbody>
                       </table>
                    </div>
                 </GlassCard>
              </div>
              <div className="space-y-6">
                 <GlassCard title="Payment">
                    <div className="space-y-3">
                       <div className="flex justify-between text-sm"><span className="text-gray-400">Subtotal</span><span className="text-white font-mono">{selectedOrder.total.toLocaleString()}</span></div>
                       <div className="flex justify-between text-sm"><span className="text-gray-400">Tax (11%)</span><span className="text-white font-mono">{Math.floor(selectedOrder.total * 0.11).toLocaleString()}</span></div>
                       <div className="border-t border-white/10 pt-3 mt-3 flex justify-between items-end"><span className="text-white font-bold">Total</span><span className="text-xl text-cyan-400 font-mono font-bold">{Math.floor(selectedOrder.total * 1.11).toLocaleString()}</span></div>
                       <div className="mt-4 p-3 bg-white/5 rounded-lg flex justify-between items-center">
                          <span className="text-xs text-gray-400 uppercase font-bold">Status</span>
                          <span className={`text-xs font-bold px-2 py-1 rounded border ${selectedOrder.paymentStatus === 'PAID' ? 'text-green-400 border-green-500/30' : 'text-red-400 border-red-500/30'}`}>{selectedOrder.paymentStatus}</span>
                       </div>
                    </div>
                 </GlassCard>
                 <GlassCard title="Actions">
                    <div className="flex flex-col gap-3">
                       <button onClick={() => setShowInvoice(true)} className="flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm text-gray-300 hover:text-white transition-all"><Printer size={16}/> View Invoice</button>
                       {selectedOrder.status === OrderStatus.PENDING && (<button onClick={() => handleUpdateStatus(OrderStatus.APPROVED)} className="flex items-center justify-center gap-2 py-3 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 rounded-lg text-sm text-blue-400 transition-all"><Check size={16}/> Approve Order</button>)}
                       {selectedOrder.status === OrderStatus.APPROVED && (<button onClick={() => handleUpdateStatus(OrderStatus.SHIPPED)} className="flex items-center justify-center gap-2 py-3 bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/30 rounded-lg text-sm text-cyan-400 transition-all"><Truck size={16}/> Mark Shipped</button>)}
                       {selectedOrder.status === OrderStatus.SHIPPED && (<button onClick={() => handleUpdateStatus(OrderStatus.DELIVERED)} className="flex items-center justify-center gap-2 py-3 bg-green-600/20 hover:bg-green-600/30 border border-green-500/30 rounded-lg text-sm text-green-400 transition-all"><BadgeCheck size={16}/> Confirm Delivery</button>)}
                    </div>
                 </GlassCard>
              </div>
           </div>
       </div>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <InvoiceModal />
      <ProductDetailsModal />
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div><h2 className="text-3xl font-mono font-bold text-white tracking-tight">Sales & Distribution</h2><p className="text-gray-400">Order management, CRM, and returns processing.</p></div>
        {view === 'list' && (<button onClick={() => setView('create')} className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl font-semibold backdrop-blur-md transition-all group"><Plus size={18} className="text-cyan-400 group-hover:rotate-90 transition-transform" /> <span>New Order</span></button>)}
      </div>
      {view === 'list' && (
         <div className="bg-white/5 border border-white/10 rounded-xl p-1 inline-flex gap-1 mb-4">
            <button onClick={() => setActiveTab('dashboard')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'dashboard' ? 'bg-cyan-500/20 text-cyan-400 shadow-lg' : 'text-gray-400 hover:text-white'}`}>Dashboard</button>
            <button onClick={() => setActiveTab('orders')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'orders' ? 'bg-cyan-500/20 text-cyan-400 shadow-lg' : 'text-gray-400 hover:text-white'}`}>Orders</button>
            <button onClick={() => setActiveTab('customers')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'customers' ? 'bg-cyan-500/20 text-cyan-400 shadow-lg' : 'text-gray-400 hover:text-white'}`}>Customers</button>
            <button onClick={() => setActiveTab('returns')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'returns' ? 'bg-cyan-500/20 text-cyan-400 shadow-lg' : 'text-gray-400 hover:text-white'}`}>Returns</button>
         </div>
      )}
      {view === 'create' && renderCreateOrder()}
      {view === 'details' && renderDetails()}
      {view === 'return-details' && renderReturnDetails()}
      {view === 'list' && activeTab === 'dashboard' && renderDashboard()}
      {view === 'list' && activeTab === 'customers' && renderCustomers()}
      {view === 'list' && activeTab === 'returns' && renderReturns()}
      {view === 'list' && activeTab === 'orders' && (
         <GlassCard className="p-0 overflow-hidden">
             <div className="p-4 border-b border-white/10 flex gap-4">
               <div className="relative flex-1 max-w-md"><Search className="absolute left-3 top-3 text-gray-500" size={18} /><input type="text" placeholder="Search Order ID, Customer..." className="w-full bg-black/30 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white focus:border-cyan-500 focus:outline-none"/></div>
               <div className="relative min-w-[200px]">
                 <select value={salesRepFilter} onChange={(e) => setSalesRepFilter(e.target.value)} className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-cyan-500 focus:outline-none appearance-none cursor-pointer">
                    <option value="ALL">All Representatives</option>
                    {MOCK_USERS_LIST.map(u => (<option key={u.id} value={u.name}>{u.name}</option>))}
                 </select>
                 <Filter size={18} className="absolute right-3 top-2.5 text-gray-500 pointer-events-none" />
               </div>
               <button className="p-2 border border-white/10 rounded-lg hover:bg-white/5 text-gray-400"><Filter size={20} /></button>
             </div>
             <div className="overflow-x-auto">
               <table className="w-full text-left">
                 <thead className="bg-white/5 text-gray-400 text-xs uppercase font-mono tracking-wider">
                   <tr><th className="p-4">ID</th><th className="p-4">Customer</th><th className="p-4">Sales Rep</th><th className="p-4">Date</th><th className="p-4">Amount</th><th className="p-4">Status</th><th className="p-4 text-right">Action</th></tr>
                 </thead>
                 <tbody className="divide-y divide-white/5">
                   {MOCK_ORDERS.filter(o => salesRepFilter === 'ALL' || o.salesRep === salesRepFilter).map((order) => (
                     <tr key={order.id} className="hover:bg-white/5 transition-colors cursor-pointer" onClick={() => { setSelectedOrder(order); setView('details'); }}>
                       <td className="p-4 font-mono text-cyan-300 font-medium">{order.id}</td>
                       <td className="p-4 font-semibold text-white">{order.customerName}</td>
                       <td className="p-4 text-gray-300 text-sm flex items-center gap-2">
                           <div className="w-5 h-5 rounded-full bg-gray-700 flex items-center justify-center text-[10px] text-white">{order.salesRep ? order.salesRep.substring(0,1) : '?'}</div>
                           {order.salesRep || '-'}
                       </td>
                       <td className="p-4 text-gray-400">{order.date}</td>
                       <td className="p-4 font-mono">IDR {order.total.toLocaleString()}</td>
                       <td className="p-4"><span className={`px-2 py-1 rounded text-xs font-bold border ${getStatusColor(order.status)}`}>{order.status}</span></td>
                       <td className="p-4 text-right"><button className="text-sm text-gray-400 hover:text-white underline decoration-gray-600 hover:decoration-cyan-400 underline-offset-4 transition-all">Details</button></td>
                     </tr>
                   ))}
                   {MOCK_ORDERS.filter(o => salesRepFilter === 'ALL' || o.salesRep === salesRepFilter).length === 0 && (
                       <tr><td colSpan={7} className="p-8 text-center text-gray-500">No orders found for the selected filter.</td></tr>
                   )}
                 </tbody>
               </table>
             </div>
         </GlassCard>
      )}
    </div>
  );
};

export default SalesModule;

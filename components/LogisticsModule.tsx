
import React, { useState } from 'react';
import GlassCard from './GlassCard';
import { MOCK_DELIVERIES, MOCK_ORDERS, MOCK_DRIVERS } from '../constants';
import { DeliveryOrder, DeliveryStatus, Driver } from '../types';
import { Truck, MapPin, Package, Clock, CheckCircle, Search, Filter, ArrowRight, User, AlertCircle, Phone, Navigation, Star, Activity, Car } from 'lucide-react';

const LogisticsModule: React.FC = () => {
  const [view, setView] = useState<'dashboard' | 'dispatch' | 'fleet'>('dashboard');
  const [deliveries, setDeliveries] = useState<DeliveryOrder[]>(MOCK_DELIVERIES);
  const [selectedDO, setSelectedDO] = useState<DeliveryOrder | null>(null);
  const [drivers, setDrivers] = useState<Driver[]>(MOCK_DRIVERS);

  // KPIs
  const activeDeliveries = deliveries.filter(d => d.status === DeliveryStatus.IN_TRANSIT || d.status === DeliveryStatus.PROCESSING).length;
  const pendingDispatch = deliveries.filter(d => d.status === DeliveryStatus.PENDING).length;
  const completedToday = deliveries.filter(d => d.status === DeliveryStatus.DELIVERED).length; // Simplified logic

  const getStatusColor = (status: DeliveryStatus) => {
    switch (status) {
      case DeliveryStatus.DELIVERED: return 'text-green-400 bg-green-500/10 border-green-500/20';
      case DeliveryStatus.IN_TRANSIT: return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20 animate-pulse';
      case DeliveryStatus.PROCESSING: return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
      case DeliveryStatus.PENDING: return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
      case DeliveryStatus.FAILED: return 'text-red-400 bg-red-500/10 border-red-500/20';
      default: return 'text-gray-400';
    }
  };

  const handleCreateDispatch = (soId: string) => {
    // Mock creating a new dispatch from Sales Order
    const order = MOCK_ORDERS.find(o => o.id === soId);
    if (!order) return;

    const newDO: DeliveryOrder = {
      id: `DO-${Date.now().toString().slice(-4)}`,
      soId: order.id,
      customerName: order.customerName,
      destination: 'Default Address', // Would come from Customer DB
      status: DeliveryStatus.PENDING,
      courier: 'Internal Fleet',
      estimatedArrival: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
      timeline: [{ status: DeliveryStatus.PENDING, timestamp: new Date().toLocaleString(), note: 'Dispatch Created' }]
    };

    setDeliveries([newDO, ...deliveries]);
    alert(`Dispatch created for ${soId}`);
  };

  const updateStatus = (id: string, newStatus: DeliveryStatus) => {
    setDeliveries(prev => prev.map(d => {
      if (d.id === id) {
        return {
          ...d,
          status: newStatus,
          timeline: [...d.timeline, { status: newStatus, timestamp: new Date().toLocaleString(), note: `Status updated to ${newStatus}` }]
        };
      }
      return d;
    }));
    if (selectedDO && selectedDO.id === id) {
      setSelectedDO(prev => prev ? { ...prev, status: newStatus } : null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-mono font-bold text-white tracking-tight">Logistics & Delivery</h2>
          <p className="text-gray-400">Fleet management, dispatching, and shipment tracking.</p>
        </div>
        <div className="flex gap-2">
            <button 
                onClick={() => setView('dashboard')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === 'dashboard' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-gray-400 hover:text-white bg-white/5'}`}
            >
                Overview
            </button>
            <button 
                onClick={() => setView('dispatch')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === 'dispatch' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-gray-400 hover:text-white bg-white/5'}`}
            >
                Dispatch Center
            </button>
            <button 
                onClick={() => setView('fleet')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === 'fleet' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-gray-400 hover:text-white bg-white/5'}`}
            >
                Fleet
            </button>
        </div>
      </div>

      {view === 'dashboard' && (
        <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <GlassCard neonColor="cyan">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-xs text-gray-400 uppercase">Active Fleet</p>
                            <h3 className="text-2xl font-mono font-bold text-white mt-1">{activeDeliveries} Units</h3>
                            <p className="text-xs text-cyan-400 mt-1 flex items-center gap-1"><Truck size={12}/> In Transit</p>
                        </div>
                        <div className="p-3 bg-cyan-500/20 rounded-lg text-cyan-400"><Navigation size={24}/></div>
                    </div>
                </GlassCard>
                <GlassCard neonColor="yellow">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-xs text-gray-400 uppercase">Pending Dispatch</p>
                            <h3 className="text-2xl font-mono font-bold text-white mt-1">{pendingDispatch} Orders</h3>
                            <p className="text-xs text-yellow-400 mt-1 flex items-center gap-1"><Clock size={12}/> Awaiting Courier</p>
                        </div>
                        <div className="p-3 bg-yellow-500/20 rounded-lg text-yellow-400"><Package size={24}/></div>
                    </div>
                </GlassCard>
                <GlassCard neonColor="green">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-xs text-gray-400 uppercase">Completed Today</p>
                            <h3 className="text-2xl font-mono font-bold text-white mt-1">{completedToday}</h3>
                             <p className="text-xs text-green-400 mt-1 flex items-center gap-1"><CheckCircle size={12}/> On Time</p>
                        </div>
                        <div className="p-3 bg-green-500/20 rounded-lg text-green-400"><CheckCircle size={24}/></div>
                    </div>
                </GlassCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Active Deliveries List */}
                <GlassCard className="lg:col-span-2 min-h-[500px]" title="Live Shipments">
                    <div className="space-y-3">
                         {deliveries.map(doItem => (
                             <div 
                                key={doItem.id} 
                                onClick={() => setSelectedDO(doItem)}
                                className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col md:flex-row justify-between items-start md:items-center gap-4 ${
                                    selectedDO?.id === doItem.id 
                                    ? 'bg-cyan-500/10 border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.2)]' 
                                    : 'bg-white/5 border-white/5 hover:bg-white/10'
                                }`}
                             >
                                 <div className="flex items-center gap-4">
                                     <div className={`p-3 rounded-full ${doItem.status === DeliveryStatus.IN_TRANSIT ? 'bg-cyan-500/20 text-cyan-400' : 'bg-gray-800 text-gray-400'}`}>
                                         <Truck size={20} />
                                     </div>
                                     <div>
                                         <h4 className="font-bold text-white text-sm">{doItem.id} <span className="text-gray-500 font-normal">via {doItem.courier}</span></h4>
                                         <p className="text-xs text-gray-400 flex items-center gap-1 mt-1"><MapPin size={10}/> {doItem.destination}</p>
                                     </div>
                                 </div>
                                 
                                 <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                                     <div className="text-right">
                                         <span className={`px-2 py-1 rounded text-[10px] font-bold border uppercase block w-fit ml-auto ${getStatusColor(doItem.status)}`}>
                                             {doItem.status.replace('_', ' ')}
                                         </span>
                                         <span className="text-[10px] text-gray-500 block mt-1">ETA: {doItem.estimatedArrival}</span>
                                     </div>
                                     <ArrowRight size={16} className="text-gray-600" />
                                 </div>
                             </div>
                         ))}
                    </div>
                </GlassCard>

                {/* Tracking Details Panel */}
                <GlassCard title="Tracking Details">
                     {selectedDO ? (
                         <div className="space-y-6 animate-fade-in">
                             <div>
                                 <div className="flex justify-between items-start mb-4">
                                     <h3 className="text-xl font-bold text-white">{selectedDO.id}</h3>
                                     <span className="text-xs font-mono text-cyan-400 bg-cyan-900/30 px-2 py-1 rounded">{selectedDO.trackingNumber || 'NO TRACKING'}</span>
                                 </div>
                                 
                                 {/* Driver Info */}
                                 <div className="bg-white/5 rounded-lg p-3 mb-6">
                                     <p className="text-xs text-gray-500 uppercase mb-2">Driver Information</p>
                                     <div className="flex items-center gap-3">
                                         <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
                                             <User size={16}/>
                                         </div>
                                         <div>
                                             <p className="text-sm text-white font-medium">{selectedDO.driverName || 'Unassigned'}</p>
                                             <p className="text-xs text-gray-400 flex items-center gap-1"><Phone size={10}/> {selectedDO.driverPhone || 'N/A'}</p>
                                         </div>
                                     </div>
                                 </div>

                                 {/* Timeline */}
                                 <div className="relative border-l border-white/10 ml-3 space-y-6 pb-2">
                                     {selectedDO.timeline.slice().reverse().map((event, idx) => (
                                         <div key={idx} className="relative pl-6">
                                             <div className={`absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full ${idx === 0 ? 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]' : 'bg-gray-600'}`} />
                                             <p className={`text-sm font-bold ${idx === 0 ? 'text-cyan-400' : 'text-gray-400'}`}>{event.status.replace('_', ' ')}</p>
                                             <p className="text-xs text-gray-500 font-mono mt-0.5">{event.timestamp}</p>
                                             {event.note && <p className="text-xs text-gray-400 mt-1 italic">"{event.note}"</p>}
                                         </div>
                                     ))}
                                 </div>
                             </div>
                             
                             {/* Actions */}
                             <div className="border-t border-white/10 pt-4 flex flex-col gap-2">
                                 {selectedDO.status !== DeliveryStatus.DELIVERED && (
                                     <>
                                         <button 
                                            onClick={() => updateStatus(selectedDO.id, DeliveryStatus.IN_TRANSIT)}
                                            className="w-full py-2 bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 border border-blue-500/30 rounded-lg text-sm transition-all"
                                         >
                                             Mark as In Transit
                                         </button>
                                         <button 
                                            onClick={() => updateStatus(selectedDO.id, DeliveryStatus.DELIVERED)}
                                            className="w-full py-2 bg-green-600/20 text-green-400 hover:bg-green-600/30 border border-green-500/30 rounded-lg text-sm transition-all"
                                         >
                                             Mark as Delivered
                                         </button>
                                     </>
                                 )}
                             </div>
                         </div>
                     ) : (
                         <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-2 opacity-50">
                             <Truck size={48} />
                             <p className="text-sm">Select a shipment to view details</p>
                         </div>
                     )}
                </GlassCard>
            </div>
        </div>
      )}

      {view === 'dispatch' && (
          <GlassCard title="Dispatch Management" className="min-h-[500px]">
              <div className="space-y-4">
                  <p className="text-sm text-gray-400">Approved Sales Orders waiting for logistics assignment.</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {MOCK_ORDERS.filter(o => o.status === 'APPROVED').map(order => (
                          <div key={order.id} className="bg-white/5 border border-white/10 p-4 rounded-xl hover:border-cyan-500/50 transition-all">
                              <div className="flex justify-between items-start mb-2">
                                  <h4 className="text-white font-bold">{order.id}</h4>
                                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded border border-green-500/30">APPROVED</span>
                              </div>
                              <p className="text-sm text-gray-300 mb-4">{order.customerName}</p>
                              
                              <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                                  <Package size={12} />
                                  <span>{Math.floor(order.total / 1000000) + 2} Items</span> {/* Mock Item Count */}
                              </div>

                              <button 
                                  onClick={() => handleCreateDispatch(order.id)}
                                  className="w-full py-2 bg-white/10 hover:bg-cyan-600 hover:text-white text-cyan-400 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                              >
                                  <Truck size={14} /> Create Dispatch
                              </button>
                          </div>
                      ))}
                      {MOCK_ORDERS.filter(o => o.status === 'APPROVED').length === 0 && (
                          <div className="col-span-3 text-center py-12 text-gray-500">
                              <CheckCircle size={48} className="mx-auto mb-2 opacity-20"/>
                              <p>All approved orders have been dispatched.</p>
                          </div>
                      )}
                  </div>
              </div>
          </GlassCard>
      )}

      {view === 'fleet' && (
          <div className="space-y-6">
              <GlassCard title="Fleet & Drivers">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {drivers.map(driver => (
                          <div key={driver.id} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/[0.08] transition-all group relative overflow-hidden">
                              <div className="absolute top-0 right-0 p-3">
                                  <div className={`px-2 py-1 rounded text-[10px] font-bold border uppercase ${
                                      driver.status === 'AVAILABLE' ? 'text-green-400 bg-green-500/10 border-green-500/20' : 
                                      driver.status === 'ON_ROUTE' ? 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20 animate-pulse' : 
                                      'text-gray-500 bg-gray-500/10 border-gray-500/20'
                                  }`}>
                                      {driver.status.replace('_', ' ')}
                                  </div>
                              </div>

                              <div className="flex items-center gap-4 mb-6">
                                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-xl font-bold text-gray-300 border border-white/10 shadow-lg">
                                      {driver.avatar || driver.name.substring(0,2)}
                                  </div>
                                  <div>
                                      <h4 className="text-white font-bold text-lg">{driver.name}</h4>
                                      <div className="flex items-center gap-1 text-yellow-400 text-sm">
                                          <Star size={12} fill="currentColor" />
                                          <span className="font-mono">{driver.rating.toFixed(1)}</span>
                                      </div>
                                  </div>
                              </div>

                              <div className="space-y-3 mb-6">
                                  <div className="flex items-center gap-3 text-sm text-gray-400">
                                      <Car size={16} className="text-gray-500"/>
                                      <span className="text-white">{driver.vehicleType}</span>
                                      <span className="text-xs bg-white/10 px-1.5 py-0.5 rounded font-mono text-gray-400">{driver.licensePlate}</span>
                                  </div>
                                   <div className="flex items-center gap-3 text-sm text-gray-400">
                                      <Activity size={16} className="text-gray-500"/>
                                      <span>{driver.totalTrips} Trips Completed</span>
                                  </div>
                                  <div className="flex items-center gap-3 text-sm text-gray-400">
                                      <MapPin size={16} className="text-gray-500"/>
                                      <span className="truncate">{driver.currentLocation || 'Unknown'}</span>
                                  </div>
                              </div>

                              <div className="flex gap-2">
                                  <button className="flex-1 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm text-gray-300 transition-colors flex items-center justify-center gap-2">
                                      <User size={14}/> Profile
                                  </button>
                                  <button className="flex-1 py-2 bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-400 border border-cyan-500/30 rounded-lg text-sm transition-colors flex items-center justify-center gap-2">
                                      <Phone size={14}/> Contact
                                  </button>
                              </div>
                          </div>
                      ))}
                      
                      {/* Add New Driver Button */}
                      <button className="bg-white/5 border border-white/10 border-dashed rounded-2xl p-6 hover:bg-white/[0.08] transition-all flex flex-col items-center justify-center text-gray-500 hover:text-cyan-400 group">
                          <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                              <Plus size={24} />
                          </div>
                          <span className="font-medium">Register New Driver</span>
                      </button>
                  </div>
              </GlassCard>
          </div>
      )}
    </div>
  );
};

// Helper for Plus icon in the add button
import { Plus } from 'lucide-react';

export default LogisticsModule;

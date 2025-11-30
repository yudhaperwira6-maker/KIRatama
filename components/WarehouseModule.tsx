
import React, { useState } from 'react';
import GlassCard from './GlassCard';
import { MOCK_WAREHOUSE_TASKS } from '../constants';
import { WarehouseTask, WarehouseTaskType } from '../types';
import { Activity, ArrowDown, ArrowUp, CheckSquare, Package, Clock, Search, Filter, AlertCircle, CheckCircle, ChevronRight, User } from 'lucide-react';

const WarehouseModule: React.FC = () => {
  const [view, setView] = useState<'dashboard' | 'inbound' | 'outbound' | 'qc'>('dashboard');
  const [tasks, setTasks] = useState<WarehouseTask[]>(MOCK_WAREHOUSE_TASKS);

  const pendingInbound = tasks.filter(t => t.type === WarehouseTaskType.INBOUND_RECEIVE && t.status !== 'COMPLETED').length;
  const pendingOutbound = tasks.filter(t => t.type === WarehouseTaskType.OUTBOUND_PICK && t.status !== 'COMPLETED').length;
  const qcBacklog = tasks.filter(t => t.type === WarehouseTaskType.QC_INSPECT && t.status !== 'COMPLETED').length;

  const handleTaskAction = (taskId: string) => {
    // Simulate task completion
    setTasks(prev => prev.map(t => 
      t.id === taskId 
        ? { ...t, status: t.status === 'PENDING' ? 'IN_PROGRESS' : 'COMPLETED' }
        : t
    ));
    alert(`Task ${taskId} updated!`);
  };

  const renderTaskList = (type: WarehouseTaskType) => {
    const filteredTasks = tasks.filter(t => t.type === type);
    
    return (
      <div className="space-y-4">
        {filteredTasks.length === 0 ? (
          <div className="p-8 text-center text-gray-500 bg-white/5 rounded-xl border border-white/5">
            <Package size={48} className="mx-auto mb-3 opacity-20" />
            <p>No active tasks found for this category.</p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <div key={task.id} className="bg-white/5 border border-white/10 rounded-xl p-4 hover:border-cyan-500/30 transition-all group">
               <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                  <div className="flex-1">
                     <div className="flex items-center gap-3 mb-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase ${
                          task.priority === 'HIGH' ? 'text-red-400 bg-red-500/10 border-red-500/20' : 
                          task.priority === 'MEDIUM' ? 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20' : 
                          'text-blue-400 bg-blue-500/10 border-blue-500/20'
                        }`}>
                          {task.priority} Priority
                        </span>
                        <span className="text-sm font-mono text-cyan-400">{task.id}</span>
                     </div>
                     <h4 className="text-white font-bold mb-1">{task.description}</h4>
                     <p className="text-xs text-gray-400 flex items-center gap-2">
                        <Clock size={12} /> {task.date}
                        <span className="w-1 h-1 rounded-full bg-gray-600" />
                        Ref: {task.referenceId}
                     </p>
                  </div>

                  <div className="flex items-center gap-6">
                      <div className="text-right hidden md:block">
                         <p className="text-xs text-gray-500 uppercase">Assignee</p>
                         <div className="flex items-center gap-2 justify-end mt-1">
                            <User size={12} className="text-gray-400"/>
                            <span className="text-sm text-gray-300">{task.assignee || 'Unassigned'}</span>
                         </div>
                      </div>

                      <div className="text-right min-w-[100px]">
                         <span className={`block text-xs font-bold uppercase mb-2 ${
                           task.status === 'COMPLETED' ? 'text-green-400' : 
                           task.status === 'IN_PROGRESS' ? 'text-blue-400 animate-pulse' : 'text-gray-500'
                         }`}>
                           {task.status.replace('_', ' ')}
                         </span>
                         {task.status !== 'COMPLETED' && (
                            <button 
                              onClick={() => handleTaskAction(task.id)}
                              className="px-4 py-2 bg-white/10 hover:bg-cyan-600 hover:text-white text-cyan-400 rounded-lg text-xs font-bold transition-all border border-white/10"
                            >
                               {task.status === 'PENDING' ? 'Start Task' : 'Complete'}
                            </button>
                         )}
                      </div>
                  </div>
               </div>

               {/* Task Items (Collapsible-ish view) */}
               {task.items && (
                  <div className="mt-4 pt-4 border-t border-white/5">
                     <p className="text-xs text-gray-500 uppercase mb-2">Items to Process</p>
                     <div className="bg-black/30 rounded-lg p-3 space-y-2">
                        {task.items.map((item, idx) => (
                           <div key={idx} className="flex justify-between text-sm text-gray-300">
                              <span>{item.productName} <span className="text-gray-600 text-xs ml-2">({item.sku})</span></span>
                              <span className="font-mono text-cyan-400">x{item.qty}</span>
                           </div>
                        ))}
                     </div>
                  </div>
               )}
            </div>
          ))
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-mono font-bold text-white tracking-tight">Warehouse Operations</h2>
          <p className="text-gray-400">Inbound receipt, outbound picking, and quality control.</p>
        </div>
        <div className="flex gap-2">
           <button 
             onClick={() => setView('dashboard')}
             className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === 'dashboard' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-gray-400 hover:text-white bg-white/5'}`}
           >
             Overview
           </button>
           <button 
             onClick={() => setView('inbound')}
             className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === 'inbound' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'text-gray-400 hover:text-white bg-white/5'}`}
           >
             Inbound
           </button>
           <button 
             onClick={() => setView('outbound')}
             className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === 'outbound' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'text-gray-400 hover:text-white bg-white/5'}`}
           >
             Outbound
           </button>
           <button 
             onClick={() => setView('qc')}
             className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === 'qc' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' : 'text-gray-400 hover:text-white bg-white/5'}`}
           >
             QC
           </button>
        </div>
      </div>

      {view === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassCard neonColor="green">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-gray-400 uppercase">Pending Inbound</p>
                  <h3 className="text-2xl font-mono font-bold text-white mt-1">{pendingInbound} Tasks</h3>
                  <p className="text-xs text-green-400 mt-1 flex items-center gap-1"><ArrowDown size={12}/> Receiving</p>
                </div>
                <div className="p-3 bg-green-500/20 rounded-lg text-green-400"><Package size={24}/></div>
              </div>
            </GlassCard>
            <GlassCard neonColor="blue">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-gray-400 uppercase">Pick Lists</p>
                  <h3 className="text-2xl font-mono font-bold text-white mt-1">{pendingOutbound} Active</h3>
                  <p className="text-xs text-blue-400 mt-1 flex items-center gap-1"><ArrowUp size={12}/> Outbound</p>
                </div>
                <div className="p-3 bg-blue-500/20 rounded-lg text-blue-400"><CheckCircle size={24}/></div>
              </div>
            </GlassCard>
            <GlassCard neonColor="yellow">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-gray-400 uppercase">QC Backlog</p>
                  <h3 className="text-2xl font-mono font-bold text-white mt-1">{qcBacklog} Items</h3>
                  <p className="text-xs text-yellow-400 mt-1 flex items-center gap-1"><AlertCircle size={12}/> Inspection</p>
                </div>
                <div className="p-3 bg-yellow-500/20 rounded-lg text-yellow-400"><CheckSquare size={24}/></div>
              </div>
            </GlassCard>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
             <GlassCard title="Recent Activity">
                <div className="space-y-4">
                   {[
                     { user: 'Rico Drill', action: 'Completed receipt for PO-101', time: '10 mins ago', type: 'inbound' },
                     { user: 'Warehouse Bot', action: 'Started picking for SO-004', time: '25 mins ago', type: 'outbound' },
                     { user: 'Sarah Connor', action: 'Failed QC for Neon Filament Batch #99', time: '1 hour ago', type: 'qc' },
                   ].map((act, i) => (
                     <div key={i} className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors border-b border-white/5">
                        <div className={`p-2 rounded-full ${
                          act.type === 'inbound' ? 'bg-green-500/20 text-green-400' :
                          act.type === 'outbound' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                           <Activity size={14} />
                        </div>
                        <div className="flex-1">
                           <p className="text-sm text-gray-300"><span className="text-white font-bold">{act.user}</span> {act.action}</p>
                           <p className="text-xs text-gray-500 font-mono mt-1">{act.time}</p>
                        </div>
                     </div>
                   ))}
                </div>
             </GlassCard>

             <GlassCard title="Warehouse Capacity">
                <div className="space-y-6">
                   <div>
                      <div className="flex justify-between text-xs mb-2">
                         <span className="text-gray-400">Zone A (Electronics)</span>
                         <span className="text-cyan-400 font-bold">85% Full</span>
                      </div>
                      <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                         <div className="h-full bg-cyan-500 w-[85%]" />
                      </div>
                   </div>
                   <div>
                      <div className="flex justify-between text-xs mb-2">
                         <span className="text-gray-400">Zone B (Raw Materials)</span>
                         <span className="text-green-400 font-bold">42% Full</span>
                      </div>
                      <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                         <div className="h-full bg-green-500 w-[42%]" />
                      </div>
                   </div>
                   <div>
                      <div className="flex justify-between text-xs mb-2">
                         <span className="text-gray-400">Zone C (Hazardous)</span>
                         <span className="text-pink-400 font-bold">12% Full</span>
                      </div>
                      <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                         <div className="h-full bg-pink-500 w-[12%]" />
                      </div>
                   </div>
                   
                   <div className="p-4 bg-white/5 rounded-xl border border-white/10 mt-4 flex items-center justify-between">
                      <div>
                         <p className="text-xs text-gray-500 uppercase">Total Utilization</p>
                         <h4 className="text-xl font-bold text-white">64.5%</h4>
                      </div>
                      <div className="text-right">
                         <p className="text-xs text-gray-500 uppercase">Available Slots</p>
                         <h4 className="text-xl font-bold text-white">1,240</h4>
                      </div>
                   </div>
                </div>
             </GlassCard>
          </div>
        </div>
      )}

      {view === 'inbound' && (
         <GlassCard title="Inbound Operations (Goods Receipt)" className="min-h-[500px]">
            {renderTaskList(WarehouseTaskType.INBOUND_RECEIVE)}
         </GlassCard>
      )}

      {view === 'outbound' && (
         <GlassCard title="Outbound Operations (Picking)" className="min-h-[500px]">
            {renderTaskList(WarehouseTaskType.OUTBOUND_PICK)}
         </GlassCard>
      )}

      {view === 'qc' && (
         <GlassCard title="Quality Control Inspection" className="min-h-[500px]">
            {renderTaskList(WarehouseTaskType.QC_INSPECT)}
         </GlassCard>
      )}
    </div>
  );
};

export default WarehouseModule;


import React, { useState } from 'react';
import { NAVIGATION_ITEMS, APP_NAME, APP_VERSION, MOCK_NOTIFICATIONS } from './constants';
import Dashboard from './components/Dashboard';
import SalesModule from './components/SalesModule';
import InventoryModule from './components/InventoryModule';
import PurchaseModule from './components/PurchaseModule';
import SupplierModule from './components/SupplierModule';
import FinanceModule from './components/FinanceModule';
import LogisticsModule from './components/LogisticsModule';
import SettingsModule from './components/SettingsModule';
import WarehouseModule from './components/WarehouseModule';
import { LogOut, Menu, X, Bell, Check, Info, AlertTriangle, AlertCircle, CheckCircle } from 'lucide-react';
import { NotificationItem } from './types';

// --- Custom Logo Component ---
const KiratamaLogo = ({ className = "w-10 h-10" }: { className?: string }) => (
  <svg 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={className}
  >
    <defs>
      <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2dd4bf" /> {/* Teal-400 */}
        <stop offset="100%" stopColor="#06b6d4" /> {/* Cyan-500 */}
      </linearGradient>
    </defs>
    
    {/* Top Left Arc */}
    <path 
      d="M15 40 A 25 25 0 0 1 65 40" 
      stroke="url(#logoGradient)" 
      strokeWidth="14" 
      strokeLinecap="round" 
    />
    
    {/* Middle to Top Right Curve */}
    <path 
      d="M20 55 H 50 Q 80 55 80 25" 
      stroke="url(#logoGradient)" 
      strokeWidth="14" 
      strokeLinecap="round" 
    />
    
    {/* Middle to Bottom Right Curve */}
    <path 
      d="M20 55 V 85" 
      stroke="url(#logoGradient)" 
      strokeWidth="14" 
      strokeLinecap="round" 
    />
     <path 
      d="M50 55 Q 80 55 80 85" 
      stroke="url(#logoGradient)" 
      strokeWidth="14" 
      strokeLinecap="round" 
    />
    
    {/* Bottom Left Stand Details */}
    <path 
      d="M15 85 H 25" 
      stroke="url(#logoGradient)" 
      strokeWidth="14" 
      strokeLinecap="round" 
    />
  </svg>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Notification State
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(MOCK_NOTIFICATIONS);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'sales': return <SalesModule />;
      case 'purchasing': return <PurchaseModule />;
      case 'suppliers': return <SupplierModule />;
      case 'inventory': return <InventoryModule />;
      case 'wms': return <WarehouseModule />;
      case 'finance': return <FinanceModule />;
      case 'logistics': return <LogisticsModule />;
      case 'settings': return <SettingsModule />;
      default: 
        return (
          <div className="flex items-center justify-center h-[50vh] flex-col text-gray-500">
            <div className="w-16 h-16 rounded-full border-2 border-gray-700 flex items-center justify-center mb-4 animate-pulse">
              <span className="text-2xl font-mono">🚧</span>
            </div>
            <h3 className="text-xl font-mono text-gray-300">Module Under Construction</h3>
            <p className="text-sm">The {activeTab} module is coming in version 2.1</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500 selection:text-black overflow-hidden relative">
      {/* Background Ambience */}
      <div className="fixed top-0 left-0 w-full h-full bg-cyber-grid opacity-80 -z-10 pointer-events-none" />
      <div className="fixed top-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[120px] -z-10" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-900/10 rounded-full blur-[100px] -z-10" />

      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between p-4 border-b border-white/10 bg-black/50 backdrop-blur-lg sticky top-0 z-50">
        <div className="flex items-center gap-3">
          {/* Mobile Logo */}
          <div className="w-10 h-10 flex items-center justify-center filter drop-shadow-[0_0_8px_rgba(45,212,191,0.5)]">
             <KiratamaLogo className="w-full h-full" />
          </div>
          <span className="font-mono font-bold text-lg tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-cyan-400">
            {APP_NAME}
          </span>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 text-gray-300">
          {sidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      <div className="flex h-screen pt-[72px] lg:pt-0">
        {/* Sidebar */}
        <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-72 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 bg-black/40 backdrop-blur-xl border-r border-white/5 flex flex-col`}>
          <div className="p-8 hidden lg:flex items-center gap-4">
             {/* Desktop Logo */}
            <div className="w-12 h-12 flex items-center justify-center filter drop-shadow-[0_0_10px_rgba(45,212,191,0.6)]">
               <KiratamaLogo className="w-full h-full" />
            </div>
            <div>
              <h1 className="font-mono font-bold text-xl tracking-wider text-white">{APP_NAME}</h1>
              <span className="text-xs text-teal-500/80 font-mono block mt-1">{APP_VERSION}</span>
            </div>
          </div>

          <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
            {NAVIGATION_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${
                    isActive 
                      ? 'bg-white/10 text-cyan-400 shadow-[0_0_20px_rgba(0,0,0,0.5)]' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />}
                  <Icon size={20} className={isActive ? 'animate-pulse' : ''} />
                  <span className="font-medium tracking-wide">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-white/10">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors">
              <LogOut size={20} />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto relative scroll-smooth">
          {/* Top Bar */}
          <header className="sticky top-0 z-30 px-8 py-6 flex justify-between items-center bg-black/0 backdrop-blur-sm pointer-events-none">
             <div className="pointer-events-auto">
                <p className="text-gray-400 text-sm font-mono">{new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <h2 className="text-white font-bold text-xl capitalize">{activeTab} Overview</h2>
             </div>
             <div className="pointer-events-auto flex items-center gap-4 relative">
                {/* Notifications Button */}
                <button 
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-gray-300"
                >
                   <Bell size={20} className={unreadCount > 0 ? 'animate-pulse text-white' : ''} />
                   {unreadCount > 0 && (
                     <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
                   )}
                </button>

                {/* Notifications Dropdown */}
                {showNotifications && (
                   <div className="absolute top-14 right-0 w-96 bg-[#0a0a0a]/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.5)] z-50 overflow-hidden animate-fade-in origin-top-right">
                      <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
                         <h3 className="font-bold text-white font-mono flex items-center gap-2">
                            Notifications 
                            {unreadCount > 0 && <span className="bg-cyan-500/20 text-cyan-400 text-[10px] px-2 py-0.5 rounded-full">{unreadCount} New</span>}
                         </h3>
                         <button onClick={handleMarkAllRead} className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors">Mark all read</button>
                      </div>
                      <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                         {notifications.length === 0 ? (
                           <div className="p-8 text-center text-gray-500">
                              <Bell size={32} className="mx-auto mb-2 opacity-20"/>
                              <p className="text-sm">No notifications</p>
                           </div>
                         ) : (
                           notifications.map((n) => (
                              <div 
                                 key={n.id} 
                                 onClick={() => handleMarkAsRead(n.id)}
                                 className={`p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group relative ${!n.read ? 'bg-white/[0.02]' : ''}`}
                              >
                                 <div className="flex gap-3">
                                    <div className={`mt-1 min-w-[8px] h-2 w-2 rounded-full ${!n.read ? 'bg-cyan-500 shadow-[0_0_5px_#22d3ee]' : 'bg-transparent'}`} />
                                    <div className="flex-1">
                                       <div className="flex justify-between items-start mb-1">
                                          <h4 className={`text-sm font-bold ${!n.read ? 'text-white' : 'text-gray-400'}`}>{n.title}</h4>
                                          <span className="text-[10px] text-gray-600 font-mono whitespace-nowrap ml-2">{n.timestamp}</span>
                                       </div>
                                       <p className="text-xs text-gray-400 leading-relaxed mb-2 group-hover:text-gray-300 transition-colors">{n.message}</p>
                                       <div className="flex items-center gap-2">
                                          {n.type === 'success' && <span className="text-[10px] flex items-center gap-1 text-green-400"><CheckCircle size={10}/> Success</span>}
                                          {n.type === 'warning' && <span className="text-[10px] flex items-center gap-1 text-yellow-400"><AlertTriangle size={10}/> Warning</span>}
                                          {n.type === 'error' && <span className="text-[10px] flex items-center gap-1 text-red-400"><AlertCircle size={10}/> Error</span>}
                                          {n.type === 'info' && <span className="text-[10px] flex items-center gap-1 text-blue-400"><Info size={10}/> Info</span>}
                                       </div>
                                    </div>
                                 </div>
                              </div>
                           ))
                         )}
                      </div>
                      <div className="p-3 bg-white/5 text-center border-t border-white/10">
                         <button className="text-xs text-gray-400 hover:text-white transition-colors">View All History</button>
                      </div>
                   </div>
                )}
                
                {/* User Profile */}
                <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                   <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-[1px]">
                     <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                       <span className="font-bold text-sm">AD</span>
                     </div>
                   </div>
                   <div className="hidden md:block">
                     <p className="text-sm font-bold text-white">Admin User</p>
                     <p className="text-xs text-gray-500">Super Admin</p>
                   </div>
                </div>
             </div>
          </header>

          <div className="px-8 pb-12">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;

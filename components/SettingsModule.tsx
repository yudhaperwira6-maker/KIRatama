
import React, { useState } from 'react';
import GlassCard from './GlassCard';
import { MOCK_USER_PROFILE, APP_VERSION, MOCK_USERS_LIST, MOCK_ROLES_DEF } from '../constants';
import { User, Bell, Lock, Shield, Globe, Palette, Save, Server, Smartphone, Mail, AlertTriangle, Users, Plus, CheckCircle, XCircle, MoreVertical, Edit, Trash2, Key } from 'lucide-react';
import { UserAccount } from '../types';

const SettingsModule: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'security' | 'roles' | 'system'>('profile');
  const [userProfile, setUserProfile] = useState(MOCK_USER_PROFILE);
  const [users, setUsers] = useState<UserAccount[]>(MOCK_USERS_LIST);
  const [isSaving, setIsSaving] = useState(false);
  const [isAddingUser, setIsAddingUser] = useState(false);
  
  // State for Action Dropdown
  const [actionMenuOpen, setActionMenuOpen] = useState<string | null>(null);

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      alert("Settings saved successfully!");
    }, 1000);
  };

  const handleTogglePreference = (key: keyof typeof userProfile.preferences.notifications) => {
    setUserProfile(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        notifications: {
          ...prev.preferences.notifications,
          [key]: !prev.preferences.notifications[key]
        }
      }
    }));
  };

  const handleToggleUserStatus = (userId: string) => {
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, status: u.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' } : u));
  };

  const handleDeleteUser = (userId: string) => {
    if(window.confirm('Are you sure you want to remove this user account? This action cannot be undone.')) {
        setUsers(prev => prev.filter(u => u.id !== userId));
        setActionMenuOpen(null);
    }
  };

  const handleEditUser = (user: UserAccount) => {
    alert(`Edit User Modal would open for: ${user.name}`);
    setActionMenuOpen(null);
  };

  const handleResetPassword = (email: string) => {
      alert(`Password reset link sent to ${email}`);
      setActionMenuOpen(null);
  };

  const tabs = [
    { id: 'profile', label: 'Profile Settings', icon: User },
    { id: 'roles', label: 'Team & Roles', icon: Users },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security & Auth', icon: Lock },
    { id: 'system', label: 'System Info', icon: Server },
  ];

  // Mock Add User Modal
  const AddUserModal = () => {
      if(!isAddingUser) return null;
      return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in">
              <GlassCard className="w-full max-w-md" title="Invite New Member">
                  <div className="space-y-4">
                      <div className="space-y-1">
                          <label className="text-xs uppercase text-gray-500 font-bold">Full Name</label>
                          <input type="text" className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" placeholder="e.g. John Doe"/>
                      </div>
                      <div className="space-y-1">
                          <label className="text-xs uppercase text-gray-500 font-bold">Email</label>
                          <input type="email" className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" placeholder="john@example.com"/>
                      </div>
                      <div className="space-y-1">
                          <label className="text-xs uppercase text-gray-500 font-bold">Role</label>
                          <select className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 outline-none">
                              {MOCK_ROLES_DEF.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                          </select>
                      </div>
                      <div className="flex gap-2 pt-4">
                          <button onClick={() => setIsAddingUser(false)} className="flex-1 py-2 border border-white/10 rounded-lg hover:bg-white/5 text-gray-300">Cancel</button>
                          <button onClick={() => { setIsAddingUser(false); alert("User invited!"); }} className="flex-1 py-2 bg-cyan-600 hover:bg-cyan-500 rounded-lg text-white font-bold">Send Invite</button>
                      </div>
                  </div>
              </GlassCard>
          </div>
      );
  };

  return (
    <div className="space-y-6 animate-fade-in relative">
      <AddUserModal />
      {/* Close dropdown when clicking outside (simplified overlay) */}
      {actionMenuOpen && <div className="fixed inset-0 z-10" onClick={() => setActionMenuOpen(null)}></div>}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-mono font-bold text-white tracking-tight">System Settings</h2>
          <p className="text-gray-400">Manage your profile, preferences, and system configuration.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Navigation */}
        <GlassCard className="lg:col-span-1 p-0 overflow-hidden h-fit">
          <div className="p-4 border-b border-white/10">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Configuration</h3>
          </div>
          <div className="p-2 space-y-1">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab.id 
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.15)]' 
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </GlassCard>

        {/* Content Area */}
        <div className="lg:col-span-3 space-y-6">
          {activeTab === 'profile' && (
            <GlassCard title="User Profile">
              <div className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-3xl font-bold text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] border-2 border-white/20">
                    {userProfile.avatar}
                  </div>
                  <div className="space-y-2">
                     <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm text-white font-medium border border-white/10 transition-colors">
                       Change Avatar
                     </button>
                     <p className="text-xs text-gray-500">Supported formats: JPG, PNG. Max 2MB.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Full Name</label>
                    <input 
                      type="text" 
                      value={userProfile.name}
                      onChange={e => setUserProfile({...userProfile, name: e.target.value})}
                      className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Email Address</label>
                    <input 
                      type="email" 
                      value={userProfile.email}
                      onChange={e => setUserProfile({...userProfile, email: e.target.value})}
                      className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Role</label>
                    <input 
                      type="text" 
                      value={userProfile.role}
                      readOnly
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-gray-400 cursor-not-allowed"
                    />
                  </div>
                   <div className="space-y-2">
                    <label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Department</label>
                    <input 
                      type="text" 
                      value={userProfile.department}
                      readOnly
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-gray-400 cursor-not-allowed"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Bio</label>
                    <textarea 
                      value={userProfile.bio}
                      onChange={e => setUserProfile({...userProfile, bio: e.target.value})}
                      className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 outline-none h-24 transition-all"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-white/10">
                  <button 
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg font-bold text-white shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] disabled:opacity-50 transition-all"
                  >
                    {isSaving ? 'Saving...' : <><Save size={18} /> Save Changes</>}
                  </button>
                </div>
              </div>
            </GlassCard>
          )}

          {activeTab === 'roles' && (
              <div className="space-y-6">
                  {/* Users Management */}
                  <GlassCard>
                      <div className="flex justify-between items-center mb-6">
                          <div>
                              <h3 className="text-lg font-bold text-white">Account Management</h3>
                              <p className="text-sm text-gray-400">Manage user access and assign roles.</p>
                          </div>
                          <button 
                             onClick={() => setIsAddingUser(true)}
                             className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg font-semibold transition-all text-sm"
                          >
                              <Plus size={16} /> Invite User
                          </button>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-white/5 text-gray-400 text-xs uppercase font-mono">
                                <tr>
                                    <th className="p-3">User</th>
                                    <th className="p-3">Role</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Last Login</th>
                                    <th className="p-3 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 text-sm">
                                {users.map(user => (
                                    <tr key={user.id} className="hover:bg-white/5 transition-colors">
                                        <td className="p-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold text-white">{user.avatar}</div>
                                                <div>
                                                    <p className="font-medium text-white">{user.name}</p>
                                                    <p className="text-xs text-gray-500">{user.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-3">
                                            <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-xs">{user.roleName}</span>
                                        </td>
                                        <td className="p-3">
                                            <button 
                                                onClick={() => handleToggleUserStatus(user.id)}
                                                className={`flex items-center gap-1.5 px-2 py-1 rounded text-[10px] font-bold border transition-all ${
                                                    user.status === 'ACTIVE' 
                                                    ? 'text-green-400 bg-green-500/10 border-green-500/20 hover:bg-green-500/20' 
                                                    : 'text-gray-400 bg-gray-500/10 border-gray-500/20 hover:bg-gray-500/20'
                                                }`}
                                            >
                                                {user.status === 'ACTIVE' ? <CheckCircle size={10}/> : <XCircle size={10}/>}
                                                {user.status}
                                            </button>
                                        </td>
                                        <td className="p-3 text-gray-400 text-xs font-mono">{user.lastLogin}</td>
                                        <td className="p-3 text-right relative">
                                            <button 
                                              onClick={(e) => {
                                                  e.stopPropagation();
                                                  setActionMenuOpen(actionMenuOpen === user.id ? null : user.id);
                                              }}
                                              className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white"
                                            >
                                                <MoreVertical size={16}/>
                                            </button>
                                            
                                            {/* Action Dropdown */}
                                            {actionMenuOpen === user.id && (
                                                <div className="absolute right-0 top-10 w-48 bg-[#0a0a0a] border border-white/10 rounded-xl shadow-2xl z-20 overflow-hidden animate-fade-in origin-top-right">
                                                    <button 
                                                        onClick={() => handleEditUser(user)}
                                                        className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:bg-white/5 hover:text-white flex items-center gap-2"
                                                    >
                                                        <Edit size={14} /> Edit Details
                                                    </button>
                                                     <button 
                                                        onClick={() => handleResetPassword(user.email)}
                                                        className="w-full text-left px-4 py-3 text-sm text-gray-300 hover:bg-white/5 hover:text-white flex items-center gap-2"
                                                    >
                                                        <Key size={14} /> Reset Password
                                                    </button>
                                                    <div className="border-t border-white/10 my-1"></div>
                                                    <button 
                                                        onClick={() => handleDeleteUser(user.id)}
                                                        className="w-full text-left px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 flex items-center gap-2"
                                                    >
                                                        <Trash2 size={14} /> Remove User
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                      </div>
                  </GlassCard>
                  
                  {/* Role Definitions */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      {MOCK_ROLES_DEF.map(role => (
                          <GlassCard key={role.id} neonColor={role.color} className="relative">
                              <div className="flex justify-between items-start mb-3">
                                  <h4 className="font-bold text-white">{role.name}</h4>
                                  <Shield size={18} className={`text-${role.color}-400`} />
                              </div>
                              <div className="space-y-2">
                                  <p className="text-xs text-gray-500 uppercase font-bold">Permissions</p>
                                  <div className="flex flex-wrap gap-1">
                                      {role.permissions.map((perm, i) => (
                                          <span key={i} className="text-[10px] px-2 py-1 rounded bg-white/5 border border-white/10 text-gray-300">
                                              {perm.replace(/_/g, ' ')}
                                          </span>
                                      ))}
                                  </div>
                              </div>
                          </GlassCard>
                      ))}
                  </div>
              </div>
          )}

          {activeTab === 'notifications' && (
             <GlassCard title="Notification Preferences">
                <div className="space-y-6">
                   <p className="text-sm text-gray-400">Choose how you want to be notified about important system updates and workflow approvals.</p>
                   
                   <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                         <div className="flex items-center gap-4">
                            <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400"><Mail size={20} /></div>
                            <div>
                               <h4 className="text-white font-bold">Email Notifications</h4>
                               <p className="text-xs text-gray-500">Receive daily digests and approval requests via email.</p>
                            </div>
                         </div>
                         <button 
                           onClick={() => handleTogglePreference('email')}
                           className={`w-12 h-6 rounded-full p-1 transition-colors ${userProfile.preferences.notifications.email ? 'bg-cyan-600' : 'bg-gray-700'}`}
                         >
                            <div className={`w-4 h-4 bg-white rounded-full transition-transform ${userProfile.preferences.notifications.email ? 'translate-x-6' : 'translate-x-0'}`} />
                         </button>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5">
                         <div className="flex items-center gap-4">
                            <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400"><Smartphone size={20} /></div>
                            <div>
                               <h4 className="text-white font-bold">Push Notifications</h4>
                               <p className="text-xs text-gray-500">Real-time alerts on your mobile device for critical events.</p>
                            </div>
                         </div>
                         <button 
                           onClick={() => handleTogglePreference('push')}
                           className={`w-12 h-6 rounded-full p-1 transition-colors ${userProfile.preferences.notifications.push ? 'bg-cyan-600' : 'bg-gray-700'}`}
                         >
                            <div className={`w-4 h-4 bg-white rounded-full transition-transform ${userProfile.preferences.notifications.push ? 'translate-x-6' : 'translate-x-0'}`} />
                         </button>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 opacity-50 cursor-not-allowed">
                         <div className="flex items-center gap-4">
                            <div className="p-2 bg-pink-500/20 rounded-lg text-pink-400"><AlertTriangle size={20} /></div>
                            <div>
                               <h4 className="text-white font-bold">Slack Integration</h4>
                               <p className="text-xs text-gray-500">Connect to your workspace (Enterprise Plan only).</p>
                            </div>
                         </div>
                         <button 
                           disabled
                           className="w-12 h-6 rounded-full p-1 bg-gray-700"
                         >
                            <div className="w-4 h-4 bg-white rounded-full translate-x-0" />
                         </button>
                      </div>
                   </div>
                </div>
             </GlassCard>
          )}

          {activeTab === 'security' && (
             <GlassCard title="Security Settings">
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                           <label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Current Password</label>
                           <input type="password" placeholder="••••••••" className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" />
                        </div>
                         <div className="space-y-2">
                           <label className="text-xs uppercase text-gray-500 font-bold tracking-wider">New Password</label>
                           <input type="password" placeholder="••••••••" className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" />
                        </div>
                    </div>

                    <div className="border-t border-white/10 pt-6">
                        <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                           <Shield className="text-green-400" size={20} /> Two-Factor Authentication
                        </h4>
                        <div className="flex items-center justify-between p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                           <p className="text-sm text-green-300">2FA is currently <span className="font-bold">ENABLED</span> via Google Authenticator.</p>
                           <button className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-lg text-sm transition-colors">
                              Disable 2FA
                           </button>
                        </div>
                    </div>

                    <div className="border-t border-white/10 pt-6">
                       <h4 className="text-lg font-bold text-white mb-4">Active Sessions</h4>
                       <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                             <div className="flex items-center gap-3">
                                <Globe size={18} className="text-gray-500" />
                                <div>
                                   <p className="text-sm text-white">Chrome on Windows</p>
                                   <p className="text-xs text-green-400">Current Session • 192.168.1.1</p>
                                </div>
                             </div>
                             <span className="text-xs text-gray-500">Jakarta, ID</span>
                          </div>
                           <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                             <div className="flex items-center gap-3">
                                <Smartphone size={18} className="text-gray-500" />
                                <div>
                                   <p className="text-sm text-white">Safari on iPhone 13</p>
                                   <p className="text-xs text-gray-500">Last active: 2 hours ago • 172.16.0.5</p>
                                </div>
                             </div>
                             <button className="text-xs text-red-400 hover:text-red-300">Revoke</button>
                          </div>
                       </div>
                    </div>
                </div>
             </GlassCard>
          )}

          {activeTab === 'system' && (
             <GlassCard title="System Information">
                <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                            <p className="text-xs text-gray-500 uppercase">App Version</p>
                            <p className="text-xl font-mono text-cyan-400 mt-1">{APP_VERSION}</p>
                        </div>
                        <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                            <p className="text-xs text-gray-500 uppercase">Backend Status</p>
                            <div className="flex items-center gap-2 mt-1">
                               <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]" />
                               <p className="text-xl font-mono text-white">Online</p>
                            </div>
                        </div>
                         <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                            <p className="text-xs text-gray-500 uppercase">Database Region</p>
                            <p className="text-lg font-mono text-white mt-1">Google Cloud (Asia-SE2)</p>
                        </div>
                         <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                            <p className="text-xs text-gray-500 uppercase">Last Sync</p>
                            <p className="text-lg font-mono text-white mt-1">Just now</p>
                        </div>
                    </div>
                    
                    <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                       <h4 className="text-sm font-bold text-white mb-2">Legal & Privacy</h4>
                       <div className="flex gap-4 text-xs text-cyan-400">
                          <button className="hover:underline">Terms of Service</button>
                          <button className="hover:underline">Privacy Policy</button>
                          <button className="hover:underline">Third-Party Licenses</button>
                       </div>
                    </div>
                    
                    <div className="text-center">
                       <button className="px-6 py-2 bg-red-900/20 hover:bg-red-900/30 text-red-500 border border-red-500/30 rounded-lg text-sm transition-all">
                          Clear Local Cache & Reload
                       </button>
                       <p className="text-[10px] text-gray-600 mt-2">Use this if you encounter sync issues.</p>
                    </div>
                </div>
             </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsModule;

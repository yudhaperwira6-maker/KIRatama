
import React, { useState } from 'react';
import GlassCard from './GlassCard';
import { MOCK_SUPPLIERS } from '../constants';
import { Supplier } from '../types';
import { Plus, Search, Filter, Edit2, Phone, Mail, MapPin, CheckCircle, XCircle, Save, X, User as UserIcon, Loader2 } from 'lucide-react';

const SupplierModule: React.FC = () => {
  const [view, setView] = useState<'list' | 'form'>('list');
  const [suppliers, setSuppliers] = useState<Supplier[]>(MOCK_SUPPLIERS);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Form State
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState<Supplier>({
    id: '',
    name: '',
    email: '',
    contactPerson: '',
    phone: '',
    address: '',
    status: 'ACTIVE'
  });

  const handleEdit = (supplier: Supplier) => {
    setFormData(supplier);
    setIsEditing(true);
    setView('form');
  };

  const handleCreate = () => {
    setFormData({
      id: '',
      name: '',
      email: '',
      contactPerson: '',
      phone: '',
      address: '',
      status: 'ACTIVE'
    });
    setIsEditing(false);
    setView('form');
  };

  const handleSave = async () => {
    // Validation
    if (!formData.name || !formData.email) {
      alert("Validation Error: Company Name and Email are required fields.");
      return;
    }

    setIsSaving(true);

    // Simulate Backend API Call delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (isEditing) {
      setSuppliers(prev => prev.map(s => s.id === formData.id ? formData : s));
      // In a real app, this would be: await google.script.run.withSuccessHandler().updateSupplier(formData);
    } else {
      const newSupplier = { ...formData, id: `S${Date.now()}` }; // Generate ID
      setSuppliers(prev => [...prev, newSupplier]);
      // In a real app, this would be: await google.script.run.withSuccessHandler().createSupplier(formData);
    }
    
    setIsSaving(false);
    alert(`Supplier "${formData.name}" has been ${isEditing ? 'updated' : 'created'} successfully.`);
    setView('list');
  };

  const filteredSuppliers = suppliers.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.contactPerson.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (view === 'form') {
    return (
      <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-mono font-bold text-white">
            {isEditing ? 'Edit Supplier' : 'Add New Supplier'}
          </h2>
          <button 
            onClick={() => setView('list')}
            disabled={isSaving}
            className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors disabled:opacity-50"
          >
            <X size={24} />
          </button>
        </div>

        <GlassCard>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Company Name <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 focus:outline-none transition-colors"
                placeholder="e.g. Cyberdyne Systems"
                disabled={isSaving}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Contact Person</label>
              <input 
                type="text" 
                value={formData.contactPerson}
                onChange={e => setFormData({...formData, contactPerson: e.target.value})}
                className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 focus:outline-none transition-colors"
                placeholder="e.g. John Connor"
                disabled={isSaving}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Email Address <span className="text-red-500">*</span></label>
              <input 
                type="email" 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 focus:outline-none transition-colors"
                placeholder="contact@example.com"
                disabled={isSaving}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Phone Number</label>
              <input 
                type="text" 
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
                className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 focus:outline-none transition-colors"
                placeholder="+1 234 567 890"
                disabled={isSaving}
              />
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Address</label>
              <textarea 
                value={formData.address}
                onChange={e => setFormData({...formData, address: e.target.value})}
                className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 focus:outline-none h-24 transition-colors"
                placeholder="Physical address..."
                disabled={isSaving}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase text-gray-500 font-bold tracking-wider">Status</label>
              <div className="flex gap-4">
                <button 
                  onClick={() => setFormData({...formData, status: 'ACTIVE'})}
                  disabled={isSaving}
                  className={`flex-1 py-3 rounded-lg border flex items-center justify-center gap-2 transition-all ${
                    formData.status === 'ACTIVE' 
                    ? 'bg-green-500/20 border-green-500 text-green-400' 
                    : 'border-white/10 text-gray-500 hover:bg-white/5'
                  }`}
                >
                  <CheckCircle size={18} /> Active
                </button>
                <button 
                   onClick={() => setFormData({...formData, status: 'INACTIVE'})}
                   disabled={isSaving}
                   className={`flex-1 py-3 rounded-lg border flex items-center justify-center gap-2 transition-all ${
                    formData.status === 'INACTIVE' 
                    ? 'bg-red-500/20 border-red-500 text-red-400' 
                    : 'border-white/10 text-gray-500 hover:bg-white/5'
                  }`}
                >
                  <XCircle size={18} /> Inactive
                </button>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex justify-end gap-4">
            <button 
              onClick={() => setView('list')}
              disabled={isSaving}
              className="px-6 py-2 rounded-lg border border-white/10 hover:bg-white/5 text-gray-300 transition-colors disabled:opacity-50"
            >
              Cancel
            </button>
            <button 
              onClick={handleSave}
              disabled={isSaving}
              className={`px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg font-bold text-white shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] flex items-center gap-2 transition-all disabled:opacity-70 disabled:cursor-not-allowed`}
            >
              {isSaving ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Saving...
                </>
              ) : (
                <>
                  <Save size={18} /> {isEditing ? 'Update Supplier' : 'Save Supplier'}
                </>
              )}
            </button>
          </div>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-mono font-bold text-white tracking-tight">Supplier Management</h2>
          <p className="text-gray-400">Manage vendor relationships and contact details.</p>
        </div>
        <button 
          onClick={handleCreate}
          className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl font-semibold backdrop-blur-md transition-all group"
        >
          <Plus size={18} className="text-cyan-400 group-hover:rotate-90 transition-transform" />
          <span>Add Supplier</span>
        </button>
      </div>

      <GlassCard className="p-0 overflow-hidden" neonColor="none">
        {/* Toolbar */}
        <div className="p-4 border-b border-white/10 flex gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-3 text-gray-500" size={18} />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search Supplier Name, Contact..." 
              className="w-full bg-black/30 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white focus:border-cyan-500 focus:outline-none"
            />
          </div>
          <button className="p-2 border border-white/10 rounded-lg hover:bg-white/5 text-gray-400">
            <Filter size={20} />
          </button>
        </div>

        {/* Grid View */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          {filteredSuppliers.map((supplier) => (
             <div key={supplier.id} className="relative group p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/[0.08] hover:border-cyan-500/30 transition-all duration-300">
                <div className="flex justify-between items-start mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold font-mono ${
                      supplier.status === 'ACTIVE' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-red-500/10 text-red-500'
                  }`}>
                    {supplier.name.substring(0,2).toUpperCase()}
                  </div>
                  <div className={`px-2 py-1 rounded text-[10px] font-bold border uppercase ${
                      supplier.status === 'ACTIVE' 
                      ? 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20' 
                      : 'text-red-500 bg-red-500/10 border-red-500/20'
                  }`}>
                      {supplier.status}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">{supplier.name}</h3>
                <div className="space-y-2 mt-4">
                    <div className="flex items-center gap-3 text-sm text-gray-400">
                        <UserIcon size={14} className="text-gray-500" />
                        <span>{supplier.contactPerson}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-400">
                        <Mail size={14} className="text-gray-500" />
                        <span className="truncate">{supplier.email}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-400">
                        <Phone size={14} className="text-gray-500" />
                        <span>{supplier.phone || 'N/A'}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-400">
                        <MapPin size={14} className="text-gray-500" />
                        <span className="truncate">{supplier.address || 'N/A'}</span>
                    </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex justify-end">
                    <button 
                        onClick={() => handleEdit(supplier)}
                        className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors px-3 py-1.5 rounded-lg hover:bg-white/10"
                    >
                        <Edit2 size={14} /> Edit
                    </button>
                </div>
             </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default SupplierModule;

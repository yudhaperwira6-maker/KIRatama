
import React, { useState } from 'react';
import GlassCard from './GlassCard';
import { MOCK_ACCOUNTS, MOCK_GL_ENTRIES } from '../constants';
import { GLEntry, GLAccount } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { DollarSign, TrendingUp, TrendingDown, FileText, Plus, Search, Filter, Save, Trash2 } from 'lucide-react';

const FinanceModule: React.FC = () => {
  const [view, setView] = useState<'dashboard' | 'ledger' | 'journal'>('dashboard');
  const [entries, setEntries] = useState<GLEntry[]>(MOCK_GL_ENTRIES);
  const [searchTerm, setSearchTerm] = useState('');

  // --- KPI CALCULATIONS (MOCK) ---
  const totalRevenue = entries
    .filter(e => e.accountCode.startsWith('4'))
    .reduce((acc, curr) => acc + curr.credit, 0);
  
  const totalExpenses = entries
    .filter(e => e.accountCode.startsWith('5'))
    .reduce((acc, curr) => acc + curr.debit, 0);

  const netProfit = totalRevenue - totalExpenses;

  // --- CHART DATA ---
  const revenueData = [
    { name: 'Jan', value: 12000000 },
    { name: 'Feb', value: 19000000 },
    { name: 'Mar', value: 15000000 },
    { name: 'Apr', value: 22000000 },
    { name: 'May', value: totalRevenue }, // Use current calculated
  ];

  // --- JOURNAL ENTRY FORM STATE ---
  const [journalRows, setJournalRows] = useState<{ accountCode: string; debit: number; credit: number; description: string }[]>([
    { accountCode: '', debit: 0, credit: 0, description: '' },
    { accountCode: '', debit: 0, credit: 0, description: '' }
  ]);
  const [journalDate, setJournalDate] = useState(new Date().toISOString().split('T')[0]);

  const addJournalRow = () => {
    setJournalRows([...journalRows, { accountCode: '', debit: 0, credit: 0, description: '' }]);
  };

  const removeJournalRow = (index: number) => {
    if (journalRows.length > 2) {
      const newRows = [...journalRows];
      newRows.splice(index, 1);
      setJournalRows(newRows);
    }
  };

  const updateJournalRow = (index: number, field: string, value: any) => {
    const newRows = [...journalRows];
    newRows[index] = { ...newRows[index], [field]: value };
    // Auto-clear opposite field
    if (field === 'debit' && value > 0) newRows[index].credit = 0;
    if (field === 'credit' && value > 0) newRows[index].debit = 0;
    setJournalRows(newRows);
  };

  const handlePostJournal = () => {
    const totalDebit = journalRows.reduce((acc, row) => acc + (Number(row.debit) || 0), 0);
    const totalCredit = journalRows.reduce((acc, row) => acc + (Number(row.credit) || 0), 0);

    if (totalDebit !== totalCredit) {
      alert(`Entries must balance! Debit: ${totalDebit}, Credit: ${totalCredit}`);
      return;
    }

    if (totalDebit === 0) {
      alert("Amount cannot be zero");
      return;
    }

    // Create Entry Objects
    const transId = `TR-${Date.now()}`;
    const newEntries: GLEntry[] = journalRows.map((row, idx) => ({
      id: `GL-${Date.now()}-${idx}`,
      transId,
      date: journalDate,
      accountCode: row.accountCode,
      debit: Number(row.debit) || 0,
      credit: Number(row.credit) || 0,
      description: row.description
    }));

    setEntries([...entries, ...newEntries]); // Optimistic update
    alert("Journal Posted Successfully");
    setView('ledger');
    // Reset form
    setJournalRows([
      { accountCode: '', debit: 0, credit: 0, description: '' },
      { accountCode: '', debit: 0, credit: 0, description: '' }
    ]);
  };

  const getAccountName = (code: string) => {
    const account = MOCK_ACCOUNTS.find(a => a.code === code);
    return account ? account.name : code;
  };

  // --- RENDER CONTENT ---
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-mono font-bold text-white tracking-tight">Finance & Accounting</h2>
          <p className="text-gray-400">General Ledger, Profit & Loss, and Financial Reports.</p>
        </div>
        <div className="flex gap-2 bg-white/5 p-1 rounded-xl">
           <button 
             onClick={() => setView('dashboard')}
             className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === 'dashboard' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-gray-400 hover:text-white'}`}
           >
             Dashboard
           </button>
           <button 
             onClick={() => setView('ledger')}
             className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === 'ledger' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-gray-400 hover:text-white'}`}
           >
             General Ledger
           </button>
           <button 
             onClick={() => setView('journal')}
             className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === 'journal' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-gray-400 hover:text-white'}`}
           >
             Journal Entry
           </button>
        </div>
      </div>

      {view === 'dashboard' && (
        <div className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <GlassCard neonColor="green">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-gray-400 uppercase">Total Revenue (YTD)</p>
                  <h3 className="text-2xl font-mono font-bold text-white mt-1">IDR {totalRevenue.toLocaleString()}</h3>
                </div>
                <div className="p-2 bg-green-500/20 rounded-lg text-green-400"><TrendingUp /></div>
              </div>
            </GlassCard>
            <GlassCard neonColor="pink">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-gray-400 uppercase">Total Expenses (YTD)</p>
                  <h3 className="text-2xl font-mono font-bold text-white mt-1">IDR {totalExpenses.toLocaleString()}</h3>
                </div>
                <div className="p-2 bg-pink-500/20 rounded-lg text-pink-400"><TrendingDown /></div>
              </div>
            </GlassCard>
            <GlassCard neonColor="cyan">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-gray-400 uppercase">Net Profit</p>
                  <h3 className={`text-2xl font-mono font-bold mt-1 ${netProfit >= 0 ? 'text-cyan-400' : 'text-red-400'}`}>
                    IDR {netProfit.toLocaleString()}
                  </h3>
                </div>
                <div className="p-2 bg-cyan-500/20 rounded-lg text-cyan-400"><DollarSign /></div>
              </div>
            </GlassCard>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
             <GlassCard title="Revenue Growth" className="min-h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="name" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.8)', borderColor: '#334155' }} />
                    <Area type="monotone" dataKey="value" stroke="#10b981" fillOpacity={1} fill="url(#colorRev)" />
                  </AreaChart>
                </ResponsiveContainer>
             </GlassCard>

             <GlassCard title="Income vs Expense" className="min-h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={[
                    { name: 'YTD', income: totalRevenue, expense: totalExpenses }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="name" stroke="#64748b" />
                    <YAxis stroke="#64748b" />
                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.8)', borderColor: '#334155' }} />
                    <Bar dataKey="income" fill="#10b981" name="Income" />
                    <Bar dataKey="expense" fill="#ec4899" name="Expense" />
                  </BarChart>
                </ResponsiveContainer>
             </GlassCard>
          </div>
        </div>
      )}

      {view === 'ledger' && (
        <GlassCard className="p-0 overflow-hidden">
           <div className="p-4 border-b border-white/10 flex gap-4">
             <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-3 text-gray-500" size={18} />
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search Transaction ID, Account..." 
                  className="w-full bg-black/30 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-white focus:border-cyan-500 focus:outline-none"
                />
             </div>
             <button className="p-2 border border-white/10 rounded-lg hover:bg-white/5 text-gray-400"><Filter size={20} /></button>
           </div>
           
           <div className="overflow-x-auto">
             <table className="w-full text-left">
               <thead className="bg-white/5 text-gray-400 text-xs uppercase font-mono tracking-wider">
                 <tr>
                   <th className="p-4">Date</th>
                   <th className="p-4">Trans ID</th>
                   <th className="p-4">Account</th>
                   <th className="p-4">Description</th>
                   <th className="p-4 text-right">Debit</th>
                   <th className="p-4 text-right">Credit</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-white/5 text-sm">
                 {entries.filter(e => 
                    e.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                    e.transId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    getAccountName(e.accountCode).toLowerCase().includes(searchTerm.toLowerCase())
                 ).map((entry, idx) => (
                   <tr key={entry.id} className="hover:bg-white/5 transition-colors">
                     <td className="p-4 text-gray-400">{entry.date}</td>
                     <td className="p-4 font-mono text-cyan-400">{entry.transId}</td>
                     <td className="p-4">
                       <span className="block text-white font-medium">{getAccountName(entry.accountCode)}</span>
                       <span className="text-xs text-gray-500 font-mono">{entry.accountCode}</span>
                     </td>
                     <td className="p-4 text-gray-300">{entry.description}</td>
                     <td className="p-4 text-right font-mono text-gray-300">{entry.debit > 0 ? entry.debit.toLocaleString() : '-'}</td>
                     <td className="p-4 text-right font-mono text-gray-300">{entry.credit > 0 ? entry.credit.toLocaleString() : '-'}</td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        </GlassCard>
      )}

      {view === 'journal' && (
        <GlassCard title="Create Journal Entry" className="max-w-4xl mx-auto">
           <div className="space-y-6">
             <div className="flex gap-4">
               <div className="w-1/3">
                 <label className="text-xs uppercase text-gray-500 font-bold block mb-2">Date</label>
                 <input 
                   type="date" 
                   value={journalDate}
                   onChange={e => setJournalDate(e.target.value)}
                   className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" 
                 />
               </div>
               <div className="w-2/3">
                  <label className="text-xs uppercase text-gray-500 font-bold block mb-2">Reference / Note</label>
                  <input type="text" placeholder="e.g. Monthly Rent Allocation" className="w-full bg-black/50 border border-white/20 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" />
               </div>
             </div>

             <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                <div className="grid grid-cols-12 gap-4 mb-2 text-xs uppercase text-gray-500 font-bold">
                   <div className="col-span-4">Account</div>
                   <div className="col-span-4">Description</div>
                   <div className="col-span-2 text-right">Debit</div>
                   <div className="col-span-2 text-right">Credit</div>
                </div>
                
                <div className="space-y-3">
                  {journalRows.map((row, idx) => (
                    <div key={idx} className="grid grid-cols-12 gap-4 items-center group">
                       <div className="col-span-4">
                         <select 
                           value={row.accountCode}
                           onChange={e => updateJournalRow(idx, 'accountCode', e.target.value)}
                           className="w-full bg-black border border-white/10 rounded p-2 text-sm text-white focus:border-cyan-500 outline-none"
                         >
                           <option value="">Select Account</option>
                           {MOCK_ACCOUNTS.map(acc => (
                             <option key={acc.code} value={acc.code}>{acc.code} - {acc.name}</option>
                           ))}
                         </select>
                       </div>
                       <div className="col-span-4">
                          <input 
                            type="text" 
                            value={row.description}
                            onChange={e => updateJournalRow(idx, 'description', e.target.value)}
                            className="w-full bg-black border border-white/10 rounded p-2 text-sm text-white focus:border-cyan-500 outline-none" 
                            placeholder="Line description"
                          />
                       </div>
                       <div className="col-span-2">
                          <input 
                            type="number" 
                            value={row.debit}
                            onChange={e => updateJournalRow(idx, 'debit', e.target.value)}
                            className="w-full bg-black border border-white/10 rounded p-2 text-sm text-white text-right focus:border-cyan-500 outline-none" 
                          />
                       </div>
                       <div className="col-span-2 relative">
                          <input 
                            type="number" 
                            value={row.credit}
                            onChange={e => updateJournalRow(idx, 'credit', e.target.value)}
                            className="w-full bg-black border border-white/10 rounded p-2 text-sm text-white text-right focus:border-cyan-500 outline-none" 
                          />
                          {journalRows.length > 2 && (
                             <button 
                               onClick={() => removeJournalRow(idx)}
                               className="absolute -right-8 top-2 text-gray-600 hover:text-red-500 transition-colors"
                             >
                               <Trash2 size={16} />
                             </button>
                          )}
                       </div>
                    </div>
                  ))}
                </div>

                <button onClick={addJournalRow} className="mt-4 flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 font-medium">
                  <Plus size={16} /> Add Line
                </button>
             </div>

             <div className="flex justify-between items-center pt-4 border-t border-white/10">
               <div className="text-right flex gap-8 ml-auto">
                  <div>
                    <span className="text-gray-500 text-xs uppercase block">Total Debit</span>
                    <span className="font-mono text-lg text-white">
                      {journalRows.reduce((acc, r) => acc + (Number(r.debit)||0), 0).toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500 text-xs uppercase block">Total Credit</span>
                    <span className="font-mono text-lg text-white">
                      {journalRows.reduce((acc, r) => acc + (Number(r.credit)||0), 0).toLocaleString()}
                    </span>
                  </div>
               </div>
             </div>

             <div className="flex justify-end gap-4">
                <button onClick={() => setView('ledger')} className="px-6 py-2 rounded-lg border border-white/10 hover:bg-white/5 text-gray-300">Cancel</button>
                <button 
                  onClick={handlePostJournal}
                  className="px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg font-bold text-white shadow-[0_0_15px_rgba(6,182,212,0.4)] flex items-center gap-2"
                >
                  <Save size={18} /> Post Entry
                </button>
             </div>
           </div>
        </GlassCard>
      )}
    </div>
  );
};

export default FinanceModule;

import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const MembersList = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const filterType = queryParams.get('type');
  const [statusFilter, setStatusFilter] = useState('All');
  
  const allMembers = [
    { id: 1, name: "Arjun Sharma", plan: "Strength", status: "Paid", date: "2024-03-01", amount: "₹1,000" },
    { id: 2, name: "Priya Patel", plan: "Cardio", status: "Paid", date: "2024-03-05", amount: "₹1,500" },
    { id: 3, name: "Rahul Verma", plan: "Strength", status: "Unpaid", date: "-", amount: "₹1,000" },
    { id: 4, name: "Sneha G", plan: "Elite", status: "Paid", date: "2024-03-10", amount: "₹1,000" },
    { id: 5, name: "Vikram Singh", plan: "Cardio", status: "Unpaid", date: "-", amount: "₹1,500" },
    { id: 6, name: "Ananya R", plan: "Strength", status: "Paid", date: "2024-03-12", amount: "₹1,000" },


  ];

  const filteredByCategory = filterType 
    ? allMembers.filter(m => m.plan.toLowerCase() === filterType.toLowerCase() || (filterType === 'Strength' && m.plan === 'Elite'))
    : allMembers;

  const members = (statusFilter === 'All' 
    ? filteredByCategory 
    : filteredByCategory.filter(m => m.status === statusFilter)
  ).sort((a, b) => (a.status === 'Unpaid' ? -1 : 1));


  const paidCount = filteredByCategory.filter(m => m.status === 'Paid').length;
  const unpaidCount = filteredByCategory.filter(m => m.status === 'Unpaid').length;

  return (
    <section className="bg-black min-h-screen py-10 px-4 sm:py-16 sm:px-6 lg:px-8 tracking-tight">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 md:mb-12 gap-6 text-center md:text-left border-b border-neutral-800 pb-8 md:pb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tighter sm:tracking-wider leading-none">
            {filterType || 'Gym'} <span className="text-gymyellow">Members</span>
          </h2>
          <div className="flex items-center gap-2 bg-neutral-900 p-1.5 rounded-2xl border border-neutral-800 self-center md:self-auto">
            {['All', 'Paid', 'Unpaid'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${
                  statusFilter === status 
                  ? 'bg-gymyellow text-black shadow-lg shadow-gymyellow/20' 
                  : 'text-neutral-500 hover:text-white hover:bg-white/5'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
          <button 
            onClick={() => navigate('/')}
            className="w-full md:w-fit px-8 py-3 border-2 border-gymyellow text-gymyellow hover:bg-gymyellow hover:text-black font-black rounded-xl transition-all duration-300 flex items-center justify-center gap-2 uppercase text-sm tracking-widest shadow-[0_0_20px_rgba(234,179,8,0.1)] hover:scale-105 active:scale-95"
          >
            <span>←</span> Home
          </button>
        </div>


        {/* Desktop Table View (Hidden on Mobile) */}
        <div className="hidden md:block bg-neutral-900/50 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-neutral-800/50 border-b border-neutral-700">
                <th className="px-6 py-5 text-gymyellow uppercase text-xs font-black tracking-widest">Name</th>
                <th className="px-6 py-5 text-gymyellow uppercase text-xs font-black tracking-widest">Plan</th>
                <th className="px-6 py-5 text-gymyellow uppercase text-xs font-black tracking-widest text-center">Status</th>
                <th className="px-6 py-5 text-gymyellow uppercase text-xs font-black tracking-widest">Last Paid</th>
                <th className="px-6 py-5 text-gymyellow uppercase text-xs font-black tracking-widest text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {members.length > 0 ? members.map((member) => (
                <tr key={member.id} className="hover:bg-white/5 transition-colors duration-200">
                  <td className="px-6 py-6 font-bold text-white">{member.name}</td>
                  <td className="px-6 py-6 text-neutral-400">{member.plan}</td>
                  <td className="px-6 py-6 text-center">
                    <span className={`inline-block px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg ${
                      member.status === 'Paid' 
                      ? 'bg-green-500/10 text-green-500 border border-green-500/20' 
                      : 'bg-red-500/10 text-red-500 border border-red-500/20'
                    }`}>
                      {member.status}
                    </span>
                  </td>
                  <td className="px-6 py-6 text-neutral-400 font-mono">{member.date}</td>
                  <td className="px-6 py-6 text-right font-bold text-white">{member.amount}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-neutral-500">No members found for this category.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile List View (Hidden on Desktop) */}
        <div className="md:hidden space-y-4">
          {members.length > 0 ? members.map((member) => (
            <div key={member.id} className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl shadow-lg">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="text-white font-black text-xl leading-tight">{member.name}</div>
                  <div className="text-gymyellow text-xs font-black uppercase tracking-widest mt-1">{member.plan}</div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                  member.status === 'Paid' 
                  ? 'bg-green-500/10 text-green-500 border border-green-500/20' 
                  : 'bg-red-500/10 text-red-500 border border-red-500/20'
                }`}>
                  {member.status}
                </span>
              </div>
              <div className="space-y-3 pt-4 border-t border-neutral-800">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500 uppercase font-black text-[10px] tracking-widest">Last Paid</span>
                  <span className="text-neutral-300 font-mono font-bold italic">{member.date}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-500 uppercase font-black text-[10px] tracking-widest">Amount</span>
                  <span className="text-white font-black text-lg">{member.amount}</span>
                </div>
              </div>
            </div>
          )) : (
            <div className="text-center py-10 text-neutral-500">No members found.</div>
          )}
        </div>

        <div className="mt-8 space-y-4 sm:space-y-6">
          <div className="grid grid-cols-2 gap-4 sm:gap-6 text-center">
            <div className="p-6 sm:p-8 bg-neutral-900 rounded-2xl border border-neutral-800 shadow-xl overflow-hidden relative group">
               <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/5 rounded-full -mr-8 -mt-8"></div>
               <div className="relative z-10">
                 <div className="text-neutral-500 text-[10px] uppercase font-black tracking-widest mb-1">Total Paid</div>
                 <div className="text-3xl sm:text-4xl font-black text-green-500">{paidCount}</div>
               </div>
            </div>
            <div className="p-6 sm:p-8 bg-neutral-900 rounded-2xl border border-neutral-800 shadow-xl overflow-hidden relative group">
               <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-full -mr-8 -mt-8"></div>
               <div className="relative z-10">
                 <div className="text-neutral-500 text-[10px] uppercase font-black tracking-widest mb-1">Total Pending</div>
                 <div className="text-3xl sm:text-4xl font-black text-red-500">{unpaidCount}</div>
               </div>
            </div>
          </div>
          
          <div className="flex justify-center">
            <div className="w-full sm:w-1/2 p-6 sm:p-8 bg-neutral-900 rounded-2xl border border-neutral-800 shadow-xl overflow-hidden relative group text-center">
               <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-8 -mt-8"></div>
               <div className="relative z-10">
                 <div className="text-neutral-500 text-[10px] uppercase font-black tracking-widest mb-1">Total Members</div>
                 <div className="text-3xl sm:text-4xl font-black text-white">{members.length}</div>
               </div>
            </div>
          </div>
        </div>



      </div>
    </section>
  );

};

export default MembersList;


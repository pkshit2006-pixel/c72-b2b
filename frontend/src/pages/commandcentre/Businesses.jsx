import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useTranslation } from '../../i18n';
import ConfirmModal from '../../components/common/ConfirmModal';

const statusColor = (status) => {
  if (status === 'approved') return 'bg-[#1DB887]/10 text-[#1DB887]';
  if (status === 'pending_review') return 'bg-amber-100 text-amber-700';
  if (status === 'rejected') return 'bg-red-100 text-red-600';
  if (status === 'suspended') return 'bg-gray-100 text-gray-600';
  return 'bg-blue-100 text-blue-600';
};

const formatStatus = (s) => s ? s.replace('_', ' ').toUpperCase() : 'UNKNOWN';

export default function Businesses() {
  const { t } = useTranslation();
  const [businesses, setBusinesses] = useState([]);
  const [stats, setStats] = useState(null);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [modalState, setModalState] = useState({ isOpen: false, status: null });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [bizRes, statRes] = await Promise.all([
        api.get(`/business/admin?page=${page}&limit=50&search=${search}&status=${statusFilter}`),
        api.get('/business/admin/stats')
      ]);
      const businessesArray = bizRes.data.data || [];
      setBusinesses(businessesArray);
      setTotalPages(bizRes.data.meta?.pages || 1);
      setStats(statRes.data.data);
      if (businessesArray.length > 0 && !selected) {
        setSelected(businessesArray[0]);
      } else if (businessesArray.length === 0) {
        setSelected(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line
  }, [page, search, statusFilter]);

  const handleUpdateStatusClick = (status) => {
    if (!selected) return;
    setModalState({ isOpen: true, status });
  };

  const handleConfirmUpdateStatus = async () => {
    const { status } = modalState;
    if (!status || !selected) return;
    setModalState({ isOpen: false, status: null });
    try {
      setActionLoading(true);
      await api.put(`/business/admin/${selected._id}/status`, { verificationStatus: status });
      await fetchData();
      // Auto select the updated one
      setSelected((prev) => ({ ...prev, verificationStatus: status }));
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="p-8 min-h-full">
      <ConfirmModal
        isOpen={modalState.isOpen}
        title="Update Business Status"
        message={`Are you sure you want to change the status to ${formatStatus(modalState.status)}?`}
        confirmText="Update Status"
        isDanger={modalState.status === 'rejected' || modalState.status === 'suspended'}
        onConfirm={handleConfirmUpdateStatus}
        onCancel={() => setModalState({ isOpen: false, status: null })}
      />
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        {[
          { label: 'Total Businesses', value: stats?.totalBusinesses || 0, delta: '', up: null, icon: 'store', color: 'text-blue-600 bg-blue-50' },
          { label: 'Approved Businesses', value: stats?.approvedBusinesses || 0, delta: '', up: null, icon: 'verified', color: 'text-[#1DB887] bg-[#1DB887]/10' },
          { label: 'Pending Review', value: stats?.pendingBusinesses || 0, delta: '', up: null, icon: 'pending_actions', color: 'text-orange-600 bg-orange-50' },
        ].map((stat) => (
          <div key={stat.label} className="bg-surface-container-lowest rounded-[20px] p-6 shadow-[0_12px_40px_rgba(27,42,94,0.08)] border border-primary/5 flex justify-between items-start">
            <div>
              <p className="text-[10px] uppercase tracking-widest font-black text-primary/40 mb-2">{stat.label}</p>
              <h3 className="font-mono text-2xl font-black text-primary">{loading ? '...' : stat.value}</h3>
            </div>
            <div className={`p-2.5 rounded-xl ${stat.color}`}>
              <span className="material-symbols-outlined text-[22px]">{stat.icon}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-12 gap-6">
        {/* Left: Business Table */}
        <div className="col-span-12 lg:col-span-7 bg-surface-container-lowest rounded-[20px] shadow-[0_12px_40px_rgba(27,42,94,0.08)] border border-primary/5 flex flex-col overflow-hidden h-[600px]">
          <div className="px-8 py-5 border-b border-primary/5 flex flex-wrap gap-4 justify-between items-center">
            <h2 className="font-['Bricolage_Grotesque'] font-black text-lg text-primary">Registered Businesses</h2>
            <div className="flex flex-wrap gap-2">
              <input 
                type="text" 
                placeholder="Search name..." 
                value={search}
                onChange={(e) => {setSearch(e.target.value); setPage(1);}}
                className="px-3 py-1.5 text-xs border border-primary/10 rounded-lg outline-none focus:border-[#1DB887] w-32 md:w-auto"
              />
              <select 
                value={statusFilter}
                onChange={(e) => {setStatusFilter(e.target.value); setPage(1);}}
                className="px-3 py-1.5 text-xs border border-primary/10 rounded-lg outline-none focus:border-[#1DB887]"
              >
                <option value="">All</option>
                <option value="pending_review">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="suspended">Suspended</option>
              </select>
              <button onClick={fetchData} className="px-4 py-1.5 text-xs font-bold border border-primary/10 rounded-xl hover:bg-surface-container text-primary/60 transition-colors">Refresh</button>
            </div>
          </div>
          <div className="overflow-y-auto flex-1">
            <table className="w-full text-left">
              <thead className="bg-surface-container sticky top-0 z-10">
                <tr className="text-[11px] font-black text-primary/50 uppercase tracking-widest">
                  <th className="px-8 py-5">Business Name</th>
                  <th className="px-6 py-5">Category</th>
                  <th className="px-6 py-5">Status</th>
                </tr>
              </thead>
              <tbody>
                {loading && businesses.length === 0 ? (
                  <tr><td colSpan="3" className="text-center py-8 text-primary/40 text-sm font-bold">Loading...</td></tr>
                ) : businesses.length === 0 ? (
                  <tr><td colSpan="3" className="text-center py-8 text-primary/40 text-sm font-bold">No businesses found.</td></tr>
                ) : (
                  businesses.map((biz) => (
                    <tr
                      key={biz._id}
                      onClick={() => setSelected(biz)}
                      className={`cursor-pointer transition-all duration-150 ${selected?._id === biz._id ? 'bg-[#1DB887]/5 border-l-[3px] border-[#1DB887]' : 'hover:bg-surface-container/50 border-l-[3px] border-transparent'}`}
                    >
                      <td className="px-8 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-xs text-primary/70 bg-surface-container">
                            {biz.businessName.substring(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <p className="text-sm font-bold text-primary">{biz.businessName}</p>
                            <p className="text-[10px] text-primary/40 font-medium">ID: {biz._id.substring(18)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-xs font-semibold text-primary/60 capitalize">{biz.category || 'N/A'}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${statusColor(biz.verificationStatus)}`}>{formatStatus(biz.verificationStatus)}</span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="px-8 py-4 border-t border-primary/5 flex justify-between items-center bg-surface-container-lowest mt-auto">
            <span className="text-xs text-primary/50 font-bold">Page {page} of {totalPages}</span>
            <div className="flex gap-2">
              <button disabled={page === 1} onClick={() => setPage(p => Math.max(1, p - 1))} className="px-3 py-1 text-xs font-bold bg-surface-container hover:bg-primary/10 rounded disabled:opacity-50">Prev</button>
              <button disabled={page === totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))} className="px-3 py-1 text-xs font-bold bg-surface-container hover:bg-primary/10 rounded disabled:opacity-50">Next</button>
            </div>
          </div>
        </div>

        {/* Right: Detail Panel */}
        <div className="col-span-12 lg:col-span-5 bg-surface-container-lowest rounded-[20px] shadow-[0_12px_40px_rgba(27,42,94,0.08)] border border-primary/5 flex flex-col overflow-hidden h-[600px]">
          {selected ? (
            <>
              <div className="p-7 bg-[#0F1A3D] rounded-t-[20px]">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center font-['Bricolage_Grotesque'] text-2xl font-black text-white">
                      {selected.businessName.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h2 className="font-['Bricolage_Grotesque'] text-xl font-black text-white">{selected.businessName}</h2>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="material-symbols-outlined text-[14px] text-white/50">location_on</span>
                        <p className="text-xs text-white/50">{selected.city}, {selected.country}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-5">
                  <div className="bg-white/5 rounded-xl p-3">
                    <p className="text-[9px] uppercase tracking-widest text-white/30 font-black mb-1">Status</p>
                    <p className={`text-xs font-bold ${statusColor(selected.verificationStatus).split(' ')[1]}`}>{formatStatus(selected.verificationStatus)}</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3">
                    <p className="text-[9px] uppercase tracking-widest text-white/30 font-black mb-1">Owner / Email</p>
                    <p className="text-xs font-bold text-white truncate" title={selected.email}>{selected.ownerName || 'N/A'}</p>
                  </div>
                </div>
              </div>

              <div className="p-7 flex-1 overflow-y-auto space-y-7">
                {/* Business Info */}
                <div>
                  <h3 className="text-[11px] font-black uppercase tracking-widest text-primary/40 mb-4">Business Information</h3>
                  <div className="space-y-4 text-sm">
                    <div className="grid grid-cols-3"><span className="text-primary/50 font-bold">Category</span><span className="col-span-2 text-primary font-medium capitalize">{selected.category}</span></div>
                    <div className="grid grid-cols-3"><span className="text-primary/50 font-bold">GST</span><span className="col-span-2 text-primary font-medium">{selected.gst || 'N/A'}</span></div>
                    <div className="grid grid-cols-3"><span className="text-primary/50 font-bold">Phone</span><span className="col-span-2 text-primary font-medium">{selected.phone || 'N/A'}</span></div>
                    <div className="grid grid-cols-3"><span className="text-primary/50 font-bold">WhatsApp</span><span className="col-span-2 text-primary font-medium">{selected.whatsappNumber || 'N/A'}</span></div>
                    <div className="grid grid-cols-3"><span className="text-primary/50 font-bold">Address</span><span className="col-span-2 text-primary font-medium">{selected.address}</span></div>
                    <div className="grid grid-cols-3"><span className="text-primary/50 font-bold">Description</span><span className="col-span-2 text-primary/70">{selected.description}</span></div>
                  </div>
                </div>

                {/* Admin Actions */}
                <div className="pt-4 border-t border-primary/5">
                  <h3 className="text-[11px] font-black uppercase tracking-widest text-primary/40 mb-4">Admin Actions</h3>
                  <div className="flex flex-wrap gap-3">
                    {selected.verificationStatus !== 'approved' && (
                      <button 
                        onClick={() => handleUpdateStatusClick('approved')} 
                        disabled={actionLoading}
                        className="flex-1 px-4 py-3 bg-[#1DB887] text-white text-xs font-bold rounded-xl hover:opacity-90 disabled:opacity-50"
                      >
                        Approve
                      </button>
                    )}
                    {selected.verificationStatus !== 'rejected' && (
                      <button 
                        onClick={() => handleUpdateStatusClick('rejected')} 
                        disabled={actionLoading}
                        className="flex-1 px-4 py-3 bg-red-100 text-red-600 text-xs font-bold rounded-xl hover:bg-red-200 disabled:opacity-50"
                      >
                        Reject
                      </button>
                    )}
                    {selected.verificationStatus !== 'suspended' && selected.verificationStatus === 'approved' && (
                      <button 
                        onClick={() => handleUpdateStatusClick('suspended')} 
                        disabled={actionLoading}
                        className="flex-1 px-4 py-3 bg-amber-100 text-amber-700 text-xs font-bold rounded-xl hover:bg-amber-200 disabled:opacity-50"
                      >
                        Suspend
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center flex-1 text-primary/30">
               <span className="material-symbols-outlined text-6xl mb-4">storefront</span>
               <p className="font-bold">Select a business to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

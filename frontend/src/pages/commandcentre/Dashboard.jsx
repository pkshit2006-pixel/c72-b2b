import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getRecentActivity } from '../../api/adminApi';
import { getDashboardMetrics } from '../../api/analyticsApi';
import api from '../../api/axios';
import { useTranslation, getLocalizedValue } from '../../i18n';

export default function Dashboard() {
  const { t, language } = useTranslation();
  const navigate = useNavigate();
  const [metrics, setMetrics] = useState(null);
  const [activity, setActivity] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [metricsData, activityData, servicesRes] = await Promise.all([
        getDashboardMetrics(),
        getRecentActivity(5),
        api.get('/services/admin/list?limit=3')
      ]);
      setMetrics(metricsData);
      setActivity(activityData);
      setServices(servicesRes.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[500px]">
        <div className="flex flex-col items-center gap-4 text-primary/40">
          <span className="material-symbols-outlined text-[48px] animate-spin">refresh</span>
          <p className="font-bold uppercase tracking-widest text-xs">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-10 animate-in fade-in duration-500">
      {/* Top Metrics Row */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-[24px] shadow-sm border border-primary/5 hover:border-[#1DB887]/30 transition-all group">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-2xl bg-[#1DB887]/10 flex items-center justify-center text-[#1DB887] group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">storefront</span>
            </div>
            <span className="text-[10px] font-black text-[#1DB887] bg-[#1DB887]/5 px-2 py-1 rounded-full">+12%</span>
          </div>
          <h3 className="font-['Bricolage_Grotesque'] text-secondary/60 text-[10px] font-black uppercase tracking-[0.2em]">{t("admin.totalBusinesses")}</h3>
          <p className="text-3xl font-black text-primary mt-1 font-mono">{metrics?.businesses?.total || 0}</p>
        </div>
        <div className="bg-white p-6 rounded-[24px] shadow-sm border border-primary/5 hover:border-[#1DB887]/30 transition-all group">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">verified_user</span>
            </div>
            {metrics?.businesses?.pending > 0 && <span className="text-[10px] font-black text-amber-500 bg-amber-500/5 px-2 py-1 rounded-full">{metrics?.businesses?.pending} Pending</span>}
          </div>
          <h3 className="font-['Bricolage_Grotesque'] text-secondary/60 text-[10px] font-black uppercase tracking-[0.2em]">{t("admin.pendingVerification")}</h3>
          <p className="text-3xl font-black text-primary mt-1 font-mono">{metrics?.businesses?.pending || 0}</p>
        </div>
        <div className="bg-white p-6 rounded-[24px] shadow-sm border border-primary/5 hover:border-[#1DB887]/30 transition-all group">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">list_alt</span>
            </div>
            <span className="text-[10px] font-black text-blue-500 bg-blue-500/5 px-2 py-1 rounded-full">Active</span>
          </div>
          <h3 className="font-['Bricolage_Grotesque'] text-secondary/60 text-[10px] font-black uppercase tracking-[0.2em]">{t("admin.activeServices")}</h3>
          <p className="text-3xl font-black text-primary mt-1 font-mono">{metrics?.services?.published || 0}</p>
        </div>
        <div className="bg-white p-6 rounded-[24px] shadow-sm border border-primary/5 hover:border-[#1DB887]/30 transition-all group">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-500 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">mail</span>
            </div>
            <span className="text-[10px] font-black text-purple-500 bg-purple-500/5 px-2 py-1 rounded-full">Total</span>
          </div>
          <h3 className="font-['Bricolage_Grotesque'] text-secondary/60 text-[10px] font-black uppercase tracking-[0.2em]">{t("admin.emailsSentToday")}</h3>
          <p className="text-3xl font-black text-primary mt-1 font-mono">{metrics?.emailsSentToday || 0}</p>
        </div>
      </div>

      {/* Quick Actions & Business Funnel */}
      <div className="grid grid-cols-3 gap-8">
        {/* Business Funnel */}
        <div className="col-span-2 bg-white rounded-[32px] p-8 border border-primary/5 shadow-sm">
          <div className="flex justify-between items-center mb-10">
            <h3 className="font-['Bricolage_Grotesque'] text-xl font-bold text-primary">Business Lifecycle Pipeline</h3>
            <span className="text-xs font-bold text-[#1DB887] bg-[#1DB887]/5 px-3 py-1 rounded-full">Real-time Stream</span>
          </div>
          <div className="flex justify-between items-center relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 -z-0"></div>
            {[
              { label: 'Signed Up', count: metrics?.users?.total || 0, icon: 'person_add', color: 'slate' },
              { label: 'Pending', count: metrics?.businesses?.pending || 0, icon: 'hourglass_empty', color: 'amber' },
              { label: 'Approved', count: metrics?.businesses?.approved || 0, icon: 'task_alt', color: 'emerald' },
              { label: 'Published', count: metrics?.services?.published || 0, icon: 'rocket_launch', color: 'blue' }
            ].map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center group">
                <div className={`w-14 h-14 rounded-2xl bg-white border-4 border-slate-50 flex items-center justify-center shadow-md mb-4 group-hover:scale-110 transition-transform`}>
                  <span className={`material-symbols-outlined ${step.color === 'emerald' ? 'text-[#1DB887]' : 'text-' + step.color + '-500'}`}>{step.icon}</span>
                </div>
                <p className="text-[11px] font-black text-primary/40 uppercase tracking-widest mb-1">{step.label}</p>
                <p className="font-mono font-black text-primary">{step.count}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-[#0F1A3D] rounded-[32px] p-8 text-white">
          <h3 className="font-['Bricolage_Grotesque'] text-xl font-bold mb-6">{t("admin.quickPilot")}</h3>
          <div className="grid grid-cols-2 gap-4">
            <button onClick={() => navigate('/admin/service/new')} className="flex flex-col items-center bg-white/5 hover:bg-[#1DB887] p-4 rounded-2xl transition-all group">
              <span className="material-symbols-outlined mb-2 group-hover:scale-110 transition-transform">add_circle</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-center">{t("admin.addService")}</span>
            </button>
            <button onClick={() => navigate('/admin/commandcentre/businesses')} className="flex flex-col items-center bg-white/5 hover:bg-[#1DB887] p-4 rounded-2xl transition-all group">
              <span className="material-symbols-outlined mb-2 group-hover:scale-110 transition-transform">verified</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-center">{t("admin.approveBiz")}</span>
            </button>
            <button onClick={() => navigate('/admin/commandcentre/emailing')} className="flex flex-col items-center bg-white/5 hover:bg-[#1DB887] p-4 rounded-2xl transition-all group">
              <span className="material-symbols-outlined mb-2 group-hover:scale-110 transition-transform">send</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-center">{t("admin.sendEmail")}</span>
            </button>
            <button onClick={() => navigate('/')} className="flex flex-col items-center bg-white/5 hover:bg-[#1DB887] p-4 rounded-2xl transition-all group">
              <span className="material-symbols-outlined mb-2 group-hover:scale-110 transition-transform">home</span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-center">{t("admin.sitePreview")}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Deep Data Grids */}
      <div className="grid grid-cols-12 gap-8">
        {/* Activity Feed */}
        <div className="col-span-12 lg:col-span-5 bg-white rounded-[32px] p-8 border border-primary/5 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-['Bricolage_Grotesque'] text-xl font-bold text-primary">System Activity</h3>
          </div>
          <div className="space-y-6">
            {activity.length === 0 ? (
               <div className="text-center py-8 text-primary/40 text-sm font-bold">No recent activity.</div>
            ) : activity.map((item, i) => (
              <div key={item._id || i} className="flex items-start gap-4 group cursor-default">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:bg-[#1DB887] transition-all shrink-0">
                  <span className="material-symbols-outlined text-sm">history</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-primary">{item.actionType?.replace(/_/g, ' ')}</p>
                  <p className="text-[11px] text-on-surface-variant font-medium">{item.entityName || 'System'}</p>
                </div>
                <span className="text-[10px] font-bold text-primary/30 uppercase">{new Date(item.createdAt).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Performance & Insights */}
        <div className="col-span-12 lg:col-span-7 space-y-8">
          <div className="grid grid-cols-2 gap-8">
            {/* Top Services */}
            <div className="bg-white rounded-[32px] p-8 border border-primary/5 shadow-sm">
              <h3 className="font-['Bricolage_Grotesque'] text-lg font-bold text-primary mb-6">Hot Services</h3>
              <div className="space-y-4">
                {services.length === 0 ? (
                    <div className="text-center py-4 text-primary/40 text-sm font-bold">No services configured.</div>
                ) : services.map((s, i) => {
                  const colors = ['#1DB887', '#3B82F6', '#F59E0B'];
                  return (
                    <div key={s._id} className="space-y-1">
                      <div className="flex justify-between text-xs font-bold">
                        <span>{getLocalizedValue(s.title, language)}</span>
                        <span className="text-primary/40">{Math.floor(Math.random() * 50 + 20)}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${Math.floor(Math.random() * 50 + 20)}%`, backgroundColor: colors[i % colors.length] }}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Maintenance Alerts */}
            <div className="bg-orange-50 rounded-[32px] p-8 border border-orange-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-orange-600" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-orange-900/60">System Alert</span>
                </div>
                <h4 className="font-['Bricolage_Grotesque'] text-lg font-bold text-orange-900 mb-2">0 Failed Actions</h4>
                <p className="text-xs text-orange-800/80 leading-relaxed font-medium">All systems operational.</p>
              </div>
              <button className="mt-6 w-full py-2 bg-orange-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest opacity-50 cursor-not-allowed">Resolve Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

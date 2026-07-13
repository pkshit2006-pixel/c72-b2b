import React, { useState, useEffect } from 'react';
import { 
  getGrowthAnalytics, 
  getBusinessIntelligence, 
  getServiceAnalytics, 
  getSystemAnalytics,
  exportAnalyticsData 
} from '../../api/analyticsApi';
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';

const COLORS = ['#1DB887', '#3B82F6', '#F59E0B', '#8B5CF6', '#EF4444', '#10B981', '#6366F1'];

export default function Analytics() {
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [growthData, setGrowthData] = useState([]);
  const [biData, setBiData] = useState(null);
  const [serviceData, setServiceData] = useState(null);
  const [systemData, setSystemData] = useState(null);
  const [period, setPeriod] = useState('monthly');

  const fetchAllAnalytics = async () => {
    try {
      setLoading(true);
      const [growth, bi, services, system] = await Promise.all([
        getGrowthAnalytics(period),
        getBusinessIntelligence(),
        getServiceAnalytics(),
        getSystemAnalytics()
      ]);
      // Format growth data for Recharts
      const growthMap = {};
      if (growth?.businessGrowth) {
        growth.businessGrowth.forEach(item => {
          const id = Object.values(item._id).join('-');
          growthMap[id] = { _id: id, newBusinesses: item.count, newUsers: 0 };
        });
      }
      if (growth?.userGrowth) {
        growth.userGrowth.forEach(item => {
          const id = Object.values(item._id).join('-');
          if (!growthMap[id]) growthMap[id] = { _id: id, newBusinesses: 0, newUsers: 0 };
          growthMap[id].newUsers = item.count;
        });
      }
      const formattedGrowth = Object.values(growthMap).sort((a, b) => a._id.localeCompare(b._id));

      setGrowthData(formattedGrowth);
      setBiData(bi);
      setServiceData(services);
      setSystemData(system);
    } catch (err) {
      console.error("Failed to fetch analytics", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllAnalytics();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [period]);

  const handleExport = async (format) => {
    try {
      setExporting(true);
      const blob = await exportAnalyticsData(format);
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `analytics_export.${format}`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    } catch (err) {
      console.error("Export failed", err);
      alert("Failed to export analytics.");
    } finally {
      setExporting(false);
    }
  };

  if (loading && !biData) {
    return (
      <div className="flex items-center justify-center h-full min-h-[500px]">
        <div className="flex flex-col items-center gap-4 text-primary/40">
          <span className="material-symbols-outlined text-[48px] animate-spin">refresh</span>
          <p className="font-bold uppercase tracking-widest text-xs">Loading Analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-10 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold font-['Bricolage_Grotesque'] text-primary">Analytics & Intelligence</h2>
          <p className="text-sm text-on-surface-variant mt-1">Real-time platform insights and metrics.</p>
        </div>
        <div className="flex gap-4">
          <select 
            value={period} 
            onChange={(e) => setPeriod(e.target.value)}
            className="border border-primary/20 rounded-xl px-4 py-2 text-sm font-bold bg-white text-primary"
          >
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>
          <button 
            onClick={() => handleExport('csv')}
            disabled={exporting}
            className="bg-[#1DB887] hover:bg-[#15966c] text-white px-6 py-2 rounded-xl font-bold transition-all flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">{exporting ? 'hourglass_empty' : 'download'}</span>
            {exporting ? 'Exporting...' : 'Export CSV'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Growth Chart */}
        <div className="bg-white p-6 rounded-[24px] shadow-sm border border-primary/5">
          <h3 className="font-['Bricolage_Grotesque'] text-lg font-bold text-primary mb-6">User & Business Growth</h3>
          {!growthData || growthData.length === 0 ? (
            <div className="h-[300px] flex items-center justify-center text-primary/40 font-bold">No growth data available.</div>
          ) : (
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={growthData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="_id" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Legend />
                  <Line type="monotone" dataKey="newUsers" name="New Users" stroke="#1DB887" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="newBusinesses" name="New Businesses" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Business Intelligence - Category Distribution */}
        <div className="bg-white p-6 rounded-[24px] shadow-sm border border-primary/5">
          <h3 className="font-['Bricolage_Grotesque'] text-lg font-bold text-primary mb-6">Business Categories</h3>
          {!biData?.categoryDistribution?.length ? (
            <div className="h-[300px] flex items-center justify-center text-primary/40 font-bold">No business data available.</div>
          ) : (
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={biData.categoryDistribution}
                    dataKey="count"
                    nameKey="_id"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={({ _id, percent }) => `${_id || 'Unknown'} ${(percent * 100).toFixed(0)}%`}
                  >
                    {biData.categoryDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* Service Analytics */}
        <div className="bg-white p-6 rounded-[24px] shadow-sm border border-primary/5">
          <h3 className="font-['Bricolage_Grotesque'] text-lg font-bold text-primary mb-6">Service Pricing by Category</h3>
          {!serviceData?.categoryMetrics?.length ? (
            <div className="h-[300px] flex items-center justify-center text-primary/40 font-bold">No service data available.</div>
          ) : (
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={serviceData.categoryMetrics}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="_id" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                  <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Legend />
                  <Bar dataKey="avgPrice" name="Avg Price" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* System Health */}
        <div className="bg-white p-6 rounded-[24px] shadow-sm border border-primary/5">
          <h3 className="font-['Bricolage_Grotesque'] text-lg font-bold text-primary mb-6">System Health</h3>
          <div className="space-y-6">
            <div className="bg-slate-50 p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <span className="material-symbols-outlined">database</span>
                </div>
                <div>
                  <p className="font-bold text-primary">Database Size</p>
                  <p className="text-xs text-on-surface-variant">MongoDB Objects</p>
                </div>
              </div>
              <p className="font-mono font-bold text-lg">
                {systemData?.dbStats?.dataSize ? (systemData.dbStats.dataSize / 1024 / 1024).toFixed(2) + ' MB' : 'N/A'}
              </p>
            </div>
            
            <div className="bg-slate-50 p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <span className="material-symbols-outlined">folder</span>
                </div>
                <div>
                  <p className="font-bold text-primary">Media Storage</p>
                  <p className="text-xs text-on-surface-variant">Uploaded Assets</p>
                </div>
              </div>
              <p className="font-mono font-bold text-lg">
                {systemData?.mediaUsage?.totalBytes ? (systemData.mediaUsage.totalBytes / 1024 / 1024).toFixed(2) + ' MB' : '0 MB'}
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                  <span className="material-symbols-outlined">warning</span>
                </div>
                <div>
                  <p className="font-bold text-primary">System Errors</p>
                  <p className="text-xs text-on-surface-variant">Logged Exceptions</p>
                </div>
              </div>
              <p className="font-mono font-bold text-lg">
                {systemData?.errorCount || 0}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

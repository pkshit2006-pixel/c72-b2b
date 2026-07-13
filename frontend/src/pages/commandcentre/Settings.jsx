import React, { useState, useEffect } from 'react';
import { getGlobalSettings, updateGlobalSettings } from '../../api/adminApi';

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={`relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors duration-200 ease-in-out ${checked ? 'bg-[#1DB887]' : 'bg-surface-container-high'}`}
    >
      <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200 ${checked ? 'translate-x-5' : 'translate-x-0'}`}></span>
    </button>
  );
}

function SectionCard({ icon, iconBg, title, children, action }) {
  return (
    <div className="bg-surface-container-lowest rounded-[20px] shadow-[0_12px_40px_rgba(27,42,94,0.08)] border border-primary/5 overflow-hidden">
      <div className="px-8 py-5 border-b border-primary/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconBg}`}>
            <span className="material-symbols-outlined text-[20px]">{icon}</span>
          </div>
          <h3 className="font-['Bricolage_Grotesque'] text-lg font-bold text-primary">{title}</h3>
        </div>
        {action}
      </div>
      <div className="p-8">{children}</div>
    </div>
  );
}

export default function Settings() {
  const [form, setForm] = useState({
    platformName: '',
    supportEmail: '',
    brandLogoUrl: '',
    maintenanceMode: false,
    notifications: {
      emailAlerts: true,
      smsAlerts: false,
      browserPush: true
    },
    security: {
      requireTwoFactor: false
    }
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        setLoading(true);
        const data = await getGlobalSettings();
        if (data) {
          setForm(prev => ({
            ...prev,
            ...data,
            notifications: { ...prev.notifications, ...(data.notifications || {}) },
            security: { ...prev.security, ...(data.security || {}) }
          }));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadSettings();
  }, []);

  const handleSave = async () => {
    try {
      setSaving(true);
      setSaveStatus(null);
      await updateGlobalSettings(form);
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(null), 3000);
    } catch (err) {
      console.error(err);
      setSaveStatus('error');
      setTimeout(() => setSaveStatus(null), 3000);
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = (category, field) => {
    setForm(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: !prev[category][field]
      }
    }));
  };

  const handleMaintenanceToggle = () => {
    setForm(prev => ({ ...prev, maintenanceMode: !prev.maintenanceMode }));
  };

  if (loading) {
      return (
      <div className="flex items-center justify-center h-full min-h-[500px]">
        <div className="flex flex-col items-center gap-4 text-primary/40">
          <span className="material-symbols-outlined text-[48px] animate-spin">refresh</span>
          <p className="font-bold uppercase tracking-widest text-xs">Loading Settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 min-h-full">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
            <div>
            <h2 className="font-['Bricolage_Grotesque'] text-2xl font-black text-primary tracking-tight">Platform Settings</h2>
            <p className="text-sm text-primary/50 mt-1">Configure global application parameters and defaults.</p>
            </div>
            <div className="flex items-center gap-4">
                {saveStatus === 'success' && <span className="text-[#1DB887] font-bold text-sm flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">check_circle</span> Saved Successfully</span>}
                {saveStatus === 'error' && <span className="text-red-500 font-bold text-sm flex items-center gap-1"><span className="material-symbols-outlined text-[16px]">error</span> Failed to Save</span>}
            </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* General Settings — wide */}
          <div className="md:col-span-8">
            <SectionCard
              icon="settings_input_component"
              iconBg="bg-blue-50 text-blue-600"
              title="General Settings"
              action={
                <button 
                    onClick={handleSave} 
                    disabled={saving}
                    className="px-5 py-2 bg-[#1DB887] hover:bg-[#18a67a] text-white text-sm font-bold rounded-xl transition-all active:scale-95 shadow-md shadow-[#1DB887]/20 disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              }
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="space-y-2">
                  <label className="block text-xs font-black text-primary/50 uppercase tracking-widest">Platform Name</label>
                  <input
                    value={form.platformName}
                    onChange={(e) => setForm({...form, platformName: e.target.value})}
                    className="w-full bg-surface-container border border-primary/5 rounded-xl py-3 px-4 text-sm font-bold text-primary focus:ring-2 focus:ring-[#1DB887]/30 focus:outline-none transition-shadow"
                    type="text"
                    placeholder="e.g. LocalBoost"
                  />
                  <p className="text-[11px] text-primary/40">The public name of your application as seen by users.</p>
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-black text-primary/50 uppercase tracking-widest">Support Email</label>
                  <input
                    value={form.supportEmail}
                    onChange={(e) => setForm({...form, supportEmail: e.target.value})}
                    className="w-full bg-surface-container border border-primary/5 rounded-xl py-3 px-4 text-sm font-bold text-primary focus:ring-2 focus:ring-[#1DB887]/30 focus:outline-none transition-shadow"
                    type="email"
                    placeholder="e.g. support@localboost.io"
                  />
                </div>
              </div>
              <div className="pt-6 border-t border-primary/5">
                <label className="block text-xs font-black text-primary/50 uppercase tracking-widest mb-4">Brand Logo</label>
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 bg-surface-container rounded-[18px] flex items-center justify-center border-2 border-dashed border-primary/10 overflow-hidden relative group cursor-pointer hover:border-[#1DB887]/40 transition-colors">
                    <div className="w-full h-full flex items-center justify-center bg-[#0F1A3D] rounded-[16px]">
                      <span className="font-['Bricolage_Grotesque'] font-black text-[#1DB887] text-lg">LB</span>
                    </div>
                  </div>
                  <div>
                    <input
                      type="text"
                      value={form.brandLogoUrl}
                      onChange={(e) => setForm({...form, brandLogoUrl: e.target.value})}
                      placeholder="Logo URL (e.g., https://.../logo.png)"
                      className="w-full mb-2 bg-surface-container border border-primary/5 rounded-xl py-2 px-3 text-sm font-medium text-primary focus:ring-2 focus:ring-[#1DB887]/30 focus:outline-none transition-shadow"
                    />
                    <p className="text-[11px] text-primary/40">PNG, JPG or SVG. Recommended 400×400px. URL only for now.</p>
                  </div>
                </div>
              </div>
            </SectionCard>
          </div>

          {/* Notifications */}
          <div className="md:col-span-4">
            <SectionCard
              icon="notifications_active"
              iconBg="bg-orange-50 text-orange-500"
              title="Notifications"
            >
              <div className="space-y-6">
                {[
                  { id: 'emailAlerts', title: 'Email Alerts', desc: 'Critical system events sent via email.' },
                  { id: 'smsAlerts', title: 'SMS Alerts', desc: 'Urgent notifications sent via text.' },
                  { id: 'browserPush', title: 'Browser Push', desc: 'Real-time dashboard popups.' },
                ].map((item) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-primary">{item.title}</p>
                      <p className="text-[11px] text-primary/40 leading-tight mt-0.5">{item.desc}</p>
                    </div>
                    <Toggle checked={form.notifications[item.id]} onChange={() => handleToggle('notifications', item.id)} />
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          {/* Maintenance Mode */}
          <div className="md:col-span-6">
            <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-[20px] shadow-[0_12px_40px_rgba(245,158,11,0.2)] border border-amber-400 overflow-hidden text-white h-full relative group">
              <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-[100px]" style={{ fontVariationSettings: "'FILL' 1" }}>engineering</span>
              </div>
              <div className="relative z-10 p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <span className="material-symbols-outlined text-[24px]">construction</span>
                    </div>
                    <Toggle checked={form.maintenanceMode} onChange={handleMaintenanceToggle} />
                  </div>
                  <h3 className="font-['Bricolage_Grotesque'] text-xl font-bold mb-2">Maintenance Mode</h3>
                  <p className="text-sm text-white/80 leading-relaxed">
                    Toggle this to lock down the entire platform for public users. Only administrators will be able to access the application.
                  </p>
                </div>
                {form.maintenanceMode && (
                  <div className="mt-6 bg-white/20 backdrop-blur-sm p-4 rounded-xl flex items-start gap-3">
                    <span className="material-symbols-outlined text-[20px]">warning</span>
                    <p className="text-xs font-bold leading-tight">Warning: The platform is currently offline for users.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Advanced Security */}
          <div className="md:col-span-6">
            <SectionCard
              icon="shield_lock"
              iconBg="bg-purple-50 text-purple-600"
              title="Admin Security"
            >
              <div className="flex items-center justify-between p-4 bg-surface-container rounded-2xl mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-primary/40">phonelink_lock</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-primary">Require 2FA</p>
                    <p className="text-[11px] text-primary/40">For all admin accounts</p>
                  </div>
                </div>
                <Toggle checked={form.security.requireTwoFactor} onChange={() => handleToggle('security', 'requireTwoFactor')} />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-primary/60 font-medium">Active Admin Sessions</span>
                  <span className="font-bold text-primary font-mono">4</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-primary/60 font-medium">Last Security Audit</span>
                  <span className="font-bold text-primary">2 Days Ago</span>
                </div>
                <button className="w-full py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl text-[11px] font-black uppercase tracking-widest transition-colors mt-4">
                  Force Terminate All Sessions
                </button>
              </div>
            </SectionCard>
          </div>

        </div>
      </div>
    </div>
  );
}

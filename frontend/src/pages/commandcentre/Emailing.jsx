import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEmailTemplates, deleteEmailTemplate, getEmailCampaigns, getEmailLogs, sendEmailCampaign } from '../../api/emailApi';
import ConfirmModal from '../../components/common/ConfirmModal';

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatusBadge({ status }) {
  const normalized = status?.toLowerCase() || '';
  const map = {
    active: 'bg-[#1DB887]/10 text-[#1DB887] ring-[#1DB887]/20',
    published: 'bg-[#1DB887]/10 text-[#1DB887] ring-[#1DB887]/20',
    draft: 'bg-primary/5 text-primary/40 ring-primary/10',
    sent: 'bg-[#1DB887]/10 text-[#1DB887] ring-[#1DB887]/20',
    scheduled: 'bg-amber-100 text-amber-700 ring-amber-200',
    pending: 'bg-amber-100 text-amber-700 ring-amber-200',
    failed: 'bg-red-100 text-red-600 ring-red-200',
  };
  const dot = { sent: 'bg-[#1DB887]', pending: 'bg-amber-500 animate-pulse', scheduled: 'bg-amber-500', failed: 'bg-red-500' };
  const isLog = ['sent', 'pending', 'scheduled', 'failed'].includes(normalized);
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ring-1 ring-inset ${map[normalized] || map.draft}`}>
      {isLog && <span className={`w-1.5 h-1.5 rounded-full ${dot[normalized] || ''}`}></span>}
      {status}
    </span>
  );
}

// ─── Tab 1: Templates ─────────────────────────────────────────────────────────

function TemplatesTab({ templates, fetchTemplates }) {
  const navigate = useNavigate();
  const [previewId, setPreviewId] = useState(null);
  const [modalState, setModalState] = useState({ isOpen: false, id: null });

  const handleDeleteClick = (id) => {
    setModalState({ isOpen: true, id });
  };

  const handleConfirmDelete = async () => {
    const { id } = modalState;
    if (!id) return;
    setModalState({ isOpen: false, id: null });
    try {
      await deleteEmailTemplate(id);
      fetchTemplates();
    } catch (err) {
      console.error(err);
      alert("Failed to delete template");
    }
  };

  const previewTemplate = templates.find((t) => t._id === previewId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <ConfirmModal
        isOpen={modalState.isOpen}
        title="Delete Email Template"
        message="Are you sure you want to delete this email template? Campaigns using this template may fail."
        confirmText="Delete Template"
        isDanger={true}
        onConfirm={handleConfirmDelete}
        onCancel={() => setModalState({ isOpen: false, id: null })}
      />
      {/* Template Cards */}
      <div className="lg:col-span-2 space-y-4">
        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-4 mb-2">
          {[
            { label: 'Total Templates', value: templates.length, icon: 'article', color: 'text-blue-600 bg-blue-50' },
            { label: 'Published', value: templates.filter((t) => t.status === 'published').length, icon: 'check_circle', color: 'text-[#1DB887] bg-[#1DB887]/10' },
            { label: 'Drafts', value: templates.filter((t) => t.status === 'draft').length, icon: 'edit_note', color: 'text-orange-500 bg-orange-50' },
          ].map((s) => (
            <div key={s.label} className="bg-surface-container-lowest rounded-2xl p-4 border border-primary/5 shadow-[0_4px_20px_rgba(27,42,94,0.05)] flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${s.color}`}>
                <span className="material-symbols-outlined text-[20px]">{s.icon}</span>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest font-black text-primary/40">{s.label}</p>
                <p className="font-mono text-xl font-black text-primary">{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Template List */}
        {templates.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-[20px] border border-primary/5 p-12 text-center flex flex-col items-center justify-center shadow-sm">
            <span className="material-symbols-outlined text-[48px] text-primary/20 mb-4">design_services</span>
            <h3 className="font-['Bricolage_Grotesque'] text-lg font-bold text-primary mb-1">No Templates Found</h3>
            <p className="text-sm text-primary/50 mb-6 max-w-sm">You haven't created any email templates yet. Create your first template to start sending campaigns.</p>
            <button
              onClick={() => navigate('/admin/commandcentre/emailing/create-template')}
              className="px-5 py-2.5 bg-primary text-white rounded-xl text-sm font-bold shadow-lg transition-all"
            >
              Create Template
            </button>
          </div>
        ) : (
          templates.map((t) => (
            <div
              key={t._id}
              className={`bg-surface-container-lowest rounded-[20px] border border-primary/5 shadow-[0_8px_30px_rgba(27,42,94,0.07)] p-6 hover:shadow-[0_16px_40px_rgba(27,42,94,0.12)] transition-all group flex items-start gap-4 ${t.status === 'draft' ? 'opacity-80' : ''}`}
            >
              <div className="h-11 w-11 rounded-xl flex items-center justify-center shrink-0 bg-primary/5 text-primary">
                <span className="material-symbols-outlined text-[22px]">mail</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h3 className="font-['Bricolage_Grotesque'] text-sm font-bold text-primary truncate">{t.name}</h3>
                  <StatusBadge status={t.status} />
                </div>
                <p className="text-xs text-primary/50 truncate mb-1">
                  <span className="font-black text-[9px] uppercase tracking-widest text-primary/30 mr-2">Subject</span>
                  {t.subject}
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-primary/5 mt-3">
                  <div className="flex items-center gap-1.5 text-[11px] text-primary/30">
                    <span className="material-symbols-outlined text-[13px]">update</span>
                    Last updated: {new Date(t.updatedAt).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => navigate(`/admin/commandcentre/emailing/create-template?edit=${t._id}`)}
                      className="flex items-center gap-1 text-[#1DB887] hover:text-[#18a67a] text-xs font-bold px-2 py-1 rounded-lg hover:bg-[#1DB887]/5 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[15px]">edit</span>
                      Edit
                    </button>
                    <button
                      onClick={() => setPreviewId(t._id)}
                      className="flex items-center gap-1 text-blue-500 hover:text-blue-700 text-xs font-bold px-2 py-1 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[15px]">visibility</span>
                      Preview
                    </button>
                    <button
                      onClick={() => handleDeleteClick(t._id)}
                      className="flex items-center gap-1 text-red-400 hover:text-red-600 text-xs font-bold px-2 py-1 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <span className="material-symbols-outlined text-[15px]">delete</span>
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Preview Pane (Sticky) */}
      <div className="hidden lg:block relative">
        <div className="sticky top-8 bg-surface-container-lowest rounded-[24px] border border-primary/5 shadow-[0_20px_60px_rgba(27,42,94,0.08)] overflow-hidden h-[calc(100vh-160px)] flex flex-col">
          {previewTemplate ? (
            <>
              <div className="px-6 py-5 border-b border-primary/5 bg-slate-50/50">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-['Bricolage_Grotesque'] text-sm font-bold text-primary">Template Preview</h4>
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary/30">ID: {previewTemplate._id.substring(0, 8)}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex gap-3 text-xs">
                    <span className="text-primary/40 font-bold w-12 shrink-0">From:</span>
                    <span className="text-primary font-medium">LocalBoost &lt;noreply@localboost.app&gt;</span>
                  </div>
                  <div className="flex gap-3 text-xs">
                    <span className="text-primary/40 font-bold w-12 shrink-0">Subject:</span>
                    <span className="text-primary font-bold">{previewTemplate.subject}</span>
                  </div>
                </div>
              </div>
              <div className="flex-1 p-6 overflow-y-auto bg-white prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: previewTemplate.bodyHtml }}></div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-primary/30">
              <span className="material-symbols-outlined text-[48px] mb-4 opacity-50">preview</span>
              <p className="text-sm font-bold">Select a template to preview</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Tab 2: Campaigns ─────────────────────────────────────────────────────────

function CampaignsTab({ campaigns, onOpenModal }) {
  return (
    <div className="bg-surface-container-lowest rounded-[20px] shadow-[0_12px_40px_rgba(27,42,94,0.10)] overflow-hidden border border-primary/5">
      <div className="p-8 border-b border-surface-container flex justify-between items-center bg-white">
        <div>
          <h2 className="font-['Bricolage_Grotesque'] text-lg font-bold text-primary">Active Campaigns</h2>
          <p className="text-xs text-primary/40 mt-1 font-medium">Broadcasts and automated sequences.</p>
        </div>
        <button 
          onClick={onOpenModal}
          className="bg-[#1DB887] text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-[#15966c] transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">send</span>
          New Campaign
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-low">
              <th className="px-8 py-5 text-[11px] font-black text-primary/40 uppercase tracking-widest">Campaign Name</th>
              <th className="px-8 py-5 text-[11px] font-black text-primary/40 uppercase tracking-widest">Template</th>
              <th className="px-8 py-5 text-[11px] font-black text-primary/40 uppercase tracking-widest">Audience</th>
              <th className="px-8 py-5 text-[11px] font-black text-primary/40 uppercase tracking-widest">Status</th>
              <th className="px-8 py-5 text-[11px] font-black text-primary/40 uppercase tracking-widest text-right">Scheduled</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container-low">
            {campaigns.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-16">
                    <div className="flex flex-col items-center justify-center text-primary/40">
                      <span className="material-symbols-outlined text-[48px] mb-4 opacity-50">campaign</span>
                      <h3 className="font-['Bricolage_Grotesque'] text-lg font-bold text-primary mb-1">No Campaigns Sent</h3>
                      <p className="text-sm">You haven't sent any email campaigns yet.</p>
                    </div>
                  </td>
                </tr>
            ) : campaigns.map((c) => (
              <tr key={c._id} className="hover:bg-surface transition-colors">
                <td className="px-8 py-6 font-bold text-primary">{c.name}</td>
                <td className="px-8 py-6 text-primary/60 text-sm font-medium">{c.templateId?.name || 'Unknown'}</td>
                <td className="px-8 py-6">
                  <span className="px-2 py-1 bg-surface-container rounded text-[10px] font-bold text-primary capitalize">{c.targetAudience?.replace('_', ' ')}</span>
                </td>
                <td className="px-8 py-6">
                  <StatusBadge status={c.status} />
                </td>
                <td className="px-8 py-6 text-right text-xs text-primary/60 font-medium">
                  {new Date(c.scheduledAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Tab 3: System Logs ───────────────────────────────────────────────────────

function LogsTab({ logs }) {
  return (
    <div className="bg-surface-container-lowest rounded-[20px] shadow-[0_12px_40px_rgba(27,42,94,0.10)] overflow-hidden border border-primary/5">
      <div className="p-8 border-b border-surface-container bg-white">
        <h2 className="font-['Bricolage_Grotesque'] text-lg font-bold text-primary">Delivery Logs</h2>
        <p className="text-xs text-primary/40 mt-1 font-medium">Real-time status of all dispatched emails.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-low">
              <th className="px-8 py-5 text-[11px] font-black text-primary/40 uppercase tracking-widest">Status</th>
              <th className="px-8 py-5 text-[11px] font-black text-primary/40 uppercase tracking-widest">Subject</th>
              <th className="px-8 py-5 text-[11px] font-black text-primary/40 uppercase tracking-widest">Recipient</th>
              <th className="px-8 py-5 text-[11px] font-black text-primary/40 uppercase tracking-widest text-right">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-container-low">
             {logs.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-16">
                    <div className="flex flex-col items-center justify-center text-primary/40">
                      <span className="material-symbols-outlined text-[48px] mb-4 opacity-50">list_alt</span>
                      <h3 className="font-['Bricolage_Grotesque'] text-lg font-bold text-primary mb-1">No Delivery Logs</h3>
                      <p className="text-sm">Logs will appear here once you send an email campaign.</p>
                    </div>
                  </td>
                </tr>
            ) : logs.map((l) => (
              <tr key={l._id} className="hover:bg-surface transition-colors">
                <td className="px-8 py-4">
                  <StatusBadge status={l.status} />
                </td>
                <td className="px-8 py-4">
                  <p className="text-sm font-bold text-primary mb-0.5 truncate max-w-[300px]">{l.subject || 'No Subject'}</p>
                </td>
                <td className="px-8 py-4 text-xs font-mono text-primary/60">{l.recipientEmail || l.recipientId}</td>
                <td className="px-8 py-4 text-right">
                  <p className="text-xs font-bold text-primary">{new Date(l.createdAt).toLocaleDateString()}</p>
                  <p className="text-[10px] text-primary/40 mt-0.5">{new Date(l.createdAt).toLocaleTimeString()}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Tab 4: Send Email ────────────────────────────────────────────────────────

function SendEmailTab({ templates }) {
  const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
  const [recipientType, setRecipientType] = useState('all');
  const [singleEmail, setSingleEmail] = useState('');
  const [selectedTemplateId, setSelectedTemplateId] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [sendLoading, setSendLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const bodyRef = React.useRef(null);

  // Auto-dismiss toast
  React.useEffect(() => {
    if (toast.show) {
      const t = setTimeout(() => setToast({ ...toast, show: false }), 3000);
      return () => clearTimeout(t);
    }
  }, [toast.show]);

  const handleTemplateSelect = (id) => {
    setSelectedTemplateId(id);
    const tpl = templates.find((t) => t._id === id);
    if (tpl) {
      setSubject(tpl.subject || '');
      setBody(tpl.bodyHtml || tpl.body || '');
    }
  };

  const insertVariable = (varName) => {
    if (bodyRef.current) {
      const el = bodyRef.current;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const newBody = body.substring(0, start) + varName + body.substring(end);
      setBody(newBody);
      setTimeout(() => {
        el.selectionStart = el.selectionEnd = start + varName.length;
        el.focus();
      }, 0);
    }
  };

  const handleSend = async () => {
    if (!subject || !body) { setToast({ show: true, message: 'Subject and body are required', type: 'error' }); return; }
    if (recipientType === 'single' && !singleEmail) { setToast({ show: true, message: 'Please enter a recipient email', type: 'error' }); return; }
    setSendLoading(true);
    try {
      const token = localStorage.getItem('token');
      const endpoint = recipientType === 'single'
        ? `${BASE_URL}/emails/direct-send`
        : `${BASE_URL}/emails/direct-broadcast`;
      const payload = recipientType === 'single'
        ? { to: singleEmail, subject, body }
        : { recipientType, subject, body };
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setToast({ show: true, message: 'Email sent successfully!', type: 'success' });
        setSubject(''); setBody(''); setSingleEmail(''); setSelectedTemplateId('');
      } else {
        setToast({ show: true, message: 'Failed to send. Backend not connected yet.', type: 'error' });
      }
    } catch {
      setToast({ show: true, message: 'Backend email endpoint not available yet.', type: 'error' });
    } finally {
      setSendLoading(false);
    }
  };

  const recipientOptions = [
    { id: 'all', icon: 'group', label: 'All Users', desc: 'Send to every user in the database' },
    { id: 'approved', icon: 'verified', label: 'Approved Businesses', desc: 'Only approved business owners' },
    { id: 'single', icon: 'person', label: 'Single Email', desc: 'Send to a specific email address' },
  ];

  const variableChips = ['{{name}}', '{{business_name}}', '{{email}}'];

  return (
    <div className="space-y-6">
      {/* Recipient Type */}
      <div>
        <label className="block text-[11px] font-black text-primary/40 uppercase tracking-widest mb-3">Recipient Type</label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {recipientOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setRecipientType(opt.id)}
              className={`text-left p-4 rounded-[10px] border-[1.5px] transition-all cursor-pointer ${
                recipientType === opt.id
                  ? 'border-[#1DB887] bg-[#E1F5EE]'
                  : 'border-[#1B2A5E]/10 bg-white hover:border-[#1DB887]/40'
              }`}
            >
              <span className={`material-symbols-outlined text-[22px] mb-2 ${
                recipientType === opt.id ? 'text-[#1DB887]' : 'text-primary/40'
              }`}>{opt.icon}</span>
              <p className="text-sm font-bold text-primary">{opt.label}</p>
              <p className="text-[11px] text-primary/50 mt-0.5">{opt.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Single email input */}
      {recipientType === 'single' && (
        <div>
          <label className="block text-[13px] font-medium text-[#1B2A5E] font-['Inter'] mb-1.5">Recipient Email</label>
          <input
            type="email"
            value={singleEmail}
            onChange={(e) => setSingleEmail(e.target.value)}
            placeholder="user@example.com"
            className="w-full px-4 py-3 bg-white rounded-lg border-[1.5px] border-[#1B2A5E]/15 font-['Inter'] text-[15px] text-[#1B2A5E] outline-none focus:border-[#1DB887] focus:shadow-[0_0_0_3px_rgba(29,184,135,0.12)] transition-all"
          />
        </div>
      )}

      {/* Template selector */}
      <div>
        <label className="block text-[13px] font-medium text-[#1B2A5E] font-['Inter'] mb-1.5">Select Template</label>
        <select
          value={selectedTemplateId}
          onChange={(e) => handleTemplateSelect(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border-[1.5px] border-[#1B2A5E]/15 bg-white font-['Inter'] text-[15px] text-[#1B2A5E] outline-none focus:border-[#1DB887] transition-all"
        >
          <option value="">-- No template (write custom) --</option>
          {templates.map((tpl) => (
            <option key={tpl._id} value={tpl._id}>{tpl.name}</option>
          ))}
        </select>
      </div>

      {/* Subject */}
      <div>
        <label className="block text-[13px] font-medium text-[#1B2A5E] font-['Inter'] mb-1.5">Subject Line</label>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Enter email subject..."
          className="w-full px-4 py-3 bg-white rounded-lg border-[1.5px] border-[#1B2A5E]/15 font-['Inter'] text-[15px] text-[#1B2A5E] outline-none focus:border-[#1DB887] focus:shadow-[0_0_0_3px_rgba(29,184,135,0.12)] transition-all"
        />
      </div>

      {/* Body */}
      <div>
        <label className="block text-[13px] font-medium text-[#1B2A5E] font-['Inter'] mb-1.5">Email Body</label>
        <textarea
          ref={bodyRef}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write your email content here..."
          rows={8}
          className="w-full px-4 py-3 bg-white rounded-lg border-[1.5px] border-[#1B2A5E]/15 font-['Inter'] text-[14px] text-[#1B2A5E] outline-none focus:border-[#1DB887] focus:shadow-[0_0_0_3px_rgba(29,184,135,0.12)] transition-all resize-y"
        />
        {/* Variable chips */}
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span className="text-[10px] text-primary/30 font-bold uppercase tracking-wider">Variables:</span>
          {variableChips.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => insertVariable(v)}
              className="px-2 py-0.5 bg-[#F4F6FB] border border-[#1B2A5E]/10 rounded text-[11px] font-mono text-[#1B2A5E]/60 hover:bg-[#1DB887]/10 hover:text-[#1DB887] hover:border-[#1DB887]/30 transition-colors cursor-pointer"
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setShowPreview(true)}
          className="flex-1 py-3 border-[1.5px] border-[#1B2A5E] text-[#1B2A5E] font-['Bricolage_Grotesque'] font-semibold text-[14px] rounded-lg hover:bg-[#F4F6FB] transition-all"
        >
          Preview Email
        </button>
        <button
          type="button"
          disabled={sendLoading}
          onClick={handleSend}
          className={`flex-1 py-3 text-white font-['Bricolage_Grotesque'] font-bold text-[16px] rounded-lg transition-all flex items-center justify-center gap-2 ${
            sendLoading ? 'bg-[#17A077] cursor-not-allowed' : 'bg-[#1DB887] hover:bg-[#17A077]'
          }`}
        >
          {sendLoading ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
              Sending...
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-[18px]">send</span>
              Send Email
            </>
          )}
        </button>
      </div>

      {/* Preview Modal */}
      {showPreview && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) setShowPreview(false); }}
        >
          <div className="bg-white rounded-[20px] shadow-2xl max-w-[600px] w-full p-10 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-['Bricolage_Grotesque'] text-lg font-bold text-primary">Email Preview</h3>
              <button
                onClick={() => setShowPreview(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-primary/40 hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <div className="border border-primary/10 rounded-xl p-6">
              <p className="text-xs text-primary/40 font-bold uppercase tracking-wider mb-1">Subject</p>
              <h4 className="text-lg font-bold text-primary mb-6">{subject || '(No subject)'}</h4>
              <div className="border-t border-primary/5 pt-4 text-sm text-primary/80 font-['Inter'] leading-relaxed whitespace-pre-wrap">
                {body || '(No body content)'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast.show && (
        <div
          className={`fixed bottom-6 right-6 z-[9999] px-5 py-3.5 rounded-[10px] text-white text-[14px] font-['Inter'] font-medium shadow-2xl transition-all animate-in slide-in-from-bottom-4 duration-300 ${
            toast.type === 'success' ? 'bg-[#1DB887]' : 'bg-[#E24B4A]'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">
              {toast.type === 'success' ? 'check_circle' : 'error'}
            </span>
            {toast.message}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Emailing() {
  const [activeTab, setActiveTab] = useState('templates');
  const navigate = useNavigate();

  const [templates, setTemplates] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [campaignForm, setCampaignForm] = useState({ name: '', templateId: '', targetAudience: 'all' });

  const fetchAll = async () => {
    try {
      setLoading(true);
      const [tData, cData, lData] = await Promise.all([
        getEmailTemplates().catch(() => []),
        getEmailCampaigns().catch(() => []),
        getEmailLogs().catch(() => [])
      ]);
      setTemplates(tData || []);
      setCampaigns(cData || []);
      setLogs(lData || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  // Handle Escape Key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isModalOpen && !sending) {
        setIsModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, sending]);

  return (
    <div className="p-8 min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="font-['Bricolage_Grotesque'] text-2xl font-black text-primary tracking-tight">Email Operations</h2>
          <p className="text-sm text-primary/50 mt-1">Manage transactional templates, broadcast campaigns, and delivery logs.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={fetchAll} className="flex items-center gap-2 px-4 py-2 border border-primary/10 hover:bg-surface-container text-primary/60 rounded-xl text-sm font-bold transition-all">
            <span className="material-symbols-outlined text-[18px]">refresh</span>
            Refresh
          </button>
          <button
            onClick={() => navigate('/admin/commandcentre/emailing/create-template')}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#1DB887] hover:bg-[#18a67a] text-white rounded-xl text-sm font-bold shadow-lg shadow-[#1DB887]/20 transition-all active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            New Template
          </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex gap-2 mb-8 border-b border-primary/5 pb-0">
        {[
          { id: 'templates', label: 'Templates', icon: 'design_services' },
          { id: 'campaigns', label: 'Campaigns', icon: 'campaign' },
          { id: 'logs', label: 'Delivery Logs', icon: 'list_alt' },
          { id: 'send', label: 'Send Email', icon: 'forward_to_inbox' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 border-b-2 font-bold text-sm transition-all ${
              activeTab === tab.id
                ? 'border-[#1DB887] text-[#1DB887]'
                : 'border-transparent text-primary/40 hover:text-primary hover:bg-primary/5 rounded-t-xl'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      {loading ? (
        <div className="py-12 text-center text-primary/50 font-bold flex flex-col items-center justify-center">
          <span className="material-symbols-outlined animate-spin text-[32px] mb-4">refresh</span>
          Loading Data...
        </div>
      ) : (
        <>
          {activeTab === 'templates' && <TemplatesTab templates={templates} fetchTemplates={fetchAll} />}
          {activeTab === 'campaigns' && <CampaignsTab campaigns={campaigns} onOpenModal={() => setIsModalOpen(true)} />}
          {activeTab === 'logs' && <LogsTab logs={logs} />}
          {activeTab === 'send' && <SendEmailTab templates={templates} />}
        </>
      )}

      {/* Send Campaign Modal */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget && !sending) setIsModalOpen(false);
          }}
        >
          <div className="bg-white rounded-[24px] shadow-2xl max-w-md w-full p-8 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-['Bricolage_Grotesque'] text-xl font-bold text-primary">Send Campaign</h3>
              <button 
                onClick={() => !sending && setIsModalOpen(false)}
                disabled={sending}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-primary/40 hover:text-primary transition-colors disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-primary/60 uppercase tracking-wider mb-2">Campaign Name</label>
                <input 
                  type="text" 
                  value={campaignForm.name}
                  onChange={(e) => setCampaignForm({...campaignForm, name: e.target.value})}
                  placeholder="e.g. Summer Newsletter"
                  className="w-full px-4 py-3 rounded-xl border border-primary/10 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#1DB887] outline-none transition-all font-medium text-primary text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-primary/60 uppercase tracking-wider mb-2">Select Template</label>
                <select 
                  value={campaignForm.templateId}
                  onChange={(e) => setCampaignForm({...campaignForm, templateId: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-primary/10 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#1DB887] outline-none transition-all font-medium text-primary text-sm"
                >
                  <option value="">-- Choose a template --</option>
                  {templates.filter(t => ['published', 'active'].includes(t.status?.toLowerCase())).length === 0 ? (
                    <option value="" disabled>No published templates available.</option>
                  ) : (
                    templates.filter(t => ['published', 'active'].includes(t.status?.toLowerCase())).map(t => (
                      <option key={t._id} value={t._id}>{t.name}</option>
                    ))
                  )}
                </select>
                {templates.filter(t => ['published', 'active'].includes(t.status?.toLowerCase())).length === 0 && (
                  <p className="text-xs text-amber-600 mt-2 font-medium">
                    Please create and publish a template first before sending a campaign.
                  </p>
                )}
              </div>
              <div>
                <label className="block text-xs font-bold text-primary/60 uppercase tracking-wider mb-2">Target Audience</label>
                <select 
                  value={campaignForm.targetAudience}
                  onChange={(e) => setCampaignForm({...campaignForm, targetAudience: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-primary/10 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-[#1DB887] outline-none transition-all font-medium text-primary text-sm"
                >
                  <option value="all">All Users</option>
                  <option value="approved_businesses">Approved Business Owners Only</option>
                  <option value="pending_businesses">Pending Businesses</option>
                </select>
              </div>
              <button
                disabled={sending || !campaignForm.name || !campaignForm.templateId}
                onClick={async () => {
                  try {
                    setSending(true);
                    await sendEmailCampaign(campaignForm);
                    setIsModalOpen(false);
                    setCampaignForm({ name: '', templateId: '', targetAudience: 'all' });
                    fetchAll(); // refresh data
                  } catch(e) {
                    console.error(e);
                    alert(e.message || "Failed to send campaign");
                  } finally {
                    setSending(false);
                  }
                }}
                className="w-full bg-[#1DB887] hover:bg-[#15966c] text-white py-4 rounded-xl font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
              >
                {sending ? <span className="material-symbols-outlined animate-spin text-[18px]">refresh</span> : <span className="material-symbols-outlined text-[18px]">send</span>}
                {sending ? 'Sending...' : 'Dispatch Campaign'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

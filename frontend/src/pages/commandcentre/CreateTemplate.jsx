import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getEmailTemplates, createEmailTemplate, updateEmailTemplate } from '../../api/emailApi';

const AVAILABLE_VARIABLES = [
  { tag: '{{name}}', desc: "User's full name" },
  { tag: '{{business_name}}', desc: 'Business entity name' },
  { tag: '{{email}}', desc: 'Recipient email' },
  { tag: '{{plan}}', desc: 'Subscription plan' },
];

export default function CreateTemplate() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');
  const isEditMode = Boolean(editId);

  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('marketing');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditMode);

  useEffect(() => {
    if (isEditMode) {
      const fetchTemplate = async () => {
        try {
          const templates = await getEmailTemplates();
          const tpl = templates.find(t => t._id === editId);
          if (tpl) {
            setName(tpl.name || '');
            setSubject(tpl.subject || '');
            setBody(tpl.bodyHtml || '');
            setCategory(tpl.category || 'marketing');
          }
        } catch (err) {
          console.error(err);
        } finally {
          setFetching(false);
        }
      };
      fetchTemplate();
    }
  }, [editId, isEditMode]);

  // Live preview with variables replaced by example values
  const previewBody = useMemo(() => {
    return body
      .replace(/{{name}}/g, 'John Doe')
      .replace(/{{business_name}}/g, 'Sharma Chai Stall')
      .replace(/{{email}}/g, 'john@example.com')
      .replace(/{{plan}}/g, 'Premium');
  }, [body]);

  const previewSubject = useMemo(() => {
    return subject
      .replace(/{{name}}/g, 'John Doe')
      .replace(/{{business_name}}/g, 'Sharma Chai Stall')
      .replace(/{{email}}/g, 'john@example.com')
      .replace(/{{plan}}/g, 'Premium');
  }, [subject]);

  const insertVariable = (tag) => {
    setBody((prev) => prev + tag);
  };

  const handleSave = async (status) => {
    if (!name || !subject || !body) {
        alert("Name, Subject, and Body are required.");
        return;
    }
    setLoading(true);
    try {
      const payload = { name, subject, bodyHtml: body, category, status };
      if (isEditMode) {
        await updateEmailTemplate(editId, payload);
      } else {
        await createEmailTemplate(payload);
      }
      navigate('/admin/commandcentre/emailing');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to save template");
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
      return <div className="p-8 text-center text-primary/50 font-bold">Loading Template...</div>;
  }

  return (
    <div className="p-8 min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="font-['Bricolage_Grotesque'] text-2xl font-black text-primary tracking-tight">
            {isEditMode ? 'Edit Template' : 'Create Template'}
          </h2>
          <p className="text-sm text-primary/50 mt-1">Design and configure an email template.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/admin/commandcentre/emailing')}
            className="px-5 py-2.5 bg-surface-container border border-primary/5 hover:bg-primary/5 text-primary rounded-xl text-sm font-bold transition-all"
          >
            Cancel
          </button>
          <button
            disabled={loading}
            onClick={() => handleSave('draft')}
            className="px-5 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-sm font-bold transition-all disabled:opacity-50"
          >
            Save Draft
          </button>
          <button
            disabled={loading}
            onClick={() => handleSave('published')}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#1DB887] hover:bg-[#18a67a] text-white rounded-xl text-sm font-bold shadow-lg shadow-[#1DB887]/20 transition-all active:scale-95 disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[18px]">publish</span>
            {loading ? 'Saving...' : (isEditMode ? 'Update Template' : 'Publish Template')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Editor */}
        <div className="bg-surface-container-lowest rounded-[24px] border border-primary/5 shadow-[0_12px_40px_rgba(27,42,94,0.06)] overflow-hidden flex flex-col h-[calc(100vh-200px)]">
          <div className="p-6 border-b border-primary/5 bg-slate-50/50">
            <h3 className="font-['Bricolage_Grotesque'] text-lg font-bold text-primary mb-6">Template Configuration</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-black uppercase tracking-widest text-primary/40 mb-1.5">Template Internal Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Welcome Email V2"
                  className="w-full bg-white border border-primary/10 rounded-xl px-4 py-2.5 text-sm font-bold text-primary focus:border-[#1DB887] focus:ring-1 focus:ring-[#1DB887] outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase tracking-widest text-primary/40 mb-1.5">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-white border border-primary/10 rounded-xl px-4 py-2.5 text-sm font-bold text-primary focus:border-[#1DB887] focus:ring-1 focus:ring-[#1DB887] outline-none transition-all"
                >
                  <option value="marketing">Marketing</option>
                  <option value="transactional">Transactional</option>
                  <option value="system">System</option>
                  <option value="notification">Notification</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-black uppercase tracking-widest text-primary/40 mb-1.5">Email Subject line</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., Welcome to LocalBoost, {{name}}!"
                  className="w-full bg-white border border-primary/10 rounded-xl px-4 py-2.5 text-sm font-bold text-primary focus:border-[#1DB887] focus:ring-1 focus:ring-[#1DB887] outline-none transition-all"
                />
              </div>
            </div>
          </div>

          <div className="flex-1 p-6 flex flex-col min-h-0 bg-white">
            <div className="flex items-center justify-between mb-3">
              <label className="block text-[11px] font-black uppercase tracking-widest text-primary/40">HTML Content</label>
              
              {/* Variables Dropdown */}
              <div className="relative group">
                <button className="flex items-center gap-1 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-[10px] font-black uppercase tracking-wider hover:bg-blue-100 transition-colors">
                  <span className="material-symbols-outlined text-[14px]">data_object</span>
                  Insert Variable
                </button>
                <div className="absolute right-0 top-full mt-1 w-64 bg-white border border-primary/5 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 py-2">
                  {AVAILABLE_VARIABLES.map((v) => (
                    <button
                      key={v.tag}
                      onClick={() => insertVariable(v.tag)}
                      className="w-full text-left px-4 py-2 hover:bg-surface-container flex flex-col transition-colors"
                    >
                      <span className="text-xs font-mono font-bold text-blue-600">{v.tag}</span>
                      <span className="text-[10px] text-primary/40 mt-0.5">{v.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your HTML email content here..."
              className="flex-1 w-full bg-surface-container-lowest border border-primary/10 rounded-xl p-4 text-sm font-mono text-primary/70 focus:border-[#1DB887] focus:ring-1 focus:ring-[#1DB887] outline-none transition-all resize-none"
            />
          </div>
        </div>

        {/* Right: Live Preview */}
        <div className="bg-surface-container-lowest rounded-[24px] border border-primary/5 shadow-[0_20px_60px_rgba(27,42,94,0.08)] overflow-hidden flex flex-col h-[calc(100vh-200px)]">
          <div className="px-6 py-5 border-b border-primary/5 bg-slate-50/50">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-['Bricolage_Grotesque'] text-sm font-bold text-primary">Live Preview</h4>
              <span className="text-[10px] font-black uppercase tracking-widest text-primary/30 flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">preview</span>
                Simulated Data
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex gap-3 text-xs">
                <span className="text-primary/40 font-bold w-12 shrink-0">From:</span>
                <span className="text-primary font-medium">LocalBoost &lt;noreply@localboost.app&gt;</span>
              </div>
              <div className="flex gap-3 text-xs">
                <span className="text-primary/40 font-bold w-12 shrink-0">To:</span>
                <span className="text-primary font-medium">john@example.com</span>
              </div>
              <div className="flex gap-3 text-xs">
                <span className="text-primary/40 font-bold w-12 shrink-0">Subject:</span>
                <span className="text-primary font-bold">{previewSubject || 'No Subject'}</span>
              </div>
            </div>
          </div>
          
          <div className="flex-1 p-8 overflow-y-auto bg-white">
            <div className="max-w-xl mx-auto border border-primary/5 rounded-2xl shadow-sm overflow-hidden bg-white">
              {/* Dummy Email Client Header */}
              <div className="h-6 bg-slate-100 border-b border-primary/5 flex items-center gap-1.5 px-3">
                <div className="w-2 h-2 rounded-full bg-red-400"></div>
                <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                <div className="w-2 h-2 rounded-full bg-green-400"></div>
              </div>
              
              <div 
                className="p-8 prose prose-sm max-w-none text-slate-700"
                dangerouslySetInnerHTML={{ __html: previewBody || '<p class="text-slate-400 italic">Body preview will appear here...</p>' }}
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

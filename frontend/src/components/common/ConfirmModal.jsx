import React, { useEffect } from 'react';

export default function ConfirmModal({ 
  isOpen, 
  title, 
  message, 
  onConfirm, 
  onCancel, 
  confirmText = "Confirm", 
  cancelText = "Cancel",
  isDanger = false 
}) {
  
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/20 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-[24px] shadow-[0_24px_60px_rgba(27,42,94,0.12)] w-full max-w-md overflow-hidden border border-primary/5 animate-in zoom-in-95 duration-200"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="p-8">
          <div className="flex items-center gap-4 mb-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${isDanger ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
              <span className="material-symbols-outlined text-[24px]">
                {isDanger ? 'warning' : 'help'}
              </span>
            </div>
            <h3 id="modal-title" className="font-['Bricolage_Grotesque'] text-xl font-bold text-primary leading-tight">
              {title}
            </h3>
          </div>
          <p className="text-sm text-primary/60 leading-relaxed font-medium mb-8">
            {message}
          </p>
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={onCancel}
              className="px-5 py-2.5 rounded-xl font-bold text-sm text-primary/60 hover:text-primary hover:bg-surface-container transition-all"
            >
              {cancelText}
            </button>
            <button
              onClick={() => {
                onConfirm();
              }}
              className={`px-6 py-2.5 rounded-xl font-bold text-sm text-white shadow-md transition-all active:scale-95 flex items-center gap-2 ${
                isDanger 
                  ? 'bg-red-500 hover:bg-red-600 shadow-red-500/20' 
                  : 'bg-[#1DB887] hover:bg-[#18a67a] shadow-[#1DB887]/20'
              }`}
            >
              {isDanger && <span className="material-symbols-outlined text-[16px]">delete</span>}
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';

export default function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-7 bg-[var(--slate-900)] dark:bg-[#1e293b] dark:border dark:border-[var(--border-light)] text-white rounded-[var(--radius-md)] py-3 px-4 flex items-center gap-3 shadow-[0_10px_25px_-5px_rgba(0,0,0,0.25)] z-[100] animate-[toastSlideUp_0.25s_cubic-bezier(0.16,1,0.3,1)] max-w-[440px]">
      <div className="text-[#10b981] shrink-0 flex items-center">
        <CheckCircle2 size={18} />
      </div>
      <div className="text-[13px] font-medium text-[#f8fafc] leading-[1.4] flex-1">{message}</div>
      <button
        className="text-[var(--slate-400)] p-1 rounded-[4px] hover:text-white transition-colors cursor-pointer"
        onClick={onClose}
      >
        <X size={14} />
      </button>
    </div>
  );
}

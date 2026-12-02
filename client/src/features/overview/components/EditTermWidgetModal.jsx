import React, { useState, useEffect } from 'react';
import { X, Check, Calendar, Sliders } from 'lucide-react';

export default function EditTermWidgetModal({ isOpen, onClose, widgetData, onSaveWidget }) {
  const [title, setTitle] = useState('');
  const [meta, setMeta] = useState('');
  const [dates, setDates] = useState('');
  const [percentage, setPercentage] = useState(37.5);

  useEffect(() => {
    if (widgetData) {
      setTitle(widgetData.title || 'A little progress, every day.');
      setMeta(widgetData.meta || 'Fall term 2026 Week 6 of 16');
      setDates(widgetData.dates || '31 Aug – 18 Dec');
      setPercentage(widgetData.percentage ?? 37.5);
    }
  }, [widgetData]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveWidget({
      title,
      meta,
      dates,
      percentage: Number(percentage)
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-[rgba(15,23,42,0.65)] backdrop-blur-[4px] flex items-center justify-center p-4 z-[9999] animate-[fadeIn_0.15s_ease-out]"
      onClick={onClose}
    >
      <div
        className="bg-[var(--bg-surface)] rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)] w-full max-w-[520px] max-h-[90vh] overflow-y-auto border border-[var(--border-light)] animate-[scaleIn_0.2s_cubic-bezier(0.16,1,0.3,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between pt-5 px-[22px] pb-4 border-b border-[var(--border-light)]">
          <div className="flex items-center gap-3">
            <div className="w-[38px] h-[38px] rounded-[var(--radius-md)] bg-[var(--primary-50)] text-[var(--primary-600)] flex items-center justify-center shrink-0">
              <Calendar size={18} />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[17px] font-bold text-[var(--slate-900)]">Customize Term Progress Widget</h2>
              <p className="text-[12px] text-[var(--slate-500)] mt-[2px]">Modify sidebar motivation quote and term calendar progression.</p>
            </div>
          </div>
          <button
            className="p-1.5 rounded-[var(--radius-sm)] text-[var(--slate-400)] transition-all duration-150 ease-in-out hover:bg-[var(--slate-100)] hover:text-[var(--slate-800)]"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="py-5 px-[22px] flex flex-col gap-[14px]">
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-[var(--slate-700)]">Motivational Headline</label>
            <input
              type="text"
              className="text-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. A little progress, every day."
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-[var(--slate-700)]">Term Week Progression</label>
            <input
              type="text"
              className="text-input"
              value={meta}
              onChange={(e) => setMeta(e.target.value)}
              placeholder="e.g. Fall term 2026 Week 6 of 16"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Date Span Label</label>
              <input
                type="text"
                className="text-input"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                placeholder="e.g. 31 Aug – 18 Dec"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Progress Bar (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                className="text-input"
                value={percentage}
                onChange={(e) => setPercentage(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-[10px] py-4 px-[22px] border-t border-[var(--border-light)] bg-[var(--slate-50)]">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Check size={16} />
              <span>Update Widget</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

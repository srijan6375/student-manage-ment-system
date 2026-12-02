import React, { useState, useEffect } from 'react';
import { X, Check, TrendingUp } from 'lucide-react';

export default function EditTrendModal({ isOpen, onClose, student, onSaveTrend }) {
  const [trendData, setTrendData] = useState([]);

  useEffect(() => {
    if (student?.trend) {
      setTrendData([...student.trend]);
    }
  }, [student]);

  if (!isOpen || !student) return null;

  const handleScoreChange = (idx, newScore) => {
    setTrendData(prev => {
      const copy = [...prev];
      copy[idx] = { ...copy[idx], score: Number(newScore) };
      return copy;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveTrend(trendData);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 bg-[rgba(15,23,42,0.65)] backdrop-blur-[4px] flex items-center justify-center p-4 z-[9999] animate-[fadeIn_0.15s_ease-out]"
      onClick={onClose}
    >
      <div
        className="bg-[var(--bg-surface)] rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)] w-full max-w-[520px] max-h-[90vh] overflow-y-auto border border-[var(--border-light)] animate-[scaleIn_0.2s_cubic-bezier(0.16,1,0.3,1)] transition-[background-color,border-color,color,box-shadow] duration-400"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between pt-5 px-[22px] pb-4 border-b border-[var(--border-light)]">
          <div className="flex items-center gap-3">
            <div className="w-[38px] h-[38px] rounded-[var(--radius-md)] bg-[var(--primary-50)] text-[var(--primary-600)] flex items-center justify-center shrink-0">
              <TrendingUp size={18} />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[17px] font-bold text-[var(--slate-900)]">
                Edit Performance Trend Points
              </h2>
              <p className="text-[12px] text-[var(--slate-500)] mt-[2px]">
                Update weekly score trajectory data for {student.name}
              </p>
            </div>
          </div>
          <button
            className="p-1.5 rounded-[var(--radius-sm)] text-[var(--slate-400)] transition-all duration-150 ease-in-out hover:bg-[var(--slate-100)]! hover:text-[var(--slate-800)]"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="py-5 px-[22px] flex flex-col gap-[14px]">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-[10px]">
            {trendData.map((pt, idx) => (
              <div key={idx} className="flex flex-col gap-1.5">
                <label className="text-[12px] font-semibold text-[var(--slate-700)]">{pt.date}</label>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    className="text-input"
                    value={pt.score}
                    onChange={(e) => handleScoreChange(idx, e.target.value)}
                    required
                  />
                  <span className="text-[12px] text-[var(--slate-400)]">%</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-end gap-[10px] py-4 px-[22px] border-t border-[var(--border-light)] bg-[var(--slate-50)]">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Check size={16} />
              <span>Update Chart</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

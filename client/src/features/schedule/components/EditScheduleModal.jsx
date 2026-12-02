import React, { useState, useEffect } from 'react';
import { X, Check, Clock, Calendar } from 'lucide-react';

export default function EditScheduleModal({ isOpen, onClose, blockData, onSaveBlock }) {
  const [subject, setSubject] = useState('');
  const [room, setRoom] = useState('Room 204');
  const [periodLabel, setPeriodLabel] = useState('');

  useEffect(() => {
    if (blockData) {
      setSubject(blockData.subject || '');
      setRoom(blockData.room || 'Room 204');
      setPeriodLabel(blockData.period || '');
    }
  }, [blockData]);

  if (!isOpen || !blockData) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveBlock({
      ...blockData,
      subject: subject.trim(),
      room: room.trim(),
      period: periodLabel.trim() || blockData.period
    });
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
              <Calendar size={18} />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[17px] font-bold text-[var(--slate-900)]">
                Edit Timetable Period
              </h2>
              <p className="text-[12px] text-[var(--slate-500)] mt-[2px]">
                {blockData.day} · {blockData.period}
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
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-[var(--slate-700)]">Period / Time Slot *</label>
            <input
              type="text"
              className="text-input"
              value={periodLabel}
              onChange={(e) => setPeriodLabel(e.target.value)}
              placeholder="e.g. Period 1 (08:30 - 09:30)"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-[var(--slate-700)]">Subject & Section *</label>
            <input
              type="text"
              className="text-input"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Mathematics (10-A) or Physics Lab"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-[var(--slate-700)]">Assigned Room / Lab *</label>
            <input
              type="text"
              className="text-input"
              value={room}
              onChange={(e) => setRoom(e.target.value)}
              placeholder="e.g. Room 204 or Lab 3"
              required
            />
          </div>

          <div className="flex items-center justify-end gap-[10px] py-4 px-[22px] border-t border-[var(--border-light)] bg-[var(--slate-50)]">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Check size={16} />
              <span>Update Period</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

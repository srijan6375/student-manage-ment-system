import React, { useState, useEffect } from 'react';
import { X, Plus, Bell, Check, Pencil } from 'lucide-react';

export default function EditAnnouncementModal({
  isOpen,
  onClose,
  onAddAnnouncement,
  onSaveAnnouncement,
  announcementToEdit = null
}) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('Academic Office');
  const [date, setDate] = useState('Today');

  const isEditing = Boolean(announcementToEdit);

  useEffect(() => {
    if (announcementToEdit) {
      setTitle(announcementToEdit.title || '');
      setAuthor(announcementToEdit.author || 'Academic Office');
      setDate(announcementToEdit.date || 'Today');
    } else {
      setTitle('');
      setAuthor('Academic Office');
      setDate('Today');
    }
  }, [announcementToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (isEditing && onSaveAnnouncement) {
      onSaveAnnouncement({
        ...announcementToEdit,
        title: title.trim(),
        author,
        date: date.trim()
      });
    } else if (onAddAnnouncement) {
      onAddAnnouncement({
        id: `ann-${Date.now()}`,
        title: title.trim(),
        author,
        date: date.trim()
      });
    }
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
              {isEditing ? <Pencil size={18} /> : <Bell size={18} />}
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[17px] font-bold text-[var(--slate-900)]">
                {isEditing ? 'Edit Announcement Notice' : 'Publish New Announcement'}
              </h2>
              <p className="text-[12px] text-[var(--slate-500)] mt-[2px]">
                {isEditing
                  ? 'Update announcement wording, issuing department, or milestone date.'
                  : 'Post milestone, faculty briefing, or academic notice.'}
              </p>
            </div>
          </div>
          <button
            className="p-1.5 rounded-[var(--radius-sm)] text-[var(--slate-400)] transition-all duration-150 ease-in-out hover:bg-[var(--slate-100)] hover:text-[var(--slate-800)]"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="py-5 px-[22px] flex flex-col gap-[14px]">
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-[var(--slate-700)]">Announcement Title *</label>
            <input
              type="text"
              className="text-input"
              placeholder="e.g. Science Fair Registration Open"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Issuing Department</label>
              <select
                className="select-input"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              >
                <option value="Academic Office">Academic Office</option>
                <option value="Principal Office">Principal Office</option>
                <option value="Student Support">Student Support</option>
                <option value="Examination Board">Examination Board</option>
                <option value="Mathematics Department">Mathematics Department</option>
                <option value="Science Department">Science Department</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Date Label</label>
              <input
                type="text"
                className="text-input"
                placeholder="e.g. Oct 10, 2026 or Today"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-[10px] py-4 px-[22px] border-t border-[var(--border-light)] bg-[var(--slate-50)]">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {isEditing ? <Check size={16} /> : <Plus size={16} />}
              <span>{isEditing ? 'Save Changes' : 'Publish Notice'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

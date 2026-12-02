import React, { useState, useEffect } from 'react';
import { X, Check, Layers, Trash2 } from 'lucide-react';

export default function EditSectionModal({
  isOpen,
  onClose,
  section,
  onSaveSection,
  onDeleteSection,
  teachers
}) {
  const [formData, setFormData] = useState({
    section: '',
    classTeacher: '',
    capacity: 36,
    room: '',
    status: 'Active'
  });

  useEffect(() => {
    if (section) {
      setFormData({
        section: section.section || '',
        classTeacher: section.classTeacher || '',
        capacity: section.capacity || 36,
        room: section.room || '',
        status: section.status || 'Active'
      });
    }
  }, [section]);

  if (!isOpen || !section) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveSection({
      ...section,
      section: formData.section,
      classTeacher: formData.classTeacher,
      capacity: Number(formData.capacity),
      room: formData.room,
      status: formData.status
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
              <Layers size={18} />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[17px] font-bold text-[var(--slate-900)]">Edit Class Section</h2>
              <p className="text-[12px] text-[var(--slate-500)] mt-[2px]">Modify section parameters, assigned hall, and faculty head.</p>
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
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Section Identifier *</label>
              <input
                type="text"
                className="text-input"
                value={formData.section}
                onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Class Status</label>
              <select
                className="select-input"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="Active">Active</option>
                <option value="Archived">Archived</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-[var(--slate-700)]">Class Teacher Name *</label>
            <input
              type="text"
              list="section-teachers-list"
              className="text-input"
              value={formData.classTeacher}
              onChange={(e) => setFormData({ ...formData, classTeacher: e.target.value })}
              placeholder="Select or type custom faculty name"
              required
            />
            <datalist id="section-teachers-list">
              {teachers.map(t => (
                <option key={t.name} value={t.name}>
                  {t.name} ({t.department})
                </option>
              ))}
            </datalist>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Room / Hall *</label>
              <input
                type="text"
                className="text-input"
                value={formData.room}
                onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Max Student Capacity</label>
              <select
                className="select-input"
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
              >
                <option value="30">30 students</option>
                <option value="32">32 students</option>
                <option value="34">34 students</option>
                <option value="36">36 students</option>
                <option value="40">40 students</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-[10px] py-4 px-[22px] border-t border-[var(--border-light)] bg-[var(--slate-50)]">
            {onDeleteSection && (
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => {
                  if (window.confirm(`Delete section ${section.section}?`)) {
                    onDeleteSection(section.id);
                    onClose();
                  }
                }}
              >
                <Trash2 size={14} />
                <span>Delete</span>
              </button>
            )}
            <div className="flex-1" />
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Check size={16} />
              <span>Save Section</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

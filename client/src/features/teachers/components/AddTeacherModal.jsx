import React, { useState } from 'react';
import { X, Plus, UserPlus } from 'lucide-react';
import PhotoUploader from '../../../components/common/PhotoUploader';
import { SAMPLE_TEACHER_PHOTOS } from '../../../data/portalData';

export default function AddTeacherModal({
  isOpen,
  onClose,
  onAddTeacher,
  departments = ['Mathematics', 'Science', 'Technology', 'Humanities', 'Arts'],
  onAddDepartment
}) {
  const [formData, setFormData] = useState({
    name: '',
    role: 'Faculty Member',
    department: departments[0] || 'Mathematics',
    email: '',
    avatar: '',
    photo: '',
    assignedClass: '',
    room: '',
    phone: '',
    officeHours: ''
  });

  const [isAddingNewDept, setIsAddingNewDept] = useState(false);
  const [newDeptInput, setNewDeptInput] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;

    const initials = formData.name
      .trim()
      .split(/\s+/)
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const email = formData.email || `${formData.name.toLowerCase().replace(/\s+/g, '.')}@aster.edu`;

    onAddTeacher({
      name: formData.name.trim(),
      role: formData.role.trim(),
      department: formData.department,
      email,
      avatar: initials,
      photo: formData.photo || '',
      assignedClass: formData.assignedClass,
      room: formData.room ? formData.room.trim() : '',
      phone: formData.phone ? formData.phone.trim() : '',
      officeHours: formData.officeHours ? formData.officeHours.trim() : ''
    });

    onClose();
  };

  const handleQuickAddDept = (e) => {
    e.preventDefault();
    if (!newDeptInput.trim()) return;
    const trimmed = newDeptInput.trim();
    if (onAddDepartment) {
      onAddDepartment(trimmed);
    }
    setFormData(prev => ({ ...prev, department: trimmed }));
    setNewDeptInput('');
    setIsAddingNewDept(false);
  };

  return (
    <div
      className="fixed inset-0 bg-[rgba(15,23,42,0.65)] backdrop-blur-[4px] flex items-center justify-center p-4 z-[9999] animate-[fadeIn_0.15s_ease-out]"
      onClick={onClose}
    >
      <div
        className="bg-[var(--bg-surface)] rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)] w-full max-w-[580px] max-h-[90vh] overflow-y-auto border border-[var(--border-light)] animate-[scaleIn_0.2s_cubic-bezier(0.16,1,0.3,1)] transition-[background-color,border-color,color,box-shadow] duration-400"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between pt-5 px-[22px] pb-4 border-b border-[var(--border-light)]">
          <div className="flex items-center gap-3">
            <div className="w-[38px] h-[38px] rounded-[var(--radius-md)] bg-[var(--primary-50)] text-[var(--primary-600)] flex items-center justify-center shrink-0">
              <UserPlus size={18} />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[17px] font-bold text-[var(--slate-900)]">
                Add Faculty Member
              </h2>
              <p className="text-[12px] text-[var(--slate-500)] mt-[2px]">
                Enroll teacher or instructor into academic department.
              </p>
            </div>
          </div>
          <button
            className="p-1.5 rounded-[var(--radius-sm)] text-[var(--slate-400)] transition-all duration-150 ease-in-out hover:bg-[var(--slate-100)]! hover:text-[var(--slate-800)]"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="py-5 px-[22px] flex flex-col gap-[14px]">
          {/* Photo Uploader */}
          <PhotoUploader
            photo={formData.photo}
            onPhotoChange={(newPhoto) => setFormData(prev => ({ ...prev, photo: newPhoto }))}
            initials={formData.name ? formData.name.slice(0, 2).toUpperCase() : 'T'}
            label="Faculty Photo (Optional)"
            presetPhotos={SAMPLE_TEACHER_PHOTOS}
            idPrefix="teacher-add"
          />

          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-[var(--slate-700)]">Full Name *</label>
            <input
              type="text"
              className="text-input"
              placeholder="e.g. Dr. Robert Chen"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between mb-1">
                <label className="text-[12px] font-semibold text-[var(--slate-700)] m-0">Department</label>
                {!isAddingNewDept && (
                  <button
                    type="button"
                    className="bg-transparent border-0 text-[var(--primary-600)] text-[11px] font-semibold cursor-pointer flex items-center gap-[2px]"
                    onClick={() => setIsAddingNewDept(true)}
                  >
                    <Plus size={11} />
                    <span>New Dept</span>
                  </button>
                )}
              </div>

              {!isAddingNewDept ? (
                <select
                  className="select-input"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                >
                  {departments.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              ) : (
                <div className="flex gap-1">
                  <input
                    type="text"
                    className="text-input text-[12px]!"
                    placeholder="New department..."
                    value={newDeptInput}
                    onChange={(e) => setNewDeptInput(e.target.value)}
                    autoFocus
                  />
                  <button
                    type="button"
                    className="btn btn-primary btn-sm py-[2px]! px-2!"
                    onClick={handleQuickAddDept}
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm py-[2px]! px-1.5!"
                    onClick={() => setIsAddingNewDept(false)}
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Role / Title</label>
              <input
                type="text"
                className="text-input"
                placeholder="e.g. Senior Lecturer"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-[var(--slate-700)]">Official Email</label>
            <input
              type="email"
              className="text-input"
              placeholder="e.g. r.chen@aster.edu"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Assigned Class Teacher Section</label>
              <select
                className="select-input"
                value={formData.assignedClass}
                onChange={(e) => setFormData({ ...formData, assignedClass: e.target.value })}
              >
                <option value="">None / Subject Faculty Only</option>
                <option value="Grade 10-A">Grade 10-A</option>
                <option value="Grade 10-B">Grade 10-B</option>
                <option value="Grade 11-A">Grade 11-A</option>
                <option value="Grade 11-B">Grade 11-B</option>
                <option value="Grade 12-A">Grade 12-A</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Faculty Office / Room</label>
              <input
                type="text"
                className="text-input"
                placeholder="e.g. Room 204 or Lab 3"
                value={formData.room}
                onChange={(e) => setFormData({ ...formData, room: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Contact Phone</label>
              <input
                type="text"
                className="text-input"
                placeholder="e.g. +1 (555) 234-5678"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Office Hours</label>
              <input
                type="text"
                className="text-input"
                placeholder="e.g. Mon & Wed 2:00 - 4:00 PM"
                value={formData.officeHours}
                onChange={(e) => setFormData({ ...formData, officeHours: e.target.value })}
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-[10px] py-4 px-[22px] border-t border-[var(--border-light)] bg-[var(--slate-50)]">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Plus size={16} />
              <span>Add Faculty Member</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

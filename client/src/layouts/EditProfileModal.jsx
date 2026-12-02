import React, { useState, useEffect } from 'react';
import { X, Check, User, ShieldCheck, GraduationCap } from 'lucide-react';
import PhotoUploader from '../components/common/PhotoUploader';
import { SAMPLE_TEACHER_PHOTOS, SAMPLE_STUDENT_PHOTOS } from '../data/portalData';

export default function EditProfileModal({
  isOpen,
  onClose,
  workspace,
  userProfile,
  onSaveProfile,
  departments = ['Mathematics', 'Science', 'Technology', 'Humanities', 'Arts']
}) {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    department: '',
    assignedClass: '',
    email: '',
    initials: '',
    photo: ''
  });

  useEffect(() => {
    if (userProfile) {
      setFormData({
        name: userProfile.name || (workspace === 'student' ? 'Student' : workspace === 'admin' ? 'Olivia Chen' : 'Daniel Reed'),
        role: userProfile.role || (workspace === 'student' ? 'Enrolled Student' : workspace === 'admin' ? 'Institute administrator' : 'Mathematics faculty'),
        department: userProfile.department || (workspace === 'student' ? (userProfile.section || 'Grade 10-A') : workspace === 'admin' ? 'Administration' : 'Mathematics'),
        assignedClass: userProfile.assignedClass || userProfile.section || 'Grade 10-A',
        email: userProfile.email || '',
        initials: userProfile.initials || (workspace === 'student' ? 'ST' : workspace === 'admin' ? 'OC' : 'DR'),
        photo: userProfile.photo || ''
      });
    }
  }, [userProfile, workspace]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;

    const autoInitials = formData.name
      .trim()
      .split(/\s+/)
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    onSaveProfile({
      ...userProfile,
      name: formData.name,
      role: formData.role,
      department: formData.department,
      assignedClass: formData.assignedClass,
      email: formData.email,
      initials: formData.initials || autoInitials,
      photo: formData.photo || ''
    });
    onClose();
  };

  const isTeacher = workspace === 'teacher';
  const isStudent = workspace === 'student';

  return (
    <div
      className="fixed inset-0 bg-[rgba(15,23,42,0.65)] backdrop-blur-[4px] flex items-center justify-center p-4 z-[9999] animate-[fadeIn_0.15s_ease-out]"
      onClick={onClose}
    >
      <div
        className="bg-[var(--bg-surface)] rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)] w-full max-w-[580px] max-h-[90vh] overflow-y-auto border border-[var(--border-light)] animate-[scaleIn_0.2s_cubic-bezier(0.16,1,0.3,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between pt-5 px-[22px] pb-4 border-b border-[var(--border-light)]">
          <div className="flex items-center gap-3">
            <div className="w-[38px] h-[38px] rounded-[var(--radius-md)] bg-[var(--primary-50)] text-[var(--primary-600)] flex items-center justify-center shrink-0">
              {isStudent || isTeacher ? <GraduationCap size={18} /> : <ShieldCheck size={18} />}
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[17px] font-bold text-[var(--slate-900)]">
                Edit {isStudent ? 'Student' : isTeacher ? 'Class Teacher' : 'Administrator'} Profile
              </h2>
              <p className="text-[12px] text-[var(--slate-500)] mt-[2px]">
                {isStudent
                  ? 'Update your display name and profile photo.'
                  : 'Update account identity, profile photo, and institutional permissions.'}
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
          {/* Persona Profile Photo */}
          <PhotoUploader
            photo={formData.photo}
            onPhotoChange={(newPhoto) => setFormData(prev => ({ ...prev, photo: newPhoto }))}
            initials={formData.initials || (isStudent ? 'ST' : isTeacher ? 'DR' : 'OC')}
            label={isStudent ? 'Student Profile Photo' : 'Persona Profile Photo'}
            presetPhotos={isStudent ? SAMPLE_STUDENT_PHOTOS : SAMPLE_TEACHER_PHOTOS}
            idPrefix="persona-edit"
          />

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Full Name *</label>
              <input
                type="text"
                className="text-input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Avatar Initials</label>
              <input
                type="text"
                maxLength={3}
                className="text-input"
                value={formData.initials}
                onChange={(e) => setFormData({ ...formData, initials: e.target.value.toUpperCase() })}
                placeholder={isTeacher ? 'DR' : 'OC'}
              />
            </div>
          </div>

          {!isStudent && (
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] font-semibold text-[var(--slate-700)]">Role / Title *</label>
                <input
                  type="text"
                  className="text-input"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] font-semibold text-[var(--slate-700)]">Department / Unit</label>
                <input
                  type="text"
                  list="persona-departments-list"
                  className="text-input"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                />
                <datalist id="persona-departments-list">
                  <option value="Administration" />
                  {departments.map(d => (
                    <option key={d} value={d} />
                  ))}
                </datalist>
              </div>
            </div>
          )}

          {isTeacher && (
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Assigned Head Class</label>
              <select
                className="select-input"
                value={formData.assignedClass}
                onChange={(e) => setFormData({ ...formData, assignedClass: e.target.value })}
              >
                <option value="Grade 10-A">Grade 10-A</option>
                <option value="Grade 10-B">Grade 10-B</option>
                <option value="Grade 11-A">Grade 11-A</option>
                <option value="Grade 11-B">Grade 11-B</option>
              </select>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-[var(--slate-700)]">Official Email</label>
            <input
              type="email"
              className="text-input"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="flex items-center justify-end gap-[10px] py-4 px-[22px] border-t border-[var(--border-light)] bg-[var(--slate-50)]">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Check size={16} />
              <span>Save Profile</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

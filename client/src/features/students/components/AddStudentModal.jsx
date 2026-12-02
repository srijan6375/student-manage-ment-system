import React, { useState } from 'react';
import { X, Plus, UserPlus } from 'lucide-react';
import PhotoUploader from '../../../components/common/PhotoUploader';
import { SAMPLE_STUDENT_PHOTOS } from '../../../data/portalData';

export default function AddStudentModal({ isOpen, onClose, onAddStudent }) {
  const [formData, setFormData] = useState({
    name: '',
    id: `AST-${1030 + Math.floor(Math.random() * 90)}`,
    photo: '',
    section: 'Grade 10-A',
    attendance: 92,
    score: 86,
    growth: 8,
    rank: '15 / 33',
    status: 'On track'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;

    const newStudent = {
      id: formData.id,
      name: formData.name,
      photo: formData.photo || '',
      initials: formData.name
        .trim()
        .split(/\s+/)
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2),
      section: formData.section,
      term: 'Fall term 2026',
      attendance: Number(formData.attendance),
      score: Number(formData.score),
      growth: Number(formData.growth),
      rank: formData.rank,
      status: formData.status,
      feedback: {
        author: "Daniel's feedback",
        date: 'Today',
        text: 'Welcome to Grade 10-A. Initial diagnostic scores recorded.'
      },
      trend: [
        { date: 'Aug 24', score: Number(formData.score) - 8 },
        { date: 'Aug 31', score: Number(formData.score) - 6 },
        { date: 'Sep 07', score: Number(formData.score) - 4 },
        { date: 'Sep 14', score: Number(formData.score) - 2 },
        { date: 'Sep 21', score: Number(formData.score) - 1 },
        { date: 'Sep 28', score: Number(formData.score) },
        { date: 'Oct 05', score: Number(formData.score) }
      ],
      exams: [
        { subject: 'Mathematics', assessment: 'Unit test 02', score: `${formData.score} / 100`, grade: Number(formData.score) >= 90 ? 'A+' : Number(formData.score) >= 80 ? 'A' : 'B' },
        { subject: 'Physics', assessment: 'Unit test 02', score: `${Number(formData.score) - 2} / 100`, grade: 'A' },
        { subject: 'Computer science', assessment: 'Practical 01', score: `${Number(formData.score) + 2} / 100`, grade: 'A+' }
      ],
      nextExam: 'Mathematics midterm · 12 October'
    };

    onAddStudent(newStudent);
    onClose();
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
                Add New Student
              </h2>
              <p className="text-[12px] text-[var(--slate-500)] mt-[2px]">
                Enroll student into cohort, upload photo, and initialize performance.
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
            initials={formData.name ? formData.name.slice(0, 2).toUpperCase() : 'ST'}
            label="Student Photo (Optional)"
            presetPhotos={SAMPLE_STUDENT_PHOTOS}
            idPrefix="student-add"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Full Name *</label>
              <input
                type="text"
                className="text-input"
                placeholder="e.g. Samantha Wu"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Student ID *</label>
              <input
                type="text"
                className="text-input"
                value={formData.id}
                onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Class Section</label>
              <select
                className="select-input"
                value={formData.section}
                onChange={(e) => setFormData({ ...formData, section: e.target.value })}
              >
                <option value="Grade 10-A">Grade 10-A</option>
                <option value="Grade 10-B">Grade 10-B</option>
                <option value="Grade 11-A">Grade 11-A</option>
                <option value="Grade 11-B">Grade 11-B</option>
                <option value="Grade 12-A">Grade 12-A</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Performance Status</label>
              <select
                className="select-input"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="On track">On track</option>
                <option value="Needs support">Needs support</option>
                <option value="Excelling">Excelling</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Attendance (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                className="text-input"
                value={formData.attendance}
                onChange={(e) => setFormData({ ...formData, attendance: e.target.value })}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Initial Score (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                className="text-input"
                value={formData.score}
                onChange={(e) => setFormData({ ...formData, score: e.target.value })}
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-[10px] py-4 px-[22px] border-t border-[var(--border-light)] bg-[var(--slate-50)]">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Plus size={16} />
              <span>Enroll Student</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

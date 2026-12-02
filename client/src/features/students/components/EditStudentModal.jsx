import React, { useState, useEffect } from 'react';
import { X, Check, GraduationCap, Trash2 } from 'lucide-react';
import PhotoUploader from '../../../components/common/PhotoUploader';
import { SAMPLE_STUDENT_PHOTOS } from '../../../data/portalData';

export default function EditStudentModal({
  isOpen,
  onClose,
  student,
  onSaveStudent,
  onDeleteStudent
}) {
  const [formData, setFormData] = useState({
    name: '',
    id: '',
    photo: '',
    section: 'Grade 10-A',
    term: 'Fall term 2026',
    attendance: 90,
    score: 85,
    growth: 10,
    rank: '6 / 32',
    status: 'On track',
    nextExam: '',
    feedbackText: '',
    feedbackAuthor: "Daniel's feedback"
  });

  useEffect(() => {
    if (student) {
      setFormData({
        name: student.name || '',
        id: student.id || '',
        photo: student.photo || '',
        section: student.section || 'Grade 10-A',
        term: student.term || 'Fall term 2026',
        attendance: student.attendance ?? 90,
        score: student.score ?? 85,
        growth: student.growth ?? 10,
        rank: student.rank || '6 / 32',
        status: student.status || 'On track',
        nextExam: student.nextExam || '',
        feedbackText: student.feedback?.text || '',
        feedbackAuthor: student.feedback?.author || "Daniel's feedback"
      });
    }
  }, [student]);

  if (!isOpen || !student) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.id.trim()) return;

    const initials = formData.name
      .trim()
      .split(/\s+/)
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    onSaveStudent({
      ...student,
      name: formData.name.trim(),
      id: formData.id.trim(),
      photo: formData.photo || '',
      section: formData.section,
      term: formData.term,
      attendance: Number(formData.attendance),
      score: Number(formData.score),
      growth: Number(formData.growth),
      rank: formData.rank.trim(),
      status: formData.status,
      initials: initials || 'ST',
      nextExam: formData.nextExam ? formData.nextExam.trim() : (student.nextExam || ''),
      feedback: {
        author: formData.feedbackAuthor || student.feedback?.author || "Daniel's feedback",
        date: student.feedback?.date || 'Today',
        text: formData.feedbackText ? formData.feedbackText.trim() : (student.feedback?.text || '')
      }
    }, student.id); // Pass original student.id to safely support renaming student ID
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
              <GraduationCap size={18} />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[17px] font-bold text-[var(--slate-900)]">
                Edit Student Profile & Stats
              </h2>
              <p className="text-[12px] text-[var(--slate-500)] mt-[2px]">
                Modify learner identity, photo, performance metrics, and standing.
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
            label="Student Profile Photo"
            presetPhotos={SAMPLE_STUDENT_PHOTOS}
            idPrefix="student-edit"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Full Name *</label>
              <input
                type="text"
                className="text-input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Maya Patel"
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
                placeholder="e.g. AST-1024"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Assigned Class Section</label>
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

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Academic Term</label>
              <select
                className="select-input"
                value={formData.term}
                onChange={(e) => setFormData({ ...formData, term: e.target.value })}
              >
                <option value="Fall term 2026">Fall term 2026</option>
                <option value="Spring term 2027">Spring term 2027</option>
              </select>
            </div>
          </div>

          {/* 4 Core Hero KPIs */}
          <div className="text-[13px] font-bold text-[var(--slate-800)] border-t border-[var(--border-light)] pt-[14px] mt-1">
            Core Performance Metrics
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-[10px]">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Attendance (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                className="text-input"
                value={formData.attendance}
                onChange={(e) => setFormData({ ...formData, attendance: e.target.value })}
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Overall Score (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                className="text-input"
                value={formData.score}
                onChange={(e) => setFormData({ ...formData, score: e.target.value })}
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Growth (pts)</label>
              <input
                type="number"
                className="text-input"
                value={formData.growth}
                onChange={(e) => setFormData({ ...formData, growth: e.target.value })}
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Class Rank</label>
              <input
                type="text"
                className="text-input"
                value={formData.rank}
                onChange={(e) => setFormData({ ...formData, rank: e.target.value })}
                placeholder="e.g. 6 / 32"
                required
              />
            </div>
          </div>

          {/* Academic Notes & Feedback Section */}
          <div className="text-[13px] font-bold text-[var(--slate-800)] border-t border-[var(--border-light)] pt-[14px] mt-3">
            Next Assessment & Faculty Remarks
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-[var(--slate-700)]">Upcoming Assessment Notice</label>
            <input
              type="text"
              className="text-input"
              value={formData.nextExam}
              onChange={(e) => setFormData({ ...formData, nextExam: e.target.value })}
              placeholder="e.g. Mathematics midterm · 12 October"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Class Teacher Feedback / Remarks</label>
              <input
                type="text"
                className="text-input w-40 text-[11px]! py-[2px]! px-1.5! h-[26px]"
                value={formData.feedbackAuthor}
                onChange={(e) => setFormData({ ...formData, feedbackAuthor: e.target.value })}
                placeholder="Author label"
              />
            </div>
            <textarea
              className="text-input w-full resize-y text-[12px]!"
              rows={2}
              value={formData.feedbackText}
              onChange={(e) => setFormData({ ...formData, feedbackText: e.target.value })}
              placeholder="Enter personalized feedback or remedial notes for this student..."
            />
          </div>

          <div className="flex items-center justify-end gap-[10px] py-4 px-[22px] border-t border-[var(--border-light)] bg-[var(--slate-50)]">
            {onDeleteStudent && (
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => {
                  if (window.confirm(`Delete record for ${student.name}?`)) {
                    onDeleteStudent(student.id);
                    onClose();
                  }
                }}
                title="Remove student record"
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
              <span>Save Student</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

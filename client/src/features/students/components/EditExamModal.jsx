import React, { useState, useEffect } from 'react';
import { X, Check, BookOpen, Trash2 } from 'lucide-react';

export default function EditExamModal({
  isOpen,
  onClose,
  exam,
  examIndex,
  onSaveExam,
  onDeleteExam,
  studentName
}) {
  const [formData, setFormData] = useState({
    subject: 'Mathematics',
    assessment: 'Unit test 02',
    score: 92,
    maxScore: 100,
    grade: 'A+'
  });

  useEffect(() => {
    if (exam) {
      const parts = (exam.score || '90 / 100').split('/');
      const parsedScore = parseInt(parts[0]?.trim() || '90', 10);
      const parsedMax = parseInt(parts[1]?.trim() || '100', 10);
      setFormData({
        subject: exam.subject || 'Mathematics',
        assessment: exam.assessment || 'Assessment',
        score: isNaN(parsedScore) ? 90 : parsedScore,
        maxScore: isNaN(parsedMax) ? 100 : parsedMax,
        grade: exam.grade || 'A'
      });
    }
  }, [exam]);

  if (!isOpen || !exam) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveExam({
      subject: formData.subject,
      assessment: formData.assessment,
      score: `${formData.score} / ${formData.maxScore}`,
      grade: formData.grade
    }, examIndex);
    onClose();
  };

  const handleDelete = () => {
    if (window.confirm(`Delete ${formData.subject} assessment score for ${studentName}?`)) {
      onDeleteExam(examIndex);
      onClose();
    }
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
              <BookOpen size={18} />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[17px] font-bold text-[var(--slate-900)]">
                Edit Assessment Score
              </h2>
              <p className="text-[12px] text-[var(--slate-500)] mt-[2px]">
                Update marks and grade for {studentName}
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
            <label className="text-[12px] font-semibold text-[var(--slate-700)]">Subject</label>
            <select
              className="select-input"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            >
              <option value="Mathematics">Mathematics</option>
              <option value="Physics">Physics</option>
              <option value="Computer science">Computer science</option>
              <option value="English">English</option>
              <option value="Biology">Biology</option>
              <option value="Chemistry">Chemistry</option>
              <option value="World History">World History</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-[var(--slate-700)]">Assessment Title *</label>
            <input
              type="text"
              className="text-input"
              placeholder="e.g. Unit test 02 or Midterm Practical"
              value={formData.assessment}
              onChange={(e) => setFormData({ ...formData, assessment: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Marks (out of {formData.maxScore})</label>
              <input
                type="number"
                min="0"
                max="100"
                className="text-input"
                value={formData.score}
                onChange={(e) => {
                  const s = Number(e.target.value);
                  const autoGrade = s >= 92 ? 'A+' : s >= 84 ? 'A' : s >= 75 ? 'B+' : s >= 65 ? 'B' : s >= 50 ? 'C+' : 'D';
                  setFormData({ ...formData, score: s, grade: autoGrade });
                }}
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Letter Grade</label>
              <select
                className="select-input"
                value={formData.grade}
                onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
              >
                <option value="A+">A+ (Distinction)</option>
                <option value="A">A (Excellent)</option>
                <option value="B+">B+ (Very Good)</option>
                <option value="B">B (Good)</option>
                <option value="C+">C+ (Satisfactory)</option>
                <option value="C">C (Pass)</option>
                <option value="D">D (Remedial)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between gap-[10px] py-4 px-[22px] border-t border-[var(--border-light)] bg-[var(--slate-50)]">
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={handleDelete}
              title="Remove this exam result"
            >
              <Trash2 size={14} />
              <span>Delete Result</span>
            </button>

            <div className="flex gap-2">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                <Check size={16} />
                <span>Save Grade</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { X, Plus, BookOpen } from 'lucide-react';

export default function AddExamModal({ isOpen, onClose, onAddExam, studentName }) {
  const [formData, setFormData] = useState({
    subject: 'Mathematics',
    assessment: 'Midterm Quiz',
    score: 90,
    maxScore: 100,
    grade: 'A+'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddExam({
      subject: formData.subject,
      assessment: formData.assessment,
      score: `${formData.score} / ${formData.maxScore}`,
      grade: formData.grade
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
              <BookOpen size={18} />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[17px] font-bold text-[var(--slate-900)]">
                Record Assessment Result
              </h2>
              <p className="text-[12px] text-[var(--slate-500)] mt-[2px]">
                Add published assessment score for {studentName}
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
              placeholder="e.g. Midterm Examination or Unit Test 03"
              value={formData.assessment}
              onChange={(e) => setFormData({ ...formData, assessment: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Marks Obtained</label>
              <input
                type="number"
                min="0"
                max="100"
                className="text-input"
                value={formData.score}
                onChange={(e) => {
                  const s = Number(e.target.value);
                  const autoGrade = s >= 92 ? 'A+' : s >= 84 ? 'A' : s >= 75 ? 'B+' : s >= 65 ? 'B' : 'C+';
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
                <option value="A+">A+</option>
                <option value="A">A</option>
                <option value="B+">B+</option>
                <option value="B">B</option>
                <option value="C+">C+</option>
                <option value="C">C</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-[10px] py-4 px-[22px] border-t border-[var(--border-light)] bg-[var(--slate-50)]">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Plus size={16} />
              <span>Add Exam Record</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

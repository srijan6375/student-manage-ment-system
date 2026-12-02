import React, { useState } from 'react';
import { X, Plus, BookOpen } from 'lucide-react';

export default function CreateCourseModal({ isOpen, onClose, onAddCourse, teachers }) {
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    type: 'Core course',
    grade: 'Grade 10',
    credits: '4 credits',
    teacher: teachers[0]?.name || 'Daniel Reed',
    capacity: 36,
    attendanceMin: '85%',
    description: '',
    iconType: 'sigma'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.code) return;

      const gradePart = formData.grade?.includes(' ') ? formData.grade.split(' ')[1] : (formData.grade || '10');
      const newCourse = {
        id: `course-${Date.now()}`,
        name: formData.name,
        code: formData.code.toUpperCase(),
        type: formData.type,
        iconType: formData.iconType,
        teacher: formData.teacher,
        sections: [`${gradePart}-A`],
      grade: formData.grade,
      term: 'Fall term 2026',
      studentsCount: 0,
      status: 'Draft',
      credits: formData.credits,
      description: formData.description || 'Curriculum overview for newly proposed course.',
      room: '204',
      capacity: Number(formData.capacity),
      attendanceMin: formData.attendanceMin,
      elements: {
        attendance: true,
        growth: true,
        examResults: false,
        resources: true
      }
    };

    onAddCourse(newCourse);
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
              <BookOpen size={18} />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[17px] font-bold text-[var(--slate-900)]">Create New Course</h2>
              <p className="text-[12px] text-[var(--slate-500)] mt-[2px]">Define curriculum parameters, grade tier, and lead faculty.</p>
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
          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-[var(--slate-700)]">Course Name *</label>
            <input
              type="text"
              className="text-input"
              placeholder="e.g. Environmental Science & Sustainability"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Course Code *</label>
              <input
                type="text"
                className="text-input"
                placeholder="e.g. ENV-202"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Course Type</label>
              <select
                className="select-input"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="Core course">Core course</option>
                <option value="Elective">Elective</option>
                <option value="Honors / AP">Honors / AP</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Target Grade</label>
              <select
                className="select-input"
                value={formData.grade}
                onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
              >
                <option value="Grade 10">Grade 10</option>
                <option value="Grade 11">Grade 11</option>
                <option value="Grade 12">Grade 12</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Credits</label>
              <select
                className="select-input"
                value={formData.credits}
                onChange={(e) => setFormData({ ...formData, credits: e.target.value })}
              >
                <option value="2 credits">2 credits</option>
                <option value="3 credits">3 credits</option>
                <option value="4 credits">4 credits</option>
                <option value="5 credits">5 credits</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-[var(--slate-700)]">Lead Faculty *</label>
            <select
              className="select-input"
              value={formData.teacher}
              onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
            >
              {teachers.map(t => (
                <option key={t.name} value={t.name}>
                  {t.name} ({t.department})
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-[var(--slate-700)]">Course Description</label>
            <textarea
              className="textarea-input"
              rows={3}
              placeholder="Outline course learning objectives, weekly schedule, and prerequisites..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="flex items-center justify-end gap-[10px] py-4 px-[22px] border-t border-[var(--border-light)] bg-[var(--slate-50)]">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Plus size={16} />
              <span>Create Course (Draft)</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

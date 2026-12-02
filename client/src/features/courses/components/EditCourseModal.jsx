import React, { useState, useEffect } from 'react';
import { X, Check, BookOpen, Trash2, Atom, Layers, ToggleLeft, ToggleRight } from 'lucide-react';

export default function EditCourseModal({
  isOpen,
  onClose,
  course,
  onSaveCourse,
  onDeleteCourse,
  teachers = []
}) {
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    type: 'Core course',
    grade: 'Grade 10',
    credits: '4 credits',
    teacher: 'Daniel Reed',
    sections: '10-A, 10-B',
    status: 'Active',
    room: '204',
    capacity: 36,
    attendanceMin: '85%',
    description: '',
    elements: {
      attendance: true,
      growth: true,
      examResults: true,
      resources: true
    }
  });

  useEffect(() => {
    if (course) {
      setFormData({
        name: course.name || '',
        code: course.code || '',
        type: course.type || 'Core course',
        grade: course.grade || 'Grade 10',
        credits: course.credits || '4 credits',
        teacher: course.teacher || 'Daniel Reed',
        sections: Array.isArray(course.sections) ? course.sections.join(', ') : (course.sections || '10-A, 10-B'),
        status: course.status || 'Active',
        room: course.room || '204',
        capacity: course.capacity || 36,
        attendanceMin: course.attendanceMin || '85%',
        description: course.description || '',
        elements: {
          attendance: course.elements?.attendance ?? true,
          growth: course.elements?.growth ?? true,
          examResults: course.elements?.examResults ?? true,
          resources: course.elements?.resources ?? true
        }
      });
    }
  }, [course]);

  if (!isOpen || !course) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.code.trim()) return;

    const sectionsArray = formData.sections
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    onSaveCourse({
      ...course,
      name: formData.name.trim(),
      code: formData.code.trim().toUpperCase(),
      type: formData.type,
      grade: formData.grade,
      credits: formData.credits,
      teacher: formData.teacher.trim(),
      sections: sectionsArray.length > 0 ? sectionsArray : ['10-A'],
      status: formData.status,
      room: formData.room.trim(),
      capacity: Number(formData.capacity),
      attendanceMin: formData.attendanceMin,
      description: formData.description.trim(),
      elements: { ...formData.elements }
    });
    onClose();
  };

  const toggleElement = (key) => {
    setFormData(prev => ({
      ...prev,
      elements: {
        ...prev.elements,
        [key]: !prev.elements[key]
      }
    }));
  };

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
              <BookOpen size={18} />
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[17px] font-bold text-[var(--slate-900)]">Edit Course & Section</h2>
              <p className="text-[12px] text-[var(--slate-500)] mt-[2px]">Update syllabus, lead faculty teacher, and class section settings.</p>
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
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Course Name *</label>
              <input
                type="text"
                className="text-input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Mathematics"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Course Code *</label>
              <input
                type="text"
                className="text-input"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                placeholder="e.g. MAT-101"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Lead / Class Teacher *</label>
              <input
                type="text"
                list="course-modal-teachers-list"
                className="text-input"
                value={formData.teacher}
                onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
                placeholder="Type or select faculty name"
                required
              />
              <datalist id="course-modal-teachers-list">
                {teachers.map(t => (
                  <option key={t.name} value={t.name}>
                    {t.name} ({t.department || t.role})
                  </option>
                ))}
              </datalist>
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

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Status</label>
              <select
                className="select-input"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="Active">Active</option>
                <option value="Draft">Draft</option>
                <option value="Archived">Archived</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Grade Tier</label>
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
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Room / Hall</label>
              <input
                type="text"
                className="text-input"
                value={formData.room}
                onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                placeholder="e.g. 204 or Lab 3"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Assigned Sections (comma-separated)</label>
              <input
                type="text"
                className="text-input"
                value={formData.sections}
                onChange={(e) => setFormData({ ...formData, sections: e.target.value })}
                placeholder="e.g. 10-A, 10-B"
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

          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-[var(--slate-700)]">Course Description</label>
            <textarea
              className="textarea-input"
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Overview of curriculum syllabus and analytical targets..."
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[12px] font-semibold text-[var(--slate-700)]">Active Student Section Elements</label>
            <div className="grid grid-cols-2 gap-2">
              <div
                className={`flex items-center justify-between py-2 px-3 rounded-[var(--radius-md)] border border-[var(--border-light)] cursor-pointer transition-colors duration-150 ${
                  formData.elements.attendance ? 'bg-[var(--primary-50)]' : 'bg-[var(--bg-card)]'
                }`}
                onClick={() => toggleElement('attendance')}
              >
                <span className="text-[12px] font-semibold text-[var(--slate-800)]">Attendance & Schedule</span>
                <span className={`text-[11px] font-bold ${formData.elements.attendance ? 'text-[var(--primary-600)]' : 'text-[var(--slate-400)]'}`}>
                  {formData.elements.attendance ? 'ON' : 'OFF'}
                </span>
              </div>

              <div
                className={`flex items-center justify-between py-2 px-3 rounded-[var(--radius-md)] border border-[var(--border-light)] cursor-pointer transition-colors duration-150 ${
                  formData.elements.growth ? 'bg-[var(--primary-50)]' : 'bg-[var(--bg-card)]'
                }`}
                onClick={() => toggleElement('growth')}
              >
                <span className="text-[12px] font-semibold text-[var(--slate-800)]">Growth Charts</span>
                <span className={`text-[11px] font-bold ${formData.elements.growth ? 'text-[var(--primary-600)]' : 'text-[var(--slate-400)]'}`}>
                  {formData.elements.growth ? 'ON' : 'OFF'}
                </span>
              </div>

              <div
                className={`flex items-center justify-between py-2 px-3 rounded-[var(--radius-md)] border border-[var(--border-light)] cursor-pointer transition-colors duration-150 ${
                  formData.elements.examResults ? 'bg-[var(--primary-50)]' : 'bg-[var(--bg-card)]'
                }`}
                onClick={() => toggleElement('examResults')}
              >
                <span className="text-[12px] font-semibold text-[var(--slate-800)]">Exam Results Table</span>
                <span className={`text-[11px] font-bold ${formData.elements.examResults ? 'text-[var(--primary-600)]' : 'text-[var(--slate-400)]'}`}>
                  {formData.elements.examResults ? 'ON' : 'OFF'}
                </span>
              </div>

              <div
                className={`flex items-center justify-between py-2 px-3 rounded-[var(--radius-md)] border border-[var(--border-light)] cursor-pointer transition-colors duration-150 ${
                  formData.elements.resources ? 'bg-[var(--primary-50)]' : 'bg-[var(--bg-card)]'
                }`}
                onClick={() => toggleElement('resources')}
              >
                <span className="text-[12px] font-semibold text-[var(--slate-800)]">Learning Resources</span>
                <span className={`text-[11px] font-bold ${formData.elements.resources ? 'text-[var(--primary-600)]' : 'text-[var(--slate-400)]'}`}>
                  {formData.elements.resources ? 'ON' : 'OFF'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-[10px] py-4 px-[22px] border-t border-[var(--border-light)] bg-[var(--slate-50)]">
            {onDeleteCourse && (
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => {
                  if (window.confirm(`Delete "${course.name}" from curriculum?`)) {
                    onDeleteCourse(course.id);
                    onClose();
                  }
                }}
                title="Delete this course"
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
              <span>Save Course</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

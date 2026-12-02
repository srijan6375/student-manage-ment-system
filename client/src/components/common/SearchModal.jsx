import React, { useState, useEffect } from 'react';
import { Search, X, BookOpen, GraduationCap, ArrowRight, User } from 'lucide-react';

export default function SearchModal({
  isOpen,
  onClose,
  workspace = 'admin',
  courses = [],
  students = [],
  studentPortalData = {},
  onSelectCourse,
  onSelectStudent,
  onNavigate
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // Toggle or open handled by parent
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.toLowerCase();

  if (workspace === 'student') {
    const studentCourses = (studentPortalData.courses || []).filter(c =>
      (c.name || '').toLowerCase().includes(q) ||
      (c.code || '').toLowerCase().includes(q) ||
      (c.teacherName || '').toLowerCase().includes(q)
    ).slice(0, 4);

    const studentExams = (studentPortalData.results?.examResults || []).filter(r =>
      (r.subject || '').toLowerCase().includes(q) ||
      (r.assessmentName || '').toLowerCase().includes(q)
    ).slice(0, 4);

    const studentResources = (studentPortalData.resources || []).filter(r =>
      (r.title || '').toLowerCase().includes(q) ||
      (r.course || '').toLowerCase().includes(q)
    ).slice(0, 4);

    return (
      <div
        className="fixed inset-0 bg-[rgba(15,23,42,0.65)] backdrop-blur-[4px] flex items-center justify-center p-4 z-[9999] animate-[fadeIn_0.15s_ease-out]"
        onClick={onClose}
      >
        <div
          className="bg-[var(--bg-surface)] rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)] w-full max-w-[600px] max-h-[90vh] overflow-y-auto border border-[var(--border-light)] animate-[scaleIn_0.2s_cubic-bezier(0.16,1,0.3,1)] transition-[background-color,border-color,color,box-shadow] duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-3 py-4 px-5 border-b border-[var(--border-light)]">
            <Search size={18} className="text-[var(--primary-600)] shrink-0" />
            <input
              type="text"
              className="border-none bg-transparent outline-none text-[15px] font-medium text-[var(--slate-900)] w-full placeholder:text-[var(--slate-400)]"
              placeholder="Search your courses, exam results, or resources..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
            <kbd
              className="text-[11px] bg-[var(--slate-100)] border border-[var(--border-light)] rounded-[4px] py-0.5 px-1.5 text-[var(--slate-500)] [font-family:inherit] cursor-pointer"
              onClick={onClose}
            >
              ESC
            </kbd>
          </div>

          <div className="max-h-[380px] overflow-y-auto pt-4 px-5 pb-5">
            <div className="text-[11px] font-bold text-[var(--slate-400)] uppercase tracking-[0.8px] mb-2">My Courses</div>
            {studentCourses.length > 0 ? (
              studentCourses.map(course => (
                <div
                  key={course.id}
                  className="flex items-center justify-between py-[9px] px-3 rounded-[var(--radius-md)] cursor-pointer transition-colors duration-150 hover:bg-[var(--slate-50)]"
                  onClick={() => {
                    onNavigate && onNavigate('learning');
                    onClose();
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-[var(--radius-md)] flex items-center justify-center shrink-0 bg-[var(--primary-50)] text-[var(--primary-600)]">
                      <BookOpen size={15} />
                    </div>
                    <div>
                      <div className="text-[13.5px] font-semibold text-[var(--slate-900)]">{course.name}</div>
                      <div className="text-[11.5px] text-[var(--slate-400)]">{course.code} · {course.teacherName}</div>
                    </div>
                  </div>
                  <span className="badge badge-active">{course.progressPercent}%</span>
                </div>
              ))
            ) : (
              <div className="text-[12.5px] text-[var(--slate-400)] py-1.5 px-1">No courses match "{query}"</div>
            )}

            <div className="text-[11px] font-bold text-[var(--slate-400)] uppercase tracking-[0.8px] mb-2 mt-4">Exam Results</div>
            {studentExams.length > 0 ? (
              studentExams.map((exam, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-[9px] px-3 rounded-[var(--radius-md)] cursor-pointer transition-colors duration-150 hover:bg-[var(--slate-50)]"
                  onClick={() => {
                    onNavigate && onNavigate('learning');
                    onClose();
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-[var(--radius-md)] flex items-center justify-center shrink-0 bg-[#eff6ff] text-[#2563eb] dark:bg-[#1e3a8a] dark:text-[#93c5fd]">
                      <GraduationCap size={15} />
                    </div>
                    <div>
                      <div className="text-[13.5px] font-semibold text-[var(--slate-900)]">{exam.assessmentName}</div>
                      <div className="text-[11.5px] text-[var(--slate-400)]">{exam.subject} · Grade {exam.grade}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--slate-600)]">
                    <span>{exam.percentage}%</span>
                    <ArrowRight size={13} />
                  </div>
                </div>
              ))
            ) : (
              <div className="text-[12.5px] text-[var(--slate-400)] py-1.5 px-1">No exam results match "{query}"</div>
            )}

            <div className="text-[11px] font-bold text-[var(--slate-400)] uppercase tracking-[0.8px] mb-2 mt-4">Resources</div>
            {studentResources.length > 0 ? (
              studentResources.map(res => (
                <div
                  key={res.id}
                  className="flex items-center justify-between py-[9px] px-3 rounded-[var(--radius-md)] cursor-pointer transition-colors duration-150 hover:bg-[var(--slate-50)]"
                  onClick={() => {
                    onNavigate && onNavigate('resources');
                    onClose();
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-[var(--radius-md)] flex items-center justify-center shrink-0 bg-[var(--primary-50)] text-[var(--primary-600)]">
                      <BookOpen size={15} />
                    </div>
                    <div>
                      <div className="text-[13.5px] font-semibold text-[var(--slate-900)]">{res.title}</div>
                      <div className="text-[11.5px] text-[var(--slate-400)]">{res.course}</div>
                    </div>
                  </div>
                  <ArrowRight size={13} />
                </div>
              ))
            ) : (
              <div className="text-[12.5px] text-[var(--slate-400)] py-1.5 px-1">No resources match "{query}"</div>
            )}
          </div>
        </div>
      </div>
    );
  }

  const filteredCourses = courses.filter(c =>
    (c.name || '').toLowerCase().includes(q) ||
    (c.code || '').toLowerCase().includes(q) ||
    (c.teacher || '').toLowerCase().includes(q)
  ).slice(0, 4);

  const filteredStudents = students.filter(s =>
    (s.name || '').toLowerCase().includes(q) ||
    (s.id || '').toLowerCase().includes(q)
  ).slice(0, 5);

  return (
    <div
      className="fixed inset-0 bg-[rgba(15,23,42,0.65)] backdrop-blur-[4px] flex items-center justify-center p-4 z-[9999] animate-[fadeIn_0.15s_ease-out]"
      onClick={onClose}
    >
      <div
        className="bg-[var(--bg-surface)] rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)] w-full max-w-[600px] max-h-[90vh] overflow-y-auto border border-[var(--border-light)] animate-[scaleIn_0.2s_cubic-bezier(0.16,1,0.3,1)] transition-[background-color,border-color,color,box-shadow] duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 py-4 px-5 border-b border-[var(--border-light)]">
          <Search size={18} className="text-[var(--primary-600)] shrink-0" />
          <input
            type="text"
            className="border-none bg-transparent outline-none text-[15px] font-medium text-[var(--slate-900)] w-full placeholder:text-[var(--slate-400)]"
            placeholder="Search courses, students, grades, or faculty..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          <kbd
            className="text-[11px] bg-[var(--slate-100)] border border-[var(--border-light)] rounded-[4px] py-0.5 px-1.5 text-[var(--slate-500)] [font-family:inherit] cursor-pointer"
            onClick={onClose}
          >
            ESC
          </kbd>
        </div>

        <div className="max-h-[380px] overflow-y-auto pt-4 px-5 pb-5">
          {/* Courses matches */}
          <div className="text-[11px] font-bold text-[var(--slate-400)] uppercase tracking-[0.8px] mb-2">Courses</div>
          {filteredCourses.length > 0 ? (
            filteredCourses.map(course => (
              <div
                key={course.id}
                className="flex items-center justify-between py-[9px] px-3 rounded-[var(--radius-md)] cursor-pointer transition-colors duration-150 hover:bg-[var(--slate-50)]"
                onClick={() => {
                  onSelectCourse(course);
                  onClose();
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-[var(--radius-md)] flex items-center justify-center shrink-0 bg-[var(--primary-50)] text-[var(--primary-600)]">
                    <BookOpen size={15} />
                  </div>
                  <div>
                    <div className="text-[13.5px] font-semibold text-[var(--slate-900)]">{course.name}</div>
                    <div className="text-[11.5px] text-[var(--slate-400)]">{course.code} · {course.teacher}</div>
                  </div>
                </div>
                <span className="badge badge-active">{course.status}</span>
              </div>
            ))
          ) : (
            <div className="text-[12.5px] text-[var(--slate-400)] py-1.5 px-1">No courses match "{query}"</div>
          )}

          {/* Students matches */}
          <div className="text-[11px] font-bold text-[var(--slate-400)] uppercase tracking-[0.8px] mb-2 mt-4">
            Students & Results
          </div>
          {filteredStudents.length > 0 ? (
            filteredStudents.map(student => (
              <div
                key={student.id}
                className="flex items-center justify-between py-[9px] px-3 rounded-[var(--radius-md)] cursor-pointer transition-colors duration-150 hover:bg-[var(--slate-50)]"
                onClick={() => {
                  onSelectStudent(student);
                  onClose();
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-[var(--radius-md)] flex items-center justify-center shrink-0 bg-[#eff6ff] text-[#2563eb] dark:bg-[#1e3a8a] dark:text-[#93c5fd] overflow-hidden p-0">
                    {student.photo ? (
                      <img
                        src={student.photo}
                        alt={student.name}
                        className="w-full h-full object-cover"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      />
                    ) : (
                      <GraduationCap size={15} />
                    )}
                  </div>
                  <div>
                    <div className="text-[13.5px] font-semibold text-[var(--slate-900)]">{student.name}</div>
                    <div className="text-[11.5px] text-[var(--slate-400)]">{student.id} · {student.section}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--slate-600)]">
                  <span>Score: {student.score}%</span>
                  <ArrowRight size={13} />
                </div>
              </div>
            ))
          ) : (
            <div className="text-[12.5px] text-[var(--slate-400)] py-1.5 px-1">No students match "{query}"</div>
          )}
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import {
  Users,
  BookOpen,
  GraduationCap,
  TrendingUp,
  Calendar,
  Clock,
  ArrowUpRight,
  CheckCircle,
  AlertTriangle,
  Award,
  Sparkles,
  Plus,
  Trash2,
  Pencil,
  Check,
  X
} from 'lucide-react';
import EditAnnouncementModal from './EditAnnouncementModal';

export default function OverviewView({
  workspace,
  courses,
  students,
  onNavigate,
  announcements = [],
  onAddAnnouncement,
  onUpdateAnnouncement,
  onDeleteAnnouncement,
  upcomingNotice = 'Mathematics Midterm Assessment scheduled for 12 October in Hall B & Lab 3.',
  onUpdateUpcomingNotice,
  showToast,
  onOpenEditTermWidget,
  onOpenCustomizer,
  onOpenEditProfile
}) {
  const [isAddAnnouncementOpen, setIsAddAnnouncementOpen] = useState(false);
  const [announcementToEdit, setAnnouncementToEdit] = useState(null);
  const [isEditingNotice, setIsEditingNotice] = useState(false);
  const [noticeInput, setNoticeInput] = useState(upcomingNotice);

  const activeCoursesCount = courses.filter(c => c.status === 'Active').length;
  const draftCoursesCount = courses.filter(c => c.status === 'Draft').length;
  const avgAttendance = Math.round(
    students.reduce((acc, s) => acc + s.attendance, 0) / (students.length || 1)
  );
  const avgScore = Math.round(
    students.reduce((acc, s) => acc + s.score, 0) / (students.length || 1)
  );

  const handleSaveNotice = (e) => {
    e.preventDefault();
    if (onUpdateUpcomingNotice) {
      onUpdateUpcomingNotice(noticeInput);
    }
    setIsEditingNotice(false);
    if (showToast) showToast('Updated upcoming institute assessment notice.');
  };

  return (
    <div className="flex flex-col">
      {/* View Header */}
      <div className="flex items-start justify-between mb-5 gap-4 flex-wrap">
        <div>
          <h1 className="font-[family-name:var(--font-heading)] text-[26px] font-bold text-[var(--slate-900)] leading-[1.2]">
            {workspace === 'admin' ? 'Institute Overview' : 'Teacher Dashboard'}
          </h1>
          <p className="text-[13.5px] text-[var(--slate-500)] mt-1">
            {workspace === 'admin'
              ? 'Academic health, curriculum readiness, and institute statistics.'
              : 'Weekly classes overview, student trajectory, and upcoming assessments.'}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 bg-[var(--bg-surface)] border border-[var(--border-light)] py-1.5 px-[14px] rounded-full text-[12.5px] font-semibold text-[var(--slate-700)]">
          <span className="w-[7px] h-[7px] rounded-full bg-[#10b981]" />
          <span>Fall 2026 Term · Week 6 of 16</span>
        </div>
      </div>

      {/* Admin Universal Quick Edit Controls */}
      {workspace === 'admin' && (
        <div className="flex flex-wrap items-center gap-2 py-[10px] px-[14px] bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-lg)] mb-4">
          <span className="text-[12px] font-bold text-[var(--primary-600)] flex items-center gap-[5px]">
            <Pencil size={13} />
            <span>Admin Edit Center:</span>
          </span>
          <button
            type="button"
            className="btn btn-secondary btn-sm text-[11px]! py-[3px]! px-[9px]! gap-1!"
            onClick={() => onNavigate('courses')}
            title="Edit curriculum courses, syllabus, and capacities"
          >
            <span>📚 Edit Courses</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm text-[11px]! py-[3px]! px-[9px]! gap-1!"
            onClick={() => onNavigate('teachers')}
            title="Edit teachers, department assignments, and class teachers"
          >
            <span>👩‍🏫 Edit Teachers & Depts</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm text-[11px]! py-[3px]! px-[9px]! gap-1!"
            onClick={() => onNavigate('students')}
            title="Edit student records, grades, and exams"
          >
            <span>🎓 Edit Students & Scores</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm text-[11px]! py-[3px]! px-[9px]! gap-1!"
            onClick={() => onNavigate('attendance')}
            title="Edit student attendance & mark roll-call"
          >
            <span>📋 Edit Attendance</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm text-[11px]! py-[3px]! px-[9px]! gap-1!"
            onClick={() => onNavigate('schedule')}
            title="Edit weekly schedule periods and timetables"
          >
            <span>📅 Edit Timetable</span>
          </button>
          {onOpenEditTermWidget && (
            <button
              type="button"
              className="btn btn-secondary btn-sm text-[11px]! py-[3px]! px-[9px]! gap-1!"
              onClick={onOpenEditTermWidget}
              title="Edit Academic Term Progress Widget"
            >
              <span>⏱️ Edit Term Widget</span>
            </button>
          )}
          {onOpenCustomizer && (
            <button
              type="button"
              className="btn btn-secondary btn-sm text-[11px]! py-[3px]! px-[9px]! gap-1!"
              onClick={onOpenCustomizer}
              title="Edit colors, themes, and branding"
            >
              <span>🎨 Edit Theme & Colors</span>
            </button>
          )}
        </div>
      )}

      {/* KPI Cards Row */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 mb-6">
        <div
          className="bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-lg)] p-5 flex items-start gap-4 cursor-pointer transition-all duration-200 ease-in-out hover:border-[var(--border-hover)] hover:shadow-[var(--shadow-md)] hover:-translate-y-[2px]"
          onClick={() => onNavigate('courses')}
        >
          <div className="w-11 h-11 rounded-[var(--radius-md)] flex items-center justify-center shrink-0 bg-[var(--primary-50)] text-[var(--primary-600)]">
            <BookOpen size={20} />
          </div>
          <div className="flex-1">
            <div className="text-[12px] font-semibold text-[var(--slate-400)] uppercase tracking-[0.5px]">Active Courses</div>
            <div className="flex items-baseline gap-2 mt-1 mb-[2px]">
              <span className="text-[26px] font-extrabold text-[var(--slate-900)] leading-none">{activeCoursesCount}</span>
              {draftCoursesCount > 0 && (
                <span className="text-[11px] font-semibold py-[2px] px-1.5 rounded-[4px] bg-[var(--amber-50)] text-[var(--amber-600)]">
                  +{draftCoursesCount} Draft
                </span>
              )}
            </div>
            <div className="text-[11.5px] text-[var(--slate-500)]">Across Grade 10 - Grade 12</div>
          </div>
        </div>

        <div
          className="bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-lg)] p-5 flex items-start gap-4 cursor-pointer transition-all duration-200 ease-in-out hover:border-[var(--border-hover)] hover:shadow-[var(--shadow-md)] hover:-translate-y-[2px]"
          onClick={() => onNavigate('students')}
        >
          <div className="w-11 h-11 rounded-[var(--radius-md)] flex items-center justify-center shrink-0 bg-[var(--emerald-50)] text-[#10b981]">
            <GraduationCap size={20} />
          </div>
          <div className="flex-1">
            <div className="text-[12px] font-semibold text-[var(--slate-400)] uppercase tracking-[0.5px]">Enrolled Students</div>
            <div className="flex items-baseline gap-2 mt-1 mb-[2px]">
              <span className="text-[26px] font-extrabold text-[var(--slate-900)] leading-none">{students.length}</span>
              <span className="text-[11px] font-semibold py-[2px] px-1.5 rounded-[4px] bg-[var(--emerald-50)] text-[var(--emerald-600)]">
                +12% vs last term
              </span>
            </div>
            <div className="text-[11.5px] text-[var(--slate-500)]">Grade 10-A Cohort tracked</div>
          </div>
        </div>

        <div
          className="bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-lg)] p-5 flex items-start gap-4 cursor-pointer transition-all duration-200 ease-in-out hover:border-[var(--border-hover)] hover:shadow-[var(--shadow-md)] hover:-translate-y-[2px]"
          onClick={() => onNavigate('attendance')}
        >
          <div className="w-11 h-11 rounded-[var(--radius-md)] flex items-center justify-center shrink-0 bg-[#eff6ff] text-[#2563eb] dark:bg-[#1e3a8a] dark:text-[#93c5fd]">
            <TrendingUp size={20} />
          </div>
          <div className="flex-1">
            <div className="text-[12px] font-semibold text-[var(--slate-400)] uppercase tracking-[0.5px]">Average Attendance</div>
            <div className="flex items-baseline gap-2 mt-1 mb-[2px]">
              <span className="text-[26px] font-extrabold text-[var(--slate-900)] leading-none">{avgAttendance}%</span>
              <span className="text-[11px] font-semibold py-[2px] px-1.5 rounded-[4px] bg-[var(--emerald-50)] text-[var(--emerald-600)]">
                Target: 85%
              </span>
            </div>
            <div className="text-[11.5px] text-[var(--slate-500)]">Above institute threshold</div>
          </div>
        </div>

        <div
          className="bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-lg)] p-5 flex items-start gap-4 cursor-pointer transition-all duration-200 ease-in-out hover:border-[var(--border-hover)] hover:shadow-[var(--shadow-md)] hover:-translate-y-[2px]"
          onClick={() => onNavigate('students')}
        >
          <div className="w-11 h-11 rounded-[var(--radius-md)] flex items-center justify-center shrink-0 bg-[var(--amber-50)] text-[#d97706]">
            <Award size={20} />
          </div>
          <div className="flex-1">
            <div className="text-[12px] font-semibold text-[var(--slate-400)] uppercase tracking-[0.5px]">Cohort Mean Score</div>
            <div className="flex items-baseline gap-2 mt-1 mb-[2px]">
              <span className="text-[26px] font-extrabold text-[var(--slate-900)] leading-none">{avgScore}%</span>
              <span className="text-[11px] font-semibold py-[2px] px-1.5 rounded-[4px] bg-[var(--primary-50)] text-[var(--primary-600)]">
                +8.4 pts growth
              </span>
            </div>
            <div className="text-[11.5px] text-[var(--slate-500)]">Based on Unit test 02</div>
          </div>
        </div>
      </div>

      {/* Two Column Section */}
      <div className="grid grid-cols-1 min-[901px]:grid-cols-2 gap-5">
        {/* Left Column: Quick Action Cards & Next Deadlines */}
        <div className="bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-lg)] p-[22px]">
          <div className="flex items-center justify-between mb-[18px]">
            <h2 className="text-[16px] font-bold text-[var(--slate-900)]">Curriculum & Class Sections</h2>
            <button
              className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[var(--primary-600)] hover:underline"
              onClick={() => onNavigate('courses')}
            >
              Manage <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {courses.slice(0, 4).map(c => (
              <div
                key={c.id}
                className="flex items-center justify-between p-3 bg-[var(--slate-50)] border border-[var(--border-light)] rounded-[var(--radius-md)] cursor-pointer transition-all duration-150 ease-in-out hover:bg-[var(--bg-surface)] hover:border-[var(--primary-300)] hover:shadow-[var(--shadow-sm)]"
                onClick={() => onNavigate('courses')}
              >
                <div className="flex flex-col">
                  <span className="text-[13.5px] font-bold text-[var(--slate-900)]">{c.name}</span>
                  <span className="text-[11.5px] text-[var(--slate-500)] mt-[2px]">{c.code} · {c.teacher}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`badge ${c.status === 'Active' ? 'badge-active' : 'badge-draft'}`}>
                    {c.status}
                  </span>
                  <span className="text-[12px] text-[var(--slate-500)]">{c.studentsCount} students</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Institute Notices & Timeline */}
        <div className="bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-lg)] p-[22px]">
          <div className="flex items-center justify-between mb-[18px]">
            <div>
              <h2 className="text-[16px] font-bold text-[var(--slate-900)]">Announcements & Milestones</h2>
              <span className="text-[11.5px] text-[var(--slate-400)]">Academic Calendar</span>
            </div>
            <button
              className="btn btn-secondary btn-sm py-[3px]! px-[9px]! text-[11px]! gap-1!"
              onClick={() => setIsAddAnnouncementOpen(true)}
              title="Publish a new announcement notice"
            >
              <Plus size={12} />
              <span>Add Notice</span>
            </button>
          </div>

          <div className="flex flex-col gap-[14px]">
            {announcements.map(a => (
              <div
                key={a.id}
                className="group relative flex items-start justify-between gap-[10px] pb-3 border-b border-[var(--border-light)]"
              >
                <div className="w-[7px] h-[7px] rounded-full bg-[var(--primary-600)] mt-1.5 shrink-0" />
                <div className="flex-1">
                  <div className="text-[13px] font-semibold text-[var(--slate-800)]">{a.title}</div>
                  <div className="text-[11px] text-[var(--slate-400)] mt-[2px]">
                    <span>{a.date}</span> · <span>{a.author}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    className="bg-transparent border-none cursor-pointer p-[3px] text-[var(--slate-400)] rounded-[4px] transition-colors duration-150 hover:text-[var(--primary-600)] hover:bg-[var(--primary-50)]"
                    onClick={() => {
                      setAnnouncementToEdit(a);
                      setIsAddAnnouncementOpen(true);
                    }}
                    title="Edit announcement title and date"
                  >
                    <Pencil size={12} />
                  </button>
                  {onDeleteAnnouncement && (
                    <button
                      className="bg-transparent border-none text-[var(--slate-400)] p-1 rounded-[4px] cursor-pointer opacity-0 group-hover:opacity-100 transition-all duration-150 ease-in-out hover:text-[#ef4444] hover:bg-[#fee2e2]"
                      onClick={() => onDeleteAnnouncement(a.id)}
                      title="Remove this announcement"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {/* Upcoming Exam Callout with Inline Edit Option */}
            <div className="bg-[var(--slate-50)] border border-[var(--border-light)] rounded-[var(--radius-md)] p-[14px] mt-1.5">
              <div className="flex items-center justify-between gap-1.5 text-[12px] font-bold text-[var(--primary-600)] mb-1">
                <div className="flex items-center gap-1.5">
                  <Calendar size={15} />
                  <span>Next Institute Assessment</span>
                </div>
                {!isEditingNotice ? (
                  <button
                    className="bg-transparent border-none text-[var(--slate-400)] py-[2px] px-1 rounded-[4px] cursor-pointer transition-all duration-150 ease-in-out hover:text-[var(--primary-600)] hover:bg-[var(--primary-50)]"
                    onClick={() => {
                      setNoticeInput(upcomingNotice);
                      setIsEditingNotice(true);
                    }}
                    title="Edit assessment notice"
                  >
                    <Pencil size={12} />
                  </button>
                ) : null}
              </div>

              {!isEditingNotice ? (
                <p className="text-[12.5px] text-[var(--slate-700)] leading-[1.4]">{upcomingNotice}</p>
              ) : (
                <form onSubmit={handleSaveNotice} className="mt-2">
                  <textarea
                    className="text-input text-[12px]! w-full resize-y"
                    rows={2}
                    value={noticeInput}
                    onChange={(e) => setNoticeInput(e.target.value)}
                    required
                  />
                  <div className="flex gap-1.5 mt-1.5 justify-end">
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm py-[3px]! px-2! text-[11px]!"
                      onClick={() => setIsEditingNotice(false)}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn btn-primary btn-sm py-[3px]! px-2! text-[11px]!"
                    >
                      Save Notice
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add / Edit Announcement Modal */}
      <EditAnnouncementModal
        isOpen={isAddAnnouncementOpen}
        announcementToEdit={announcementToEdit}
        onClose={() => {
          setIsAddAnnouncementOpen(false);
          setAnnouncementToEdit(null);
        }}
        onAddAnnouncement={(newAnn) => {
          if (onAddAnnouncement) onAddAnnouncement(newAnn);
          if (showToast) showToast(`Published announcement: "${newAnn.title}"`);
        }}
        onSaveAnnouncement={(updatedAnn) => {
          if (onUpdateAnnouncement) onUpdateAnnouncement(updatedAnn);
          if (showToast) showToast(`Updated announcement: "${updatedAnn.title}"`);
        }}
      />
    </div>
  );
}

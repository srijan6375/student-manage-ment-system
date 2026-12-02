import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  XCircle,
  Search,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  AlertTriangle,
  MapPin,
  User
} from 'lucide-react';

/**
 * Combined Student Attendance & Weekly Schedule View
 * Incorporates st1's register & session summary layout for student attendance history
 * alongside the weekly timetable from /api/student/schedule.
 */
export default function StudentAttendanceScheduleView({
  attendanceData,
  scheduleData,
  studentUser,
  onPageChange,
  onWeekChange
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const stats = attendanceData?.stats || {
    attendanceRate: 100,
    totalSessions: 0,
    presentCount: 0,
    lateCount: 0,
    absentCount: 0,
    eligibilityThreshold: 85,
    inGoodStanding: true,
    statusBadge: 'Eligible'
  };
  const courseBreakdown = attendanceData?.courseBreakdown || [];
  const history = attendanceData?.attendanceHistory || [];
  const pagination = attendanceData?.pagination || { currentPage: 1, totalPages: 1, totalRecords: history.length };

  const timetable = scheduleData?.timetable || [];
  const weekStart = scheduleData?.weekStart;

  const filteredHistory = history.filter((item) => {
    const matchesSearch =
      !search.trim() ||
      (item.subject || '').toLowerCase().includes(search.toLowerCase()) ||
      (item.timeSlot || '').toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const shiftWeek = (days) => {
    const base = weekStart ? new Date(weekStart) : new Date();
    base.setDate(base.getDate() + days);
    onWeekChange && onWeekChange(base.toISOString().slice(0, 10));
  };

  const statusTagCls = (status) => {
    if (status === 'present') return 'bg-[var(--emerald-50)] text-[var(--emerald-600)]';
    if (status === 'late') return 'bg-[var(--amber-50)] text-[var(--amber-600)]';
    return 'bg-[var(--rose-50)] text-[var(--rose-600)]';
  };

  return (
    <div className="flex max-w-[1280px] flex-col gap-4.5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-[var(--font-heading)] text-2xl font-bold tracking-tight text-[var(--slate-900)]">
            Attendance &amp; schedule
          </h1>
          <p className="mt-1 text-[13px] text-[var(--slate-500)]">
            Track your verified attendance register, course standing, and weekly class timetable.
          </p>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 py-1 text-[11px] font-semibold ${
            stats.inGoodStanding
              ? 'border-[var(--emerald-100)] bg-[var(--emerald-50)] text-[var(--emerald-600)]'
              : 'border-[var(--amber-100)] bg-[var(--amber-50)] text-[var(--amber-600)]'
          }`}
        >
          {stats.inGoodStanding ? <ShieldCheck size={13} /> : <AlertTriangle size={13} />}
          <span>{stats.statusBadge} · Min {stats.eligibilityThreshold}%</span>
        </span>
      </div>

      {/* Eligibility Notice Banner */}
      <div
        className={`rounded-xl border px-4 py-3 text-[12.5px] font-medium ${
          stats.inGoodStanding
            ? 'border-[var(--primary-200)] bg-[var(--primary-50)] text-[var(--primary-700)]'
            : 'border-[var(--amber-100)] bg-[var(--amber-50)] text-[var(--amber-700)]'
        }`}
      >
        {stats.inGoodStanding ? (
          <span>
            ✓ Your attendance rate is <strong>{stats.attendanceRate}%</strong>, meeting the{' '}
            {stats.eligibilityThreshold}% institutional eligibility threshold
            {studentUser?.section ? ` for ${studentUser.section}` : ''}.
          </span>
        ) : (
          <span>
            ⚠ Attendance Warning: Your current rate ({stats.attendanceRate}%) is below the required{' '}
            {stats.eligibilityThreshold}% threshold.
          </span>
        )}
      </div>

      {/* Register + Summary Grid */}
      <section className="grid grid-cols-1 gap-4.5 lg:grid-cols-[minmax(0,2fr)_minmax(260px,0.9fr)]">
        <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <h3 className="font-[var(--font-heading)] text-[15px] font-bold text-[var(--slate-900)]">
                Submitted attendance register
              </h3>
              <p className="mt-0.5 text-xs text-[var(--slate-500)]">
                {pagination.totalRecords || history.length} recorded sessions · Filter by subject or status
              </p>
            </div>
          </div>

          <div className="mb-3.5 flex flex-wrap gap-2.5">
            <div className="relative flex min-w-[180px] flex-1 items-center">
              <Search size={14} className="pointer-events-none absolute left-2.5 text-[var(--slate-400)]" />
              <input
                type="text"
                className="text-input w-full pl-8!"
                placeholder="Search subject or time slot"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              className="select-input"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All statuses</option>
              <option value="present">Present</option>
              <option value="late">Late</option>
              <option value="absent">Absent</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-[12.5px]">
              <thead>
                <tr className="border-b border-[var(--border-light)] bg-[var(--slate-50)] text-left text-[10.5px] font-semibold tracking-wider text-[var(--slate-400)]">
                  <th className="px-3 py-2.5">DATE</th>
                  <th className="px-3 py-2.5">SUBJECT</th>
                  <th className="px-3 py-2.5">TIME SLOT</th>
                  <th className="px-3 py-2.5">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-light)]">
                {filteredHistory.length > 0 ? (
                  filteredHistory.map((rec) => (
                    <tr key={rec.id || `${rec.date}-${rec.subject}`}>
                      <td className="px-3 py-2.5 text-[var(--slate-700)]">
                        {new Date(rec.date).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}
                      </td>
                      <td className="px-3 py-2.5 text-[var(--slate-700)]"><strong>{rec.subject}</strong></td>
                      <td className="px-3 py-2.5 text-[var(--slate-700)]">{rec.timeSlot || 'Scheduled'}</td>
                      <td className="px-3 py-2.5">
                        <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${statusTagCls(rec.status)}`}>
                          {rec.status.charAt(0).toUpperCase() + rec.status.slice(1)}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-3 py-6 text-center text-[var(--slate-400)]">
                      No attendance records match the current filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {pagination.totalPages > 1 && (
            <div className="mt-3.5 flex items-center justify-between border-t border-[var(--border-light)] pt-3">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={pagination.currentPage <= 1}
                onClick={() => onPageChange && onPageChange(pagination.currentPage - 1)}
              >
                <ChevronLeft size={14} /> Previous
              </button>
              <span className="text-xs text-[var(--slate-500)]">
                Page {pagination.currentPage} of {pagination.totalPages}
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={pagination.currentPage >= pagination.totalPages}
                onClick={() => onPageChange && onPageChange(pagination.currentPage + 1)}
              >
                Next <ChevronRight size={14} />
              </button>
            </div>
          )}
        </div>

        {/* Session Summary + Course Breakdown Sidebar */}
        <aside className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs">
          <h3 className="font-[var(--font-heading)] text-[15px] font-bold text-[var(--slate-900)]">
            Attendance summary
          </h3>
          <p className="mt-0.5 text-xs text-[var(--slate-500)]">{studentUser?.section || 'Current Term'}</p>

          <div className="my-3.5 flex flex-col gap-3">
            <div className="flex items-center justify-between text-[13px] text-[var(--slate-700)]">
              <span className="inline-flex items-center gap-2"><CheckCircle2 size={14} className="text-emerald-600" /> Present</span>
              <b>{stats.presentCount} sessions</b>
            </div>
            <div className="flex items-center justify-between text-[13px] text-[var(--slate-700)]">
              <span className="inline-flex items-center gap-2"><Clock size={14} className="text-amber-600" /> Late</span>
              <b>{stats.lateCount} sessions</b>
            </div>
            <div className="flex items-center justify-between text-[13px] text-[var(--slate-700)]">
              <span className="inline-flex items-center gap-2"><XCircle size={14} className="text-rose-600" /> Absent</span>
              <b>{stats.absentCount} sessions</b>
            </div>
          </div>

          <hr className="my-3.5 border-0 border-t border-[var(--border-light)]" />

          <div>
            <div className="font-[var(--font-heading)] text-3xl font-bold text-[var(--slate-900)]">
              {stats.attendanceRate}%
            </div>
            <p className="mt-0.5 text-xs text-[var(--slate-500)]">
              {stats.presentCount + stats.lateCount} of {stats.totalSessions} sessions attended
            </p>
          </div>

          {courseBreakdown.length > 0 && (
            <>
              <hr className="my-3.5 border-0 border-t border-[var(--border-light)]" />
              <h4 className="mb-2.5 text-[12.5px] font-bold text-[var(--slate-700)]">By course</h4>
              <div className="flex flex-col gap-3.5">
                {courseBreakdown.map((cb) => (
                  <div key={cb.course}>
                    <div className="mb-1.5 flex items-center justify-between text-[12.5px] font-medium text-[var(--slate-800)]">
                      <span>{cb.course}</span>
                      <span className="text-xs text-[var(--slate-500)]">{cb.attendancePercent}% ({cb.attendedSessions}/{cb.totalSessions})</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[var(--slate-100)]">
                      <div className="h-full rounded-full bg-emerald-500 transition-all duration-300" style={{ width: `${cb.attendancePercent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </aside>
      </section>

      {/* Weekly Timetable Section */}
      <section className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs">
        <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-[var(--font-heading)] text-[15px] font-bold text-[var(--slate-900)]">
              Weekly class schedule
            </h3>
            <p className="mt-0.5 text-xs text-[var(--slate-500)]">
              {weekStart
                ? `Week starting ${new Date(weekStart).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}`
                : 'Monday – Friday timetable'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => shiftWeek(-7)}>
              <ChevronLeft size={14} /> Prev week
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => onWeekChange && onWeekChange('')}>
              Current week
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => shiftWeek(7)}>
              Next week <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {timetable.length > 0 ? (
            timetable.map((dayObj) => (
              <div className="flex flex-col gap-2.5 rounded-xl border border-[var(--border-light)] bg-[var(--slate-50)] p-3" key={dayObj.day}>
                <div className="flex items-baseline justify-between border-b border-[var(--border-light)] pb-2">
                  <strong className="text-[13px] text-[var(--slate-900)]">{dayObj.day}</strong>
                  <span className="text-[11px] text-[var(--slate-400)]">{dayObj.date}</span>
                </div>
                <div className="flex flex-col gap-2">
                  {(dayObj.slots || []).map((slot, idx) => (
                    <div className="flex flex-col gap-1 rounded-lg border border-[var(--border-light)] bg-[var(--bg-surface)] p-2.5" key={slot.id || idx}>
                      <div className="text-[10.5px] font-semibold text-[var(--primary-600)]">{slot.time}</div>
                      <div className="text-[12.5px] font-bold text-[var(--slate-900)]">{slot.subject}</div>
                      <div className="mt-0.5 flex flex-col gap-0.5 text-[11px] text-[var(--slate-500)]">
                        <span className="inline-flex items-center gap-1"><User size={11} /> {slot.teacher}</span>
                        <span className="inline-flex items-center gap-1"><MapPin size={11} /> {slot.room}</span>
                      </div>
                      <span
                        className={`mt-1 self-start rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                          slot.mode === 'online'
                            ? 'bg-[var(--emerald-50)] text-[var(--emerald-600)]'
                            : 'bg-[var(--primary-50)] text-[var(--primary-600)]'
                        }`}
                      >
                        {slot.mode === 'online' ? 'Online' : 'In-person'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full px-3.5 py-6 text-center text-xs text-[var(--slate-400)]">
              No schedule data available for this week.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

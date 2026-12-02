import React from 'react';
import {
  Calendar,
  TrendingUp,
  BookOpen,
  Award,
  ArrowUpRight,
  CheckCircle2,
  Flame,
  ChevronRight,
  RefreshCw
} from 'lucide-react';
import StudentChart from './StudentChart';

function gradeBadgeClass(grade = '') {
  const g = grade.toUpperCase();
  if (g.startsWith('A+')) return 'badge-grade badge-grade-aplus';
  if (g.startsWith('A')) return 'badge-grade badge-grade-a';
  if (g.startsWith('B')) return 'badge-grade badge-grade-b';
  return 'badge-grade badge-grade-c';
}

export default function StudentOverviewView({
  overview,
  studentUser,
  loading,
  onRefresh,
  onNavigate
}) {
  const greeting = overview?.greeting || `Welcome, ${studentUser?.name?.split(' ')[0] || 'Student'}`;
  const currentDate =
    overview?.currentDate ||
    new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

  const nextMilestone = overview?.nextMilestone || {};
  const streakDays = overview?.streakCounter?.currentStreakDays ?? 0;
  const stats = overview?.statCards || {};
  const trend = overview?.weeklyPerformanceTrend || [];
  const todaySessions = overview?.todaySessions?.sessions || [];
  const remainingSessionsCount = overview?.todaySessions?.remainingSessionsCount ?? 0;
  const courseProgress = overview?.courseProgress || [];
  const latestExams = overview?.latestExamResults || [];

  const firstScore = trend.length > 0 ? trend[0].studentPercentage : stats.overallPerformancePercent || 0;
  const latestScore = trend.length > 0 ? trend[trend.length - 1].studentPercentage : stats.overallPerformancePercent || 0;
  const scoreDelta = latestScore - firstScore;
  const onTrack = trend.length > 0 ? trend[trend.length - 1].onTrack : (stats.overallPerformancePercent ?? 0) >= 75;

  const nextExamDateStr = stats.nextExam?.date
    ? new Date(stats.nextExam.date).toLocaleDateString('en-US', { day: '2-digit', month: 'short' })
    : 'None';

  return (
    <div className="flex max-w-[1280px] flex-col gap-4.5">
      {/* Welcome Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-[var(--font-heading)] text-2xl font-bold tracking-tight text-[var(--slate-900)]">
            {greeting} 👋
          </h1>
          <p className="mt-1 text-[13px] text-[var(--slate-500)]">
            {currentDate} · Here&apos;s your learning journey at a glance.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {onRefresh && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={onRefresh} disabled={loading}>
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
              <span>Refresh</span>
            </button>
          )}
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNavigate('attendance')}
          >
            <Calendar size={15} />
            <span>View my schedule</span>
          </button>
        </div>
      </div>

      {/* Milestone Banner */}
      <section
        className="flex flex-wrap items-center justify-between gap-5 rounded-2xl px-6 py-5.5 text-white shadow-md"
        style={{ background: 'linear-gradient(135deg, #25264f 0%, #3730a3 100%)' }}
      >
        <div className="min-w-[240px] flex-1">
          <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-indigo-200">
            YOUR NEXT MILESTONE
          </span>
          <h2 className="my-1.5 font-[var(--font-heading)] text-lg font-bold text-white">
            {nextMilestone.title || 'Small steps. Stronger foundations.'}
          </h2>
          <p className="text-[12.5px] leading-relaxed text-indigo-100">
            {nextMilestone.motivationalNote ||
              'Stay consistent with your weekly coursework and review class feedback.'}
          </p>
        </div>

        <div className="whitespace-nowrap rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-center">
          <div className="flex items-center justify-center gap-1.5 text-base font-bold text-amber-200">
            <Flame size={18} />
            <span>{streakDays}-day streak</span>
          </div>
          <p className="mt-0.5 text-[11px] text-indigo-100">
            {overview?.streakCounter?.activityType || 'Keep your momentum'}
          </p>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-white px-4 py-2.5 text-[13px] font-semibold text-indigo-950 transition hover:bg-indigo-50"
          onClick={() => onNavigate('learning')}
        >
          <ArrowUpRight size={15} />
          <span>Explore learning plan</span>
        </button>
      </section>

      {/* 4 Stat Cards */}
      <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex min-w-0 flex-col gap-1.5 rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--slate-500)]">
            <span>Attendance</span>
            <span className="grid h-7.5 w-7.5 place-items-center rounded-lg bg-[var(--emerald-50)] text-[var(--emerald-600)]">
              <CheckCircle2 size={15} />
            </span>
          </div>
          <div className="mt-0.5 font-[var(--font-heading)] text-[26px] font-bold text-[var(--slate-900)]">
            {stats.attendancePercent ?? 100}%
          </div>
          <div className="text-[11.5px] font-medium text-[var(--emerald-600)]">Verified submitted sessions</div>
        </div>

        <div className="flex min-w-0 flex-col gap-1.5 rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--slate-500)]">
            <span>Overall performance</span>
            <span className="grid h-7.5 w-7.5 place-items-center rounded-lg bg-[var(--primary-50)] text-[var(--primary-600)]">
              <TrendingUp size={15} />
            </span>
          </div>
          <div className="mt-0.5 font-[var(--font-heading)] text-[26px] font-bold text-[var(--slate-900)]">
            {stats.overallPerformancePercent ?? 0}%
          </div>
          <div className="text-[11.5px] font-medium text-[var(--emerald-600)]">
            {scoreDelta >= 0 ? `↑ ${scoreDelta} pts across assessments` : `${scoreDelta} pts across assessments`}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-1.5 rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--slate-500)]">
            <span>Courses enrolled</span>
            <span className="grid h-7.5 w-7.5 place-items-center rounded-lg bg-[var(--primary-50)] text-[var(--primary-600)]">
              <BookOpen size={15} />
            </span>
          </div>
          <div className="mt-0.5 font-[var(--font-heading)] text-[26px] font-bold text-[var(--slate-900)]">
            {stats.enrolledCoursesCount ?? courseProgress.length}
          </div>
          <div className="text-[11.5px] font-medium text-[var(--emerald-600)]">Active courses this term</div>
        </div>

        <div className="flex min-w-0 flex-col gap-1.5 rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--slate-500)]">
            <span>Next exam</span>
            <span className="grid h-7.5 w-7.5 place-items-center rounded-lg bg-[var(--amber-50)] text-[var(--amber-600)]">
              <Award size={15} />
            </span>
          </div>
          <div className="mt-0.5 font-[var(--font-heading)] text-[26px] font-bold text-[var(--slate-900)]">
            {nextExamDateStr}
          </div>
          <div className="text-[11.5px] font-medium text-[var(--emerald-600)]">
            {stats.nextExam ? `${stats.nextExam.subject} · ${stats.nextExam.name}` : 'All caught up'}
          </div>
        </div>
      </section>

      {/* Middle Grid: Progress Chart + Today's Classes */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-[1.75fr_1fr]">
        <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <h3 className="font-[var(--font-heading)] text-[15px] font-bold text-[var(--slate-900)]">
                Your progress is adding up
              </h3>
              <p className="mt-0.5 text-xs text-[var(--slate-500)]">
                Published assessment scores vs class average
              </p>
            </div>
            <span
              className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md border px-2.5 py-1 text-[11px] font-semibold ${
                onTrack
                  ? 'border-[var(--emerald-100)] bg-[var(--emerald-50)] text-[var(--emerald-600)]'
                  : 'border-[var(--amber-100)] bg-[var(--amber-50)] text-[var(--amber-600)]'
              }`}
            >
              {onTrack ? 'On track' : 'Keep pushing'}
            </span>
          </div>

          <div className="my-1.5 flex items-baseline gap-2">
            <strong className="font-[var(--font-heading)] text-[26px] font-bold text-[var(--slate-900)]">
              {stats.overallPerformancePercent ?? 0}%
            </strong>
            <span className={`text-[11.5px] font-semibold ${scoreDelta >= 0 ? 'text-[var(--emerald-600)]' : 'text-[var(--amber-600)]'}`}>
              {scoreDelta >= 0 ? `+${scoreDelta}` : scoreDelta} pts trend
            </span>
          </div>

          <StudentChart data={trend} height={185} />

          <div className="mt-2.5 flex justify-end gap-3.5 text-[11px] text-[var(--slate-500)]">
            <span><i className="mr-1 inline-block h-2 w-2 rounded-[2px] bg-[var(--primary-600)]" /> Overall score</span>
            <span><i className="mr-1 inline-block h-2 w-2 rounded-[2px] bg-emerald-500" /> Class average</span>
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <h3 className="font-[var(--font-heading)] text-[15px] font-bold text-[var(--slate-900)]">
                Today&apos;s classes
              </h3>
              <p className="mt-0.5 text-xs text-[var(--slate-500)]">{todaySessions.length} sessions scheduled</p>
            </div>
            <Calendar size={16} className="text-[var(--slate-400)]" />
          </div>

          <div className="flex flex-col divide-y divide-[var(--border-light)]">
            {todaySessions.length > 0 ? (
              todaySessions.map((sess, idx) => (
                <div className="flex items-center gap-3 py-3" key={idx}>
                  <span className="min-w-[84px] text-[11.5px] font-medium text-[var(--slate-500)]">{sess.time}</span>
                  <div className={`min-w-0 flex-1 border-l-[3px] pl-2.5 ${idx % 2 === 1 ? 'border-emerald-500' : 'border-[var(--primary-500)]'}`}>
                    <b className="block text-[13px] text-[var(--slate-900)]">{sess.subject}</b>
                    <small className="mt-0.5 block text-[11px] text-[var(--slate-500)]">
                      {[sess.topic, sess.room].filter(Boolean).join(' · ')}
                    </small>
                  </div>
                  <ChevronRight size={15} className="text-[var(--slate-400)]" />
                </div>
              ))
            ) : (
              <div className="px-3.5 py-6 text-center text-xs text-[var(--slate-400)]">
                No sessions scheduled for today.
              </div>
            )}
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-[var(--border-light)] pt-3 text-[11.5px] text-[var(--slate-500)]">
            <span>
              {remainingSessionsCount > 0
                ? `${remainingSessionsCount} upcoming session${remainingSessionsCount > 1 ? 's' : ''} today`
                : 'All sessions completed for today'}
            </span>
            <button type="button" className="text-xs font-semibold text-[var(--primary-600)] hover:underline" onClick={() => onNavigate('attendance')}>
              View week →
            </button>
          </div>
        </div>
      </section>

      {/* Bottom Grid: My Courses + Latest Exam Results */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.45fr]">
        <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <h3 className="font-[var(--font-heading)] text-[15px] font-bold text-[var(--slate-900)]">My courses</h3>
              <p className="mt-0.5 text-xs text-[var(--slate-500)]">{studentUser?.section || 'Enrolled courses'}</p>
            </div>
            <button type="button" className="text-xs font-semibold text-[var(--primary-600)] hover:underline" onClick={() => onNavigate('learning')}>
              View all
            </button>
          </div>

          <div className="mt-2.5 flex flex-col gap-3.5">
            {courseProgress.length > 0 ? (
              courseProgress.map((course) => (
                <div key={course.courseId || course.courseCode}>
                  <div className="mb-1.5 flex items-center justify-between text-[12.5px] font-medium text-[var(--slate-800)]">
                    <span>{course.courseName}</span>
                    <span className="text-xs text-[var(--slate-500)]">{course.progressPercent}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[var(--slate-100)]">
                    <div className="h-full rounded-full bg-[var(--primary-600)] transition-all duration-300" style={{ width: `${course.progressPercent}%` }} />
                  </div>
                </div>
              ))
            ) : (
              <div className="px-3.5 py-6 text-center text-xs text-[var(--slate-400)]">
                No active course enrollments found.
              </div>
            )}
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <h3 className="font-[var(--font-heading)] text-[15px] font-bold text-[var(--slate-900)]">
                Latest exam results
              </h3>
              <p className="mt-0.5 text-xs text-[var(--slate-500)]">Recently published assessments</p>
            </div>
            <span className="inline-flex items-center rounded-md border border-[var(--emerald-100)] bg-[var(--emerald-50)] px-2.5 py-1 text-[11px] font-semibold text-[var(--emerald-600)]">
              Average {stats.overallPerformancePercent ?? 0}%
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-[12.5px]">
              <thead>
                <tr className="border-b border-[var(--border-light)] bg-[var(--slate-50)] text-left text-[10.5px] font-semibold tracking-wider text-[var(--slate-400)]">
                  <th className="px-3 py-2.5">SUBJECT</th>
                  <th className="px-3 py-2.5">ASSESSMENT</th>
                  <th className="px-3 py-2.5">SCORE</th>
                  <th className="px-3 py-2.5">GRADE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-light)]">
                {latestExams.length > 0 ? (
                  latestExams.map((item, idx) => (
                    <tr key={idx}>
                      <td className="px-3 py-2.5 text-[var(--slate-700)]"><strong>{item.subject}</strong></td>
                      <td className="px-3 py-2.5 text-[var(--slate-700)]">{item.assessmentName}</td>
                      <td className="px-3 py-2.5 text-[var(--slate-700)]">{item.score} / {item.maxScore || 100}</td>
                      <td className="px-3 py-2.5"><span className={gradeBadgeClass(item.grade)}>{item.grade}</span></td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-3 py-6 text-center text-[var(--slate-400)]">
                      No published exam results yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-2 pt-1.5 text-[11.5px] text-[var(--slate-400)]">
        <span>Aster Institute · Academic year 2026-27</span>
        <span>
          {studentUser?.studentCode ? `Student ID ${studentUser.studentCode}` : 'Student Portal'}
          {studentUser?.section ? ` · ${studentUser.section}` : ''}
        </span>
      </footer>
    </div>
  );
}

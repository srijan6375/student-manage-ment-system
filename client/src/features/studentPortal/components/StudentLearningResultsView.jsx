import React, { useState, useEffect } from 'react';
import {
  Download,
  TrendingUp,
  ArrowRight,
  BookOpen,
  Search
} from 'lucide-react';
import StudentChart from './StudentChart';
import { studentAPI } from '../../../services/api';

function gradeBadgeClass(grade = '') {
  const g = grade.toUpperCase();
  if (g.startsWith('A+')) return 'badge-grade badge-grade-aplus';
  if (g.startsWith('A')) return 'badge-grade badge-grade-a';
  if (g.startsWith('B')) return 'badge-grade badge-grade-b';
  return 'badge-grade badge-grade-c';
}

function lessonStatusInfo(status = '') {
  if (status === 'completed') {
    return {
      label: 'Completed',
      cls: 'border-[var(--emerald-100)] bg-[var(--emerald-50)] text-[var(--emerald-600)]'
    };
  }
  if (status === 'in_progress') {
    return {
      label: 'Continue',
      cls: 'border-[var(--primary-200)] bg-[var(--primary-50)] text-[var(--primary-600)]'
    };
  }
  return {
    label: status === 'up_next' ? 'Up next' : 'Not started',
    cls: 'border-[var(--border-light)] bg-[var(--slate-100)] text-[var(--slate-500)]'
  };
}

/**
 * Student Learning & Results View (combined from s3)
 * Sub-tabs: Learning overview | Course details | Exam results
 */
export default function StudentLearningResultsView({
  resultsData,
  coursesData = [],
  showToast
}) {
  const [tab, setTab] = useState('Learning overview');
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [courseDetail, setCourseDetail] = useState(null);
  const [courseLoading, setCourseLoading] = useState(false);
  const [examSearch, setExamSearch] = useState('');
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    if (coursesData.length > 0 && !selectedCourseId) {
      setSelectedCourseId(coursesData[0].id);
    }
  }, [coursesData, selectedCourseId]);

  useEffect(() => {
    if (!selectedCourseId) return;
    let active = true;
    setCourseLoading(true);
    studentAPI
      .getCourseDetail(selectedCourseId)
      .then((res) => {
        if (active && res?.course) {
          setCourseDetail(res.course);
        }
      })
      .catch(() => {
        if (active) setCourseDetail(null);
      })
      .finally(() => {
        if (active) setCourseLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedCourseId]);

  const handleDownloadReport = async () => {
    setExporting(true);
    try {
      const res = await studentAPI.exportReport();
      if (res?.blob) {
        const url = window.URL.createObjectURL(res.blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = res.filename || 'student-report.csv';
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
        if (showToast) showToast('✓ Student report downloaded.');
      }
    } catch (err) {
      if (showToast) showToast(err.message || 'Failed to export report.');
    } finally {
      setExporting(false);
    }
  };

  const trend = resultsData?.performanceOverTime || [];
  const overallPct = resultsData?.overallScorePercent ?? 0;
  const percentileBadge = resultsData?.percentileBadge || 'Class standing';
  const subjectMap = resultsData?.performanceBySubject || {};
  const subjects = Object.entries(subjectMap);
  const insight = resultsData?.insight || 'Keep up your regular practice to establish subject benchmarks.';
  const recommendations = resultsData?.recommendations || [];
  const examResults = resultsData?.examResults || [];

  const firstPct = trend.length > 0 ? trend[0].studentPercentage : overallPct;
  const lastPct = trend.length > 0 ? trend[trend.length - 1].studentPercentage : overallPct;
  const delta = lastPct - firstPct;
  const latestClassAvg = trend.length > 0 ? trend[trend.length - 1].classAveragePercentage : null;

  const activeCourseSummary = coursesData.find((c) => c.id === selectedCourseId) || coursesData[0];
  const displayCourse = courseDetail || activeCourseSummary;
  const lessons = courseDetail?.lessons || [];

  const teacherInitials = (displayCourse?.teacherName || 'FM')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const filteredExams = examResults.filter((ex) => {
    if (!examSearch.trim()) return true;
    const q = examSearch.toLowerCase();
    return (
      (ex.subject || '').toLowerCase().includes(q) ||
      (ex.assessmentName || '').toLowerCase().includes(q) ||
      (ex.feedbackText || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="flex max-w-[1280px] flex-col gap-4.5">
      {/* Page Head */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-[var(--font-heading)] text-2xl font-bold tracking-tight text-[var(--slate-900)]">
            Learning &amp; results
          </h1>
          <p className="mt-1 text-[13px] text-[var(--slate-500)]">
            See how far you&apos;ve come — and where to focus next.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleDownloadReport}
          disabled={exporting}
        >
          <Download size={15} />
          <span>{exporting ? 'Exporting...' : 'Download report'}</span>
        </button>
      </div>

      {/* Sub-tabs */}
      <div className="flex gap-5.5 border-b border-[var(--border-light)]">
        {['Learning overview', 'Course details', 'Exam results'].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`-mb-px border-b-2 px-0.5 py-2.5 text-[13px] font-semibold transition ${
              tab === t
                ? 'border-[var(--primary-600)] text-[var(--primary-600)]'
                : 'border-transparent text-[var(--slate-500)] hover:text-[var(--slate-800)]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* TAB 1: LEARNING OVERVIEW */}
      {tab === 'Learning overview' && (
        <>
          <div className="grid grid-cols-1 gap-4.5 lg:grid-cols-[1.7fr_1fr]">
            {/* Performance Over Time */}
            <section className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs">
              <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-[var(--font-heading)] text-[15px] font-bold text-[var(--slate-900)]">
                    Your performance over time
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--slate-500)]">Published assessment trend</p>
                </div>
                <span className="inline-flex items-center rounded-md border border-[var(--emerald-100)] bg-[var(--emerald-50)] px-2.5 py-1 text-[11px] font-semibold text-[var(--emerald-600)]">
                  {percentileBadge}
                </span>
              </div>

              <div className="mb-2 flex flex-wrap items-end justify-between gap-3">
                <div className="flex items-baseline gap-2">
                  <strong className="font-[var(--font-heading)] text-[26px] font-bold text-[var(--slate-900)]">
                    {overallPct}%
                  </strong>
                  <span className={`text-[11.5px] font-semibold ${delta >= 0 ? 'text-[var(--emerald-600)]' : 'text-[var(--amber-600)]'}`}>
                    {delta >= 0 ? `+${delta}` : delta} pts progression
                  </span>
                </div>
                <div className="flex gap-3.5 text-[11px] text-[var(--slate-500)]">
                  <span><i className="mr-1 inline-block h-2 w-2 rounded-[2px] bg-[var(--primary-600)]" /> Overall score</span>
                  <span><i className="mr-1 inline-block h-2 w-2 rounded-[2px] bg-emerald-500" /> Class average</span>
                </div>
              </div>

              <StudentChart data={trend} height={175} />

              <p className="mt-2 text-xs text-[var(--slate-500)]">
                {trend.length > 0
                  ? `You moved from ${firstPct}% to ${lastPct}%.${latestClassAvg !== null ? ` Latest class average is ${latestClassAvg}%.` : ''}`
                  : 'Scores will appear here as soon as assessments are published.'}
              </p>
            </section>

            {/* Performance by Subject */}
            <section className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs">
              <h3 className="font-[var(--font-heading)] text-[15px] font-bold text-[var(--slate-900)]">
                Performance by subject
              </h3>
              <p className="mt-0.5 text-xs text-[var(--slate-500)]">Latest graded assessments</p>

              <div className="mt-3 flex flex-col gap-3.5">
                {subjects.length > 0 ? (
                  subjects.map(([name, info], idx) => {
                    const pct = info.averagePercent ?? 0;
                    return (
                      <div key={name}>
                        <div className="mb-1.5 flex items-center justify-between text-[12.5px] font-medium text-[var(--slate-800)]">
                          <span>{name}</span>
                          <span>{pct}%</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--slate-100)]">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              idx % 2 === 1 ? 'bg-emerald-500' : 'bg-[var(--primary-600)]'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="px-3.5 py-6 text-center text-xs text-[var(--slate-400)]">
                    No graded subject breakdowns available yet.
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--emerald-100)] bg-[var(--emerald-50)] px-3 py-2.5 text-xs leading-relaxed text-[var(--emerald-700)]">
                <TrendingUp size={16} className="mt-0.5 shrink-0" />
                <span>{insight}</span>
              </div>
            </section>

            {/* Course Progress & Lessons Card */}
            <section className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs">
              <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-[var(--font-heading)] text-[15px] font-bold text-[var(--slate-900)]">
                    {displayCourse?.name || 'Enrolled Course'}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--slate-500)]">
                    {displayCourse
                      ? `${displayCourse.code} · ${displayCourse.credits || 3} credits · ${displayCourse.term || 'Current term'}`
                      : 'Select a course'}
                  </p>
                </div>
                {coursesData.length > 1 ? (
                  <select
                    className="select-input px-2! py-1! text-xs!"
                    value={selectedCourseId}
                    onChange={(e) => setSelectedCourseId(e.target.value)}
                  >
                    {coursesData.map((c) => (
                      <option key={c.id} value={c.id}>{c.code} · {c.name}</option>
                    ))}
                  </select>
                ) : (
                  <span className="inline-flex items-center rounded-md border border-[var(--primary-200)] bg-[var(--primary-50)] px-2.5 py-1 text-[11px] font-semibold text-[var(--primary-600)]">
                    In progress
                  </span>
                )}
              </div>

              {displayCourse ? (
                <div className="mt-2.5 grid grid-cols-1 gap-4.5 sm:grid-cols-[1fr_1.1fr]">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-7.5 w-7.5 shrink-0 place-items-center rounded-full bg-[var(--primary-50)] text-[11px] font-bold text-[var(--primary-600)]">
                        {teacherInitials}
                      </span>
                      <div>
                        <b className="block text-[13px] text-[var(--slate-900)]">{displayCourse.teacherName || 'Faculty Member'}</b>
                        <small className="block text-[11px] text-[var(--slate-500)]">Course instructor</small>
                      </div>
                    </div>
                    <p className="my-2.5 text-xs leading-relaxed text-[var(--slate-500)]">
                      {displayCourse.description || 'Core syllabus topics and guided assessments.'}
                    </p>
                    <div className="mb-1.5 flex items-center justify-between text-[12.5px] font-medium text-[var(--slate-800)]">
                      <span>Learning progress</span>
                      <b className="text-[var(--primary-600)]">{displayCourse.progressPercent ?? 0}%</b>
                    </div>
                    <div className="mb-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--slate-100)]">
                      <div className="h-full rounded-full bg-[var(--primary-600)] transition-all duration-300" style={{ width: `${displayCourse.progressPercent ?? 0}%` }} />
                    </div>
                    <p className="text-xs text-[var(--slate-500)]">
                      {lessons.filter((l) => l.status === 'completed').length} of {lessons.length || displayCourse.totalLessons || 0} lessons completed
                    </p>
                  </div>

                  <div className="flex flex-col gap-2">
                    {courseLoading ? (
                      <div className="px-3.5 py-6 text-center text-xs text-[var(--slate-400)]">Loading lessons...</div>
                    ) : lessons.length > 0 ? (
                      lessons.slice(0, 4).map((l) => {
                        const st = lessonStatusInfo(l.status);
                        return (
                          <div className="flex items-center justify-between gap-2.5 rounded-xl border border-[var(--border-light)] bg-[var(--slate-50)] px-3 py-2.5" key={l.id || l.title}>
                            <div>
                              <b className="block text-[12.5px] text-[var(--slate-800)]">{l.title}</b>
                              <small className="mt-0.5 block text-[11px] text-[var(--slate-500)]">Module {l.order}</small>
                            </div>
                            <span className={`inline-flex items-center whitespace-nowrap rounded-md border px-2.5 py-1 text-[11px] font-semibold ${st.cls}`}>
                              {st.label}
                            </span>
                          </div>
                        );
                      })
                    ) : (
                      <div className="px-3.5 py-6 text-center text-xs text-[var(--slate-400)]">No lesson modules listed yet.</div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="px-3.5 py-6 text-center text-xs text-[var(--slate-400)]">No courses enrolled yet.</div>
              )}
            </section>

            {/* Your Next Best Steps */}
            <section className="flex flex-col rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs">
              <h3 className="font-[var(--font-heading)] text-[15px] font-bold text-[var(--slate-900)]">
                Your next best steps
              </h3>
              <p className="mt-0.5 text-xs text-[var(--slate-500)]">Personalized recommendations for this week</p>

              <div className="mt-2.5 flex flex-1 flex-col gap-3">
                {recommendations.length > 0 ? (
                  recommendations.map((rec, idx) => (
                    <div className="border-b border-[var(--border-light)] pb-2.5 last:border-b-0" key={idx}>
                      <span
                        className={`inline-flex items-center rounded-md border px-2.5 py-1 text-[11px] font-semibold ${
                          rec.priority === 'high'
                            ? 'border-[var(--amber-100)] bg-[var(--amber-50)] text-[var(--amber-600)]'
                            : 'border-[var(--primary-200)] bg-[var(--primary-50)] text-[var(--primary-600)]'
                        }`}
                      >
                        {rec.title}
                      </span>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--slate-600)]">{rec.description}</p>
                    </div>
                  ))
                ) : (
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--slate-600)]">
                    Stay consistent with your weekly study plan.
                  </p>
                )}
              </div>

              <button
                type="button"
                className="btn btn-primary mt-3 w-full"
                onClick={() => setTab('Course details')}
              >
                <ArrowRight size={15} />
                <span>Continue learning</span>
              </button>
            </section>
          </div>

          {/* Exam Results Table */}
          <section className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs">
            <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-[var(--font-heading)] text-[15px] font-bold text-[var(--slate-900)]">Exam results</h3>
                <p className="mt-0.5 text-xs text-[var(--slate-500)]">
                  {examResults.length} published assessments · Overall average: {overallPct}%
                </p>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setTab('Exam results')}
              >
                View grade breakdown
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-[12.5px]">
                <thead>
                  <tr className="border-b border-[var(--border-light)] bg-[var(--slate-50)] text-left text-[10.5px] font-semibold tracking-wider text-[var(--slate-400)]">
                    <th className="px-3 py-2.5">SUBJECT</th>
                    <th className="px-3 py-2.5">ASSESSMENT</th>
                    <th className="px-3 py-2.5">DATE</th>
                    <th className="px-3 py-2.5">SCORE</th>
                    <th className="px-3 py-2.5">GRADE</th>
                    <th className="px-3 py-2.5">FEEDBACK</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-light)]">
                  {examResults.length > 0 ? (
                    examResults.map((r, i) => (
                      <tr key={r.resultId || i}>
                        <td className="px-3 py-2.5 text-[var(--slate-700)]"><strong>{r.subject}</strong></td>
                        <td className="px-3 py-2.5 text-[var(--slate-700)]">{r.assessmentName}</td>
                        <td className="px-3 py-2.5 text-[var(--slate-700)]">
                          {r.date ? new Date(r.date).toLocaleDateString('en-US', { day: '2-digit', month: 'short' }) : '—'}
                        </td>
                        <td className="px-3 py-2.5 text-[var(--slate-700)]">{r.score} / {r.maxScore || 100}</td>
                        <td className="px-3 py-2.5"><span className={gradeBadgeClass(r.grade)}>{r.grade}</span></td>
                        <td className="px-3 py-2.5 text-[var(--slate-700)]">{r.feedbackText || '—'}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="px-3 py-6 text-center text-[var(--slate-400)]">
                        No published exam results yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}

      {/* TAB 2: COURSE DETAILS */}
      {tab === 'Course details' && (
        <div className="grid grid-cols-1 items-start gap-4.5 lg:grid-cols-[310px_1fr]">
          <div className="flex flex-col gap-2.5">
            {coursesData.length > 0 ? (
              coursesData.map((c) => (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => setSelectedCourseId(c.id)}
                  className={`rounded-2xl border bg-[var(--bg-surface)] px-4 py-3.5 text-left transition hover:border-[var(--primary-300)] ${
                    selectedCourseId === c.id
                      ? 'border-[var(--primary-500)] ring-2 ring-[var(--primary-500)]/20'
                      : 'border-[var(--border-light)]'
                  }`}
                >
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="inline-flex items-center rounded-md border border-[var(--primary-200)] bg-[var(--primary-50)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--primary-600)]">
                      {c.code}
                    </span>
                    <span className="text-xs text-[var(--slate-500)]">{c.progressPercent}%</span>
                  </div>
                  <h4 className="mb-0.5 text-sm font-bold text-[var(--slate-900)]">{c.name}</h4>
                  <p className="text-xs text-[var(--slate-500)]">{c.teacherName} · {c.credits} credits</p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--slate-100)]">
                    <div className="h-full rounded-full bg-[var(--primary-600)] transition-all duration-300" style={{ width: `${c.progressPercent}%` }} />
                  </div>
                </button>
              ))
            ) : (
              <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-4 py-6 text-center text-xs text-[var(--slate-400)]">
                No active course enrollments.
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs">
            {displayCourse ? (
              <>
                <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-[var(--font-heading)] text-lg font-bold text-[var(--slate-900)]">{displayCourse.name}</h3>
                    <p className="mt-0.5 text-xs text-[var(--slate-500)]">
                      {displayCourse.code} · {displayCourse.term} · {displayCourse.credits} credits
                    </p>
                  </div>
                  <span className="inline-flex items-center rounded-md border border-[var(--emerald-100)] bg-[var(--emerald-50)] px-2.5 py-1 text-[11px] font-semibold text-[var(--emerald-600)]">
                    {displayCourse.progressPercent}% Complete
                  </span>
                </div>

                <div className="mt-3.5 flex items-center gap-2.5">
                  <span className="grid h-7.5 w-7.5 shrink-0 place-items-center rounded-full bg-[var(--primary-50)] text-[11px] font-bold text-[var(--primary-600)]">
                    {teacherInitials}
                  </span>
                  <div>
                    <b className="block text-[13px] text-[var(--slate-900)]">{displayCourse.teacherName}</b>
                    <small className="block text-[11px] text-[var(--slate-500)]">Assigned Instructor</small>
                  </div>
                </div>

                <p className="mt-3 text-[13px] leading-relaxed text-[var(--slate-500)]">
                  {displayCourse.description || 'Comprehensive curriculum syllabus and assessment plan.'}
                </p>

                <h4 className="mt-4.5 mb-2.5 flex items-center gap-1.5 text-[12.5px] font-bold text-[var(--slate-700)]">
                  <BookOpen size={14} /> Curriculum Modules ({lessons.length})
                </h4>

                <div className="flex flex-col gap-2">
                  {courseLoading ? (
                    <div className="px-3.5 py-6 text-center text-xs text-[var(--slate-400)]">Loading course modules...</div>
                  ) : lessons.length > 0 ? (
                    lessons.map((l) => {
                      const st = lessonStatusInfo(l.status);
                      return (
                        <div className="flex items-center justify-between gap-2.5 rounded-xl border border-[var(--border-light)] bg-[var(--slate-50)] px-3 py-2.5" key={l.id || l.title}>
                          <div>
                            <b className="block text-[12.5px] text-[var(--slate-800)]">{l.order}. {l.title}</b>
                            <small className="mt-0.5 block text-[11px] text-[var(--slate-500)]">Syllabus Unit {l.order}</small>
                          </div>
                          <span className={`inline-flex items-center whitespace-nowrap rounded-md border px-2.5 py-1 text-[11px] font-semibold ${st.cls}`}>
                            {st.label}
                          </span>
                        </div>
                      );
                    })
                  ) : (
                    <div className="px-3.5 py-6 text-center text-xs text-[var(--slate-400)]">
                      {courseDetail?.studentElementsVisibility?.learningResources === false
                        ? 'Lesson modules are currently hidden by administration.'
                        : 'No syllabus lessons published for this course yet.'}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="px-3.5 py-6 text-center text-xs text-[var(--slate-400)]">
                Select a course on the left to inspect its syllabus.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: EXAM RESULTS */}
      {tab === 'Exam results' && (
        <section className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-5 py-4.5 shadow-xs">
          <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-[var(--font-heading)] text-[15px] font-bold text-[var(--slate-900)]">
                Complete Grade Breakdown
              </h3>
              <p className="mt-0.5 text-xs text-[var(--slate-500)]">
                Rank {resultsData?.classRank || '#1'} · {percentileBadge} · Overall {overallPct}%
              </p>
            </div>
            <div className="relative flex min-w-[240px] items-center">
              <Search size={14} className="pointer-events-none absolute left-2.5 text-[var(--slate-400)]" />
              <input
                type="text"
                className="text-input w-full pl-8!"
                placeholder="Filter by subject or assessment"
                value={examSearch}
                onChange={(e) => setExamSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-[12.5px]">
              <thead>
                <tr className="border-b border-[var(--border-light)] bg-[var(--slate-50)] text-left text-[10.5px] font-semibold tracking-wider text-[var(--slate-400)]">
                  <th className="px-3 py-2.5">SUBJECT</th>
                  <th className="px-3 py-2.5">ASSESSMENT</th>
                  <th className="px-3 py-2.5">DATE</th>
                  <th className="px-3 py-2.5">SCORE</th>
                  <th className="px-3 py-2.5">PERCENTAGE</th>
                  <th className="px-3 py-2.5">GRADE</th>
                  <th className="px-3 py-2.5">TEACHER FEEDBACK</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-light)]">
                {filteredExams.length > 0 ? (
                  filteredExams.map((r, i) => (
                    <tr key={r.resultId || i}>
                      <td className="px-3 py-2.5 text-[var(--slate-700)]"><strong>{r.subject}</strong></td>
                      <td className="px-3 py-2.5 text-[var(--slate-700)]">{r.assessmentName}</td>
                      <td className="px-3 py-2.5 text-[var(--slate-700)]">
                        {r.date ? new Date(r.date).toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'}
                      </td>
                      <td className="px-3 py-2.5 text-[var(--slate-700)]">{r.score} / {r.maxScore || 100}</td>
                      <td className="px-3 py-2.5 text-[var(--slate-700)]"><strong>{r.percentage}%</strong></td>
                      <td className="px-3 py-2.5"><span className={gradeBadgeClass(r.grade)}>{r.grade}</span></td>
                      <td className="px-3 py-2.5 text-[var(--slate-700)]">{r.feedbackText || 'No written feedback yet'}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-3 py-6 text-center text-[var(--slate-400)]">
                      No exam results match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}

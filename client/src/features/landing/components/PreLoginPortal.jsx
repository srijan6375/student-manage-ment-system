import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  Sun,
  Moon,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  ShieldCheck,
  BookOpen,
  FileText,
  BellRing,
  ClipboardCheck,
  Award,
  CalendarDays,
  FileCheck2,
  ScrollText,
  Lock,
  CheckCircle2,
  X,
  Building2,
  ExternalLink
} from 'lucide-react';

const UNIVERSITY_GALLERY_SLIDES = [
  {
    id: 'campus-main',
    tag: 'University Campus',
    title: 'Aster Institute · Academic & Examination Portal',
    description: 'Central examination & academic portal integrating continuous internal evaluations, attendance, timetables, and encrypted marksheets.',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=85',
    ctaLabel: 'Open Student Portal',
    targetRole: 'Student'
  },
  {
    id: 'exam-center',
    tag: 'Pre-Exam & Post-Exam Hub',
    title: 'Online Examination Form Fill-Up & Grade Cards',
    description: 'Role-gated portal for form verification, admit card schedules, PPR/PPS applications, and semester result publishing.',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=85',
    ctaLabel: 'Teacher Log in',
    targetRole: 'Teacher'
  },
  {
    id: 'research-labs',
    tag: 'Department Governance',
    title: 'Multi-Department Academic Controls',
    description: 'Dynamic session management, faculty allocations, capacity governance, and real-time analytics across every department.',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=85',
    ctaLabel: 'Admin Log in',
    targetRole: 'Admin'
  },
  {
    id: 'convocation-library',
    tag: 'Student Services',
    title: 'Transcripts, Provisional Certificates & Archive Vault',
    description: 'Guided student requests for certificates, duplicate grade cards, and syllabus access backed by live academic records.',
    image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1600&q=85',
    ctaLabel: 'Enter Members Area',
    targetRole: 'Student'
  }
];

const DEFAULT_UNIVERSITY_NOTICES = [
  {
    id: 'not-exam-form',
    refNo: 'COE/EXM/2026-104',
    category: 'Examination',
    date: 'Nov 2026',
    isNew: true,
    issuer: 'Controller of Examinations',
    title: 'Notice for Semester Examination Form Fill-Up & Continuous Internal Assessment Submission',
    summary: 'All students and department faculty must verify attendance compliance and internal marks before the examination portal lock date.',
    actionRole: 'Student'
  },
  {
    id: 'not-ppr-pps',
    refNo: 'COE/PPR/2026-089',
    category: 'Circular / Letter',
    date: 'Nov 2026',
    isNew: true,
    issuer: 'Academic Registry Wing',
    title: 'Guidelines for Post Publication Review (PPR) & Post Publication Scrutiny (PPS) Applications',
    summary: 'Eligible candidates can review published semester results inside their private Student Portal and submit review requests through department coordinators.',
    actionRole: 'Student'
  },
  {
    id: 'not-teacher-sched',
    refNo: 'ACAD/TT/2026-062',
    category: 'Schedule',
    date: 'Nov 2026',
    isNew: false,
    issuer: 'Faculty Examination Cell',
    title: 'Faculty Circular: Timetable Publishing & Practical Lab Assessment Windows',
    summary: 'Department teachers can configure class schedules by academic session and upload verified evaluation marksheets directly from Teacher Portal.',
    actionRole: 'Teacher'
  },
  {
    id: 'not-nep-syllabi',
    refNo: 'REG/NEP/2026-041',
    category: 'Circular / Letter',
    date: 'Oct 2026',
    isNew: false,
    issuer: 'Board of Studies',
    title: 'Updated AICTE & NEP-2020 Credit Structure and Course Code Mapping Letter',
    summary: 'Review updated subject credits, pass thresholds, and academic session limits configured under Governance.',
    actionRole: 'Admin'
  }
];

const UNIVERSITY_APPLICATIONS = [
  {
    id: 'app-provisional',
    title: 'Provisional Certificate',
    subtitle: 'Apply after final semester clearance & marksheet release.',
    icon: Award,
    checklist: [
      'Student Registration Number (STU-...) verified in session roster',
      'All semester grades and credit requirements cleared',
      'Upload verification request from Student Portal Hub'
    ],
    targetRole: 'Student'
  },
  {
    id: 'app-transcript',
    title: 'Official Transcripts',
    subtitle: 'Academic transcript issuance & verification courier norms.',
    icon: ScrollText,
    checklist: [
      'Complete semester grade cards available inside Student Results',
      'Include institution destination & valid Registration No.',
      'Faculty/Admin verification logged with audit timestamp'
    ],
    targetRole: 'Student'
  },
  {
    id: 'app-duplicate-grade',
    title: 'Duplicate Grade Card',
    subtitle: 'Re-issue request for damaged or lost semester grade sheets.',
    icon: FileCheck2,
    checklist: [
      'Download digital released marksheet anytime inside Student Portal',
      'Use Student Registration Number for verified duplicate copy',
      'Subject to Teacher/Admin authorization clearance'
    ],
    targetRole: 'Student'
  },
  {
    id: 'app-ppr-pps',
    title: 'PPR / PPS Scrutiny',
    subtitle: 'Post-publication review and answer script scrutiny notice.',
    icon: ClipboardCheck,
    checklist: [
      'Open your private semester result breakdown in Student Log in',
      'Submit scrutiny request to Department Teacher within deadline',
      'Track updated evaluation score after faculty review'
    ],
    targetRole: 'Student'
  },
  {
    id: 'app-exam-form',
    title: 'Online Exam Form Fill-Up',
    subtitle: 'Pre-exam semester form fill-up, subject verification & admit eligibility.',
    icon: CalendarDays,
    isInteractiveExamForm: true,
    checklist: [
      'Select semester session, department, and examination category',
      'Verify subject papers & continuous assessment eligibility',
      'Generate exam form reference ticket & sign in via Student Portal'
    ],
    targetRole: 'Student'
  },
  {
    id: 'app-admit-card',
    title: 'Admit Card & Schedule',
    subtitle: 'Download examination routines, seating & hall allocation.',
    icon: ClipboardCheck,
    checklist: [
      'Check class timetable and hall allocation under Schedule',
      'Verify minimum attendance percentage recorded by Faculty',
      'Confirm academic session & subject enrollment details'
    ],
    targetRole: 'Student'
  },
  {
    id: 'app-syllabus',
    title: 'NEP 2020 & Exam Syllabus',
    subtitle: 'Access course curriculum, credits, and internal policy docs.',
    icon: BookOpen,
    checklist: [
      'Browse active courses, credits, and study resources in Student Hub',
      'Teachers publish study notes & assignments directly per session',
      'Admin manages university governance limits & departments'
    ],
    targetRole: 'Teacher'
  }
];

export default function PreLoginPortal({
  branding = { name: 'aster', tagline: 'INSTITUTE' },
  theme = 'light',
  onToggleTheme,
  isColorFlowActive = true,
  onToggleColorFlow,
  academicTerm = 'Fall 2026',
  upcomingNotice = '',
  announcements = [],
  coursesCount = 0,
  courses = [],
  departments = ['Mathematics', 'Science', 'Technology', 'Humanities', 'Arts'],
  hasExistingUsers = true,
  lastPortalRole = '',
  onEnterAuth
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [slideImgFailed, setSlideImgFailed] = useState({});
  const [noticeCategory, setNoticeCategory] = useState('All');
  const [noticeQuery, setNoticeQuery] = useState('');
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [selectedApp, setSelectedApp] = useState(null);

  const [isExamFormOpen, setIsExamFormOpen] = useState(false);
  const [examRegNo, setExamRegNo] = useState('');
  const [examCandidateName, setExamCandidateName] = useState('');
  const [examDepartment, setExamDepartment] = useState(() => departments[0] || 'Computer Science');
  const [examType, setExamType] = useState('Regular Semester Exam');
  const [selectedPaperIds, setSelectedPaperIds] = useState(() =>
    (Array.isArray(courses) ? courses.slice(0, 4).map((c) => c.id || c.code) : [])
  );
  const [examDeclared, setExamDeclared] = useState(false);
  const [examReceiptRef, setExamReceiptRef] = useState('');

  const availableCourses = useMemo(() => {
    if (Array.isArray(courses) && courses.length > 0) return courses;
    return [
      { id: 'MAT-101', code: 'MAT-101', title: 'Engineering Mathematics I', credits: 4 },
      { id: 'CSC-201', code: 'CSC-201', title: 'Data Structures & Algorithms', credits: 4 },
      { id: 'PHY-102', code: 'PHY-102', title: 'Applied Physics', credits: 3 },
      { id: 'HUM-105', code: 'HUM-105', title: 'Technical Communication', credits: 2 }
    ];
  }, [courses]);

  const toggleExamPaper = (paperId) => {
    setSelectedPaperIds((prev) =>
      prev.includes(paperId) ? prev.filter((id) => id !== paperId) : [...prev, paperId]
    );
  };

  const handleOpenExamForm = () => {
    setExamReceiptRef('');
    setSelectedPaperIds((prev) =>
      prev.length > 0 ? prev : availableCourses.slice(0, 4).map((c) => c.id || c.code)
    );
    setIsExamFormOpen(true);
  };

  const handleSubmitExamForm = (e) => {
    e.preventDefault();
    if (!examRegNo.trim() || !examCandidateName.trim() || selectedPaperIds.length === 0 || !examDeclared) return;
    const code = `FRM-${academicTerm.replace(/[^0-9]/g, '') || '2026'}-${Math.floor(1000 + Math.random() * 9000)}`;
    setExamReceiptRef(code);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % UNIVERSITY_GALLERY_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const combinedNotices = useMemo(() => {
    const dynamicItems = (Array.isArray(announcements) ? announcements : []).slice(0, 6).map((a, idx) => ({
      id: `dyn_${a.id || idx}`,
      refNo: `PORTAL/${academicTerm.replace(/\s+/g, '')}/${String(idx + 1).padStart(2, '0')}`,
      category: a.priority === 'high' ? 'Examination' : 'Circular / Letter',
      date: a.date || 'Recent',
      isNew: idx === 0,
      issuer: a.author || 'Academic Office',
      title: a.title || 'Portal Announcement',
      summary: a.message || a.description || upcomingNotice || 'Official update published from the institutional portal.',
      actionRole: 'Student'
    }));
    const merged = [...dynamicItems, ...DEFAULT_UNIVERSITY_NOTICES];
    return merged.filter((item) => {
      const catMatch = noticeCategory === 'All' || item.category === noticeCategory;
      const q = noticeQuery.trim().toLowerCase();
      const qMatch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.refNo.toLowerCase().includes(q) ||
        item.issuer.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [announcements, academicTerm, upcomingNotice, noticeCategory, noticeQuery]);

  const slides = useMemo(() => {
    if (!branding?.heroImageUrl) return UNIVERSITY_GALLERY_SLIDES;
    return UNIVERSITY_GALLERY_SLIDES.map((s, idx) =>
      idx === 0 ? { ...s, image: branding.heroImageUrl } : s
    );
  }, [branding?.heroImageUrl]);

  const activeSlide = slides[slideIdx];
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      className="relative flex min-h-dvh w-full flex-col overflow-x-clip pb-6 text-[var(--slate-800)]"
      style={{
        background:
          'radial-gradient(circle at 12% 10%, var(--flow-color-1, rgba(99, 102, 241, 0.14)) 0%, transparent 48%), radial-gradient(circle at 88% 82%, var(--flow-color-2, rgba(236, 72, 153, 0.12)) 0%, transparent 48%), linear-gradient(135deg, var(--bg-app) 0%, var(--bg-app-stop-2, var(--bg-app)) 55%, var(--bg-app-stop-3, var(--bg-app)) 100%)'
      }}
    >
      <div className={`ambient-full-backdrop ${isColorFlowActive ? 'active' : ''}`} />

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 flex w-full items-center justify-between gap-3.5 border-b border-white/65 bg-white/75 px-3 py-2.5 shadow-sm backdrop-blur-xl sm:px-6 dark:border-slate-400/20 dark:bg-slate-900/80">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] bg-[var(--primary-600)] shadow-[0_2px_8px_rgba(79,70,229,0.3)]">
            {branding?.logoUrl ? (
              <img
                src={branding.logoUrl}
                alt={`${branding.name || 'aster'} Logo`}
                className="block h-full w-full rounded-[inherit] object-cover"
              />
            ) : (
              <svg viewBox="0 0 24 24" fill="none" className="h-[22px] w-[22px]">
                <path
                  d="M12 2L14.2 8.5L20.5 10.5L14.2 12.5L12 19L9.8 12.5L3.5 10.5L9.8 8.5L12 2Z"
                  fill="white"
                />
              </svg>
            )}
          </div>
          <div className="min-w-0">
            <div className="truncate font-[var(--font-heading)] text-base font-extrabold tracking-tight text-[var(--slate-900)]">
              {branding.name || 'aster'} · {branding.tagline || 'INSTITUTE'}
            </div>
            <div className="truncate text-[10.5px] font-bold uppercase tracking-wider text-[var(--primary-600)]">
              Academic &amp; Examination Portal · {academicTerm}
            </div>
          </div>
        </div>

        <nav className="hidden items-center gap-1.5 rounded-full border border-white/75 bg-slate-100/75 p-1 lg:flex dark:border-slate-400/20 dark:bg-slate-800/75" aria-label="Portal sections">
          {[
            ['university-gallery', 'University Images'],
            ['members-area', 'Members Area'],
            ['letters-notices', 'Letters & Notices'],
            ['applications-area', 'Applications']
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollToSection(id)}
              className="whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold text-[var(--slate-600)] transition hover:bg-white/90 hover:text-[var(--primary-600)] dark:hover:bg-slate-700/85"
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {onToggleColorFlow && (
            <button
              type="button"
              onClick={onToggleColorFlow}
              title={isColorFlowActive ? '10-bit Color Flow: ON' : '10-bit Color Flow: OFF'}
              aria-label="Toggle Color Flow"
              className={`inline-flex h-8.5 w-8.5 items-center justify-center rounded-full border bg-[var(--bg-surface)] transition hover:-translate-y-0.5 hover:border-[var(--primary-400)] ${
                isColorFlowActive
                  ? 'border-[var(--primary-400)] text-[var(--primary-600)]'
                  : 'border-[var(--border-light)] text-[var(--slate-600)]'
              }`}
            >
              <Sparkles size={15} />
            </button>
          )}
          <button
            type="button"
            onClick={onToggleTheme}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            aria-label="Toggle theme"
            className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-full border border-[var(--border-light)] bg-[var(--bg-surface)] text-[var(--slate-600)] transition hover:-translate-y-0.5 hover:border-[var(--primary-400)] hover:text-[var(--slate-900)]"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </header>

      {/* Official Notice Ticker */}
      <div
        className="group relative z-[2] flex w-full items-center overflow-hidden border-b border-white/20 text-xs font-semibold text-white"
        style={{
          background: 'linear-gradient(90deg, var(--primary-700) 0%, var(--primary-600) 50%, var(--primary-700) 100%)'
        }}
        role="region"
        aria-label="Latest notices ticker"
      >
        <div className="flex shrink-0 items-center gap-1.5 border-r border-white/20 bg-slate-900/30 px-3.5 py-2 text-[11px] font-extrabold uppercase tracking-wider">
          <BellRing size={13} />
          <span>Exam Updates</span>
        </div>
        <div className="flex-1 overflow-hidden whitespace-nowrap px-3.5 py-2">
          <div className="inline-flex items-center gap-9 [animation:tickerScroll_28s_linear_infinite] group-hover:[animation-play-state:paused]">
            {[...combinedNotices.slice(0, 4), ...combinedNotices.slice(0, 4)].map((notice, i) => (
              <span
                key={`${notice.id}_${i}`}
                onClick={() => setSelectedNotice(notice)}
                className="inline-flex cursor-pointer items-center gap-2 hover:underline"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-yellow-300" />
                <span>
                  [{notice.refNo}] {notice.title}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-[2] mx-auto flex w-full max-w-[1260px] flex-col gap-5.5 px-3.5 pt-5 pb-4 sm:px-7">
        {/* SECTION 1: UNIVERSITY IMAGE AREA + QUICK SUMMARY */}
        <section id="university-gallery" className="grid grid-cols-1 items-stretch gap-4.5 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.9fr)]" aria-label="University Image Showcase">
          <div className="group relative flex min-h-[265px] flex-col justify-end overflow-hidden rounded-3xl border border-white/65 bg-slate-900 shadow-xl sm:min-h-[320px] dark:border-slate-400/20">
            {!slideImgFailed[activeSlide.id] ? (
              <img
                src={activeSlide.image}
                alt={activeSlide.title}
                className="absolute inset-0 h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-[1.02]"
                loading="eager"
                onError={() => setSlideImgFailed((prev) => ({ ...prev, [activeSlide.id]: true }))}
              />
            ) : (
              <div
                className="absolute inset-0 h-full w-full"
                style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 45%, #4f46e5 100%)' }}
              />
            )}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(15, 23, 42, 0.14) 0%, rgba(15, 23, 42, 0.45) 48%, rgba(15, 23, 42, 0.92) 100%), radial-gradient(circle at 85% 20%, rgba(99, 102, 241, 0.35), transparent 55%)'
              }}
            />

            <div className="absolute top-4 right-4 left-4 z-[2] flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-slate-900/55 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md">
                <Building2 size={13} />
                <span>{activeSlide.tag}</span>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setSlideIdx((prev) => (prev - 1 + UNIVERSITY_GALLERY_SLIDES.length) % UNIVERSITY_GALLERY_SLIDES.length)
                  }
                  aria-label="Previous campus image"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-slate-900/55 text-white transition hover:scale-105 hover:bg-[var(--primary-600)]"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIdx((prev) => (prev + 1) % UNIVERSITY_GALLERY_SLIDES.length)}
                  aria-label="Next campus image"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-slate-900/55 text-white transition hover:scale-105 hover:bg-[var(--primary-600)]"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className="relative z-[2] p-5.5 text-white sm:p-6">
              <h2 className="font-[var(--font-heading)] text-xl font-extrabold leading-tight tracking-tight sm:text-2xl">
                {activeSlide.title}
              </h2>
              <p className="mt-1.5 max-w-[60ch] text-[13px] leading-relaxed text-slate-100/90">
                {activeSlide.description}
              </p>
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-1.5">
                  {UNIVERSITY_GALLERY_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`View slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === slideIdx ? 'w-5.5 bg-white' : 'w-2 bg-white/40'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/35 bg-[var(--primary-600)] px-3.5 py-2 text-xs font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:brightness-110"
                  onClick={() => onEnterAuth('signin', activeSlide.targetRole)}
                >
                  <span>{activeSlide.ctaLabel}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>

          <aside className="flex flex-col justify-between gap-3.5 rounded-3xl border border-white/80 bg-white/90 p-5 shadow-lg dark:border-slate-400/20 dark:bg-slate-900/80">
            <div>
              <h3 className="font-[var(--font-heading)] text-[16.5px] font-extrabold text-[var(--slate-900)]">
                Examination &amp; Academic Command Center
              </h3>
              <p className="mt-1 text-[12.5px] text-[var(--slate-500)]">
                Unified university gateway before portal authentication. Inspect official notices, certificates, and select your role below.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-white/70 bg-white/60 px-3 py-2.5 dark:border-slate-400/15 dark:bg-slate-800/65">
                <div className="font-[var(--font-heading)] text-[17px] font-extrabold text-[var(--primary-600)]">{academicTerm}</div>
                <div className="text-[11px] font-semibold text-[var(--slate-500)]">Active Session</div>
              </div>
              <div className="rounded-xl border border-white/70 bg-white/60 px-3 py-2.5 dark:border-slate-400/15 dark:bg-slate-800/65">
                <div className="font-[var(--font-heading)] text-[17px] font-extrabold text-[var(--primary-600)]">{Math.max(coursesCount, 6)}</div>
                <div className="text-[11px] font-semibold text-[var(--slate-500)]">Examination Subjects</div>
              </div>
              <div className="rounded-xl border border-white/70 bg-white/60 px-3 py-2.5 dark:border-slate-400/15 dark:bg-slate-800/65">
                <div className="font-[var(--font-heading)] text-[17px] font-extrabold text-[var(--primary-600)]">{combinedNotices.length}</div>
                <div className="text-[11px] font-semibold text-[var(--slate-500)]">Letters &amp; Circulars</div>
              </div>
              <button
                type="button"
                onClick={handleOpenExamForm}
                className="rounded-xl border border-white/70 bg-white/60 px-3 py-2.5 text-left transition hover:border-[var(--primary-400)] dark:border-slate-400/15 dark:bg-slate-800/65"
              >
                <div className="font-[var(--font-heading)] text-[17px] font-extrabold text-[var(--primary-600)]">Form Fill-Up</div>
                <div className="text-[11px] font-semibold text-[var(--slate-500)]">Open Online Exam Form</div>
              </button>
            </div>

            {upcomingNotice && (
              <div className="rounded-xl border border-[var(--border-light)] bg-[var(--slate-50)] px-3 py-2.5 text-xs leading-relaxed text-[var(--slate-600)]">
                <strong>Upcoming Assessment:</strong> {upcomingNotice}
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--primary-600)] px-3.5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:brightness-110"
                onClick={handleOpenExamForm}
              >
                <CalendarDays size={14} />
                <span>Online Exam Form Fill-Up</span>
              </button>
              <button
                type="button"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs font-bold text-[var(--slate-700)] transition hover:border-[var(--primary-400)]"
                onClick={() => onEnterAuth('signin', 'Student')}
              >
                <BookOpen size={14} />
                <span>Student Results &amp; Log in</span>
              </button>
            </div>
          </aside>
        </section>

        {/* SECTION 2: MEMBERS AREA — STUDENT / TEACHER / ADMIN PORTALS */}
        <section id="members-area" aria-label="Members Area Login Options">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-2.5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-[var(--primary-200)] bg-[var(--primary-50)] text-[var(--primary-600)]">
                <Lock size={17} />
              </span>
              <div>
                <h2 className="font-[var(--font-heading)] text-lg font-extrabold tracking-tight text-[var(--slate-900)]">
                  Members Area
                </h2>
                <p className="text-[12.5px] text-[var(--slate-500)]">
                  Select your portal to open the role-restricted authentication screen (Student, Teacher, or Admin Log in).
                </p>
              </div>
            </div>
            {!hasExistingUsers && (
              <button
                type="button"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-light)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--slate-700)]"
                onClick={() => onEnterAuth('signup', 'Admin')}
              >
                <span>First-Time Admin Vault Setup</span>
                <ArrowRight size={13} />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* Student Portal */}
            <article className="flex flex-col justify-between gap-3.5 rounded-[22px] border border-white/60 bg-white/45 p-5 shadow-lg backdrop-blur-xl transition hover:-translate-y-1 hover:border-[var(--primary-400)] dark:border-white/15 dark:bg-slate-900/50">
              <div>
                <div className="flex items-center justify-between gap-2.5">
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] text-white shadow-md"
                    style={{ background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)' }}
                  >
                    <BookOpen size={20} />
                  </span>
                  <span className="rounded-full border border-[var(--primary-200)] bg-[var(--primary-50)] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[var(--primary-700)] dark:text-indigo-300">
                    {lastPortalRole === 'Student' ? 'Last Logged-In Portal' : 'Candidates & Exam'}
                  </span>
                </div>
                <h3 className="mt-2 font-[var(--font-heading)] text-[17px] font-extrabold text-[var(--slate-900)]">
                  Student Portal · Log in
                </h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--slate-600)]">
                  Private dashboard strictly scoped to your own semester results, attendance register, weekly schedule, and learning progress.
                </p>
              </div>
              <ul className="flex flex-col gap-1.5 text-xs text-[var(--slate-600)]">
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="shrink-0 text-[var(--primary-600)]" /> View private results &amp; download CSV reports</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="shrink-0 text-[var(--primary-600)]" /> Check attendance, schedules &amp; study notes</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="shrink-0 text-[var(--primary-600)]" /> Scoped strictly to your own student account</li>
              </ul>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onEnterAuth('signin', 'Student')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[13px] border border-white/40 px-4 py-2.5 text-[13px] font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110"
                  style={{ background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.92) 0%, rgba(79, 70, 229, 0.92) 55%, rgba(99, 102, 241, 0.95) 100%)' }}
                >
                  <span>Open Student Log in</span>
                  <ArrowRight size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => onEnterAuth('signup', 'Student')}
                  className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--primary-600)] transition hover:border-[var(--primary-400)]"
                >
                  New Student? Sign Up
                </button>
              </div>
            </article>

            {/* Teacher Portal */}
            <article className="flex flex-col justify-between gap-3.5 rounded-[22px] border border-white/60 bg-white/45 p-5 shadow-lg backdrop-blur-xl transition hover:-translate-y-1 hover:border-[var(--primary-400)] dark:border-white/15 dark:bg-slate-900/50">
              <div>
                <div className="flex items-center justify-between gap-2.5">
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] text-white shadow-md"
                    style={{ background: 'linear-gradient(135deg, #059669 0%, #0d9488 100%)' }}
                  >
                    <GraduationCap size={20} />
                  </span>
                  <span className="rounded-full border border-[var(--primary-200)] bg-[var(--primary-50)] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[var(--primary-700)] dark:text-indigo-300">
                    {lastPortalRole === 'Teacher' ? 'Last Logged-In Portal' : 'Faculty & Evaluation'}
                  </span>
                </div>
                <h3 className="mt-2 font-[var(--font-heading)] text-[17px] font-extrabold text-[var(--slate-900)]">
                  Teacher Portal · Log in
                </h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--slate-600)]">
                  Conduct session evaluations, manage assigned class attendance, view student rosters, and publish feedback.
                </p>
              </div>
              <ul className="flex flex-col gap-1.5 text-xs text-[var(--slate-600)]">
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="shrink-0 text-emerald-600" /> Assigned class attendance sheet &amp; export</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="shrink-0 text-emerald-600" /> Student results, grades &amp; faculty feedback</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="shrink-0 text-emerald-600" /> Scoped strictly to faculty tasks</li>
              </ul>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onEnterAuth('signin', 'Teacher')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[13px] border border-white/40 px-4 py-2.5 text-[13px] font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110"
                  style={{ background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.92) 0%, rgba(13, 148, 136, 0.92) 55%, rgba(20, 184, 166, 0.95) 100%)' }}
                >
                  <span>Open Teacher Log in</span>
                  <ArrowRight size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => onEnterAuth('signup', 'Teacher')}
                  className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-emerald-600 transition hover:border-emerald-400"
                >
                  New Teacher? Sign Up
                </button>
              </div>
            </article>

            {/* Admin Portal */}
            <article className="flex flex-col justify-between gap-3.5 rounded-[22px] border border-white/60 bg-white/45 p-5 shadow-lg backdrop-blur-xl transition hover:-translate-y-1 hover:border-[var(--primary-400)] dark:border-white/15 dark:bg-slate-900/50">
              <div>
                <div className="flex items-center justify-between gap-2.5">
                  <span
                    className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] text-white shadow-md"
                    style={{ background: 'linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)' }}
                  >
                    <ShieldCheck size={20} />
                  </span>
                  <span className="rounded-full border border-[var(--primary-200)] bg-[var(--primary-50)] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-[var(--primary-700)] dark:text-indigo-300">
                    {lastPortalRole === 'Admin' ? 'Last Logged-In Portal' : 'University Governance'}
                  </span>
                </div>
                <h3 className="mt-2 font-[var(--font-heading)] text-[17px] font-extrabold text-[var(--slate-900)]">
                  Admin Portal · Log in
                </h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--slate-600)]">
                  Manage courses, sections, departments, faculty directory, student admissions, and institute branding.
                </p>
              </div>
              <ul className="flex flex-col gap-1.5 text-xs text-[var(--slate-600)]">
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="shrink-0 text-violet-600" /> Courses, sections &amp; faculty governance</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="shrink-0 text-violet-600" /> Institute branding &amp; ImageKit landing controls</li>
                <li className="flex items-center gap-2"><CheckCircle2 size={13} className="shrink-0 text-violet-600" /> Scoped strictly to administrative tasks</li>
              </ul>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => onEnterAuth('signin', 'Admin')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[13px] border border-white/40 px-4 py-2.5 text-[13px] font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110"
                  style={{ background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.92) 0%, rgba(79, 70, 229, 0.92) 55%, rgba(109, 40, 217, 0.95) 100%)' }}
                >
                  <span>Open Admin Log in</span>
                  <ArrowRight size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => onEnterAuth('signup', 'Admin')}
                  className="w-full rounded-xl border border-[var(--border-light)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-violet-600 transition hover:border-violet-400"
                >
                  New Admin? Sign Up
                </button>
              </div>
            </article>
          </div>
        </section>

        {/* SECTION 3: LETTERS & NOTICES + APPLICATIONS */}
        <section className="grid grid-cols-1 items-start gap-4.5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)]">
          {/* Letters & Notices Area */}
          <div id="letters-notices" className="rounded-[22px] border border-white/60 bg-white/45 p-5 shadow-lg backdrop-blur-xl dark:border-white/15 dark:bg-slate-900/50">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-[var(--primary-200)] bg-[var(--primary-50)] text-[var(--primary-600)]">
                <BellRing size={17} />
              </span>
              <div>
                <h2 className="font-[var(--font-heading)] text-lg font-extrabold tracking-tight text-[var(--slate-900)]">
                  Letters &amp; Notices
                </h2>
                <p className="text-[12.5px] text-[var(--slate-500)]">
                  Official university circulars, exam schedules &amp; form notifications.
                </p>
              </div>
            </div>

            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {['All', 'Examination', 'Circular / Letter', 'Schedule'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setNoticeCategory(cat)}
                    className={`rounded-full border px-3 py-1 text-[11.5px] font-semibold transition ${
                      noticeCategory === cat
                        ? 'border-[var(--primary-600)] bg-[var(--primary-600)] text-white'
                        : 'border-[var(--border-light)] bg-white/65 text-[var(--slate-600)] dark:bg-slate-800/65'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <input
                type="search"
                value={noticeQuery}
                onChange={(e) => setNoticeQuery(e.target.value)}
                placeholder="Search circulars..."
                aria-label="Search letters and notices"
                className="min-w-[170px] max-w-[240px] flex-1 rounded-full border border-[var(--border-light)] bg-white/75 px-3 py-1.5 text-[12.5px] text-[var(--slate-800)] outline-none focus:border-[var(--primary-500)] dark:bg-slate-800/75"
              />
            </div>

            <div className="flex max-h-[390px] flex-col gap-2.5 overflow-y-auto pr-1">
              {combinedNotices.length === 0 ? (
                <div className="rounded-xl border border-[var(--border-light)] bg-[var(--slate-50)] px-3 py-2.5 text-xs text-[var(--slate-600)]">
                  No notices match your filter.
                </div>
              ) : (
                combinedNotices.map((notice) => (
                  <button
                    key={notice.id}
                    type="button"
                    onClick={() => setSelectedNotice(notice)}
                    className="flex w-full flex-col gap-1 rounded-2xl border border-white/75 bg-white/65 px-3.5 py-3 text-left transition hover:-translate-y-0.5 hover:border-[var(--primary-400)] hover:bg-white/95 dark:border-slate-400/15 dark:bg-slate-800/60 dark:hover:bg-slate-800/90"
                  >
                    <div className="flex w-full flex-wrap items-center justify-between gap-1.5 text-[11px] text-[var(--slate-500)]">
                      <span>
                        <strong>{notice.refNo}</strong> · {notice.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        {notice.isNew && (
                          <span className="inline-flex items-center rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-extrabold tracking-wide text-red-600">
                            NEW
                          </span>
                        )}
                        <span>{notice.date}</span>
                      </span>
                    </div>
                    <div className="text-[13.5px] font-bold leading-snug text-[var(--slate-900)]">{notice.title}</div>
                    <div className="text-[11.5px] text-[var(--slate-500)]">Issued by: {notice.issuer}</div>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Applications & Services Area */}
          <div id="applications-area" className="rounded-[22px] border border-white/60 bg-white/45 p-5 shadow-lg backdrop-blur-xl dark:border-white/15 dark:bg-slate-900/50">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-xl border border-[var(--primary-200)] bg-[var(--primary-50)] text-[var(--primary-600)]">
                <FileText size={17} />
              </span>
              <div>
                <h2 className="font-[var(--font-heading)] text-lg font-extrabold tracking-tight text-[var(--slate-900)]">
                  Applications &amp; Exam Services
                </h2>
                <p className="text-[12.5px] text-[var(--slate-500)]">
                  Certificates, transcripts, PPR/PPS scrutiny &amp; pre-exam forms.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {UNIVERSITY_APPLICATIONS.map((appItem) => {
                const IconComp = appItem.icon;
                return (
                  <button
                    key={appItem.id}
                    type="button"
                    onClick={() => {
                      if (appItem.isInteractiveExamForm) {
                        handleOpenExamForm();
                      } else {
                        setSelectedApp(appItem);
                      }
                    }}
                    className="flex flex-col gap-1.5 rounded-2xl border border-white/75 bg-white/65 p-3.5 text-left transition hover:-translate-y-0.5 hover:border-[var(--primary-400)] hover:bg-white/95 dark:border-slate-400/15 dark:bg-slate-800/60 dark:hover:bg-slate-800/90"
                  >
                    <span className="inline-flex h-8.5 w-8.5 items-center justify-center rounded-xl bg-[var(--primary-50)] text-[var(--primary-600)]">
                      <IconComp size={17} />
                    </span>
                    <h4 className="text-[13px] font-bold leading-snug text-[var(--slate-900)]">{appItem.title}</h4>
                    <p className="text-[11.5px] leading-snug text-[var(--slate-500)]">{appItem.subtitle}</p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-1 text-[11px] font-bold text-[var(--primary-600)]">
                      <span>View Application Steps</span>
                      <ExternalLink size={12} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer Quick Links */}
      <footer className="mx-auto mt-2 flex w-full max-w-[1260px] flex-wrap items-center justify-between gap-2.5 px-3.5 pt-3.5 pb-1.5 text-xs text-[var(--slate-500)] sm:px-7">
        <span>
          © {new Date().getFullYear()} {branding.name || 'aster'} {branding.tagline || 'INSTITUTE'} · Academic Portal
        </span>
        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="font-semibold text-[var(--primary-600)] hover:underline" onClick={() => onEnterAuth('signin', 'Student')}>Student Log in</button>
          <button type="button" className="font-semibold text-[var(--primary-600)] hover:underline" onClick={() => onEnterAuth('signin', 'Teacher')}>Teacher Log in</button>
          <button type="button" className="font-semibold text-[var(--primary-600)] hover:underline" onClick={() => onEnterAuth('signin', 'Admin')}>Admin Log in</button>
        </div>
      </footer>

      {/* Notice Reader Modal */}
      {selectedNotice && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-xs" onClick={() => setSelectedNotice(null)}>
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-light)] px-5.5 py-4">
              <div>
                <h2 className="font-[var(--font-heading)] text-base font-bold text-[var(--slate-900)]">{selectedNotice.title}</h2>
                <p className="mt-0.5 text-xs text-[var(--slate-500)]">
                  {selectedNotice.refNo} · {selectedNotice.issuer} · {selectedNotice.date}
                </p>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSelectedNotice(null)} aria-label="Close">
                <X size={16} />
              </button>
            </div>
            <div className="flex flex-col gap-3.5 px-5.5 py-4.5">
              <div className="rounded-xl border border-[var(--border-light)] bg-[var(--slate-50)] px-3.5 py-3 text-xs leading-relaxed text-[var(--slate-600)]">
                {selectedNotice.summary}
              </div>
              <div className="flex justify-end gap-2.5">
                <button type="button" className="btn btn-secondary" onClick={() => setSelectedNotice(null)}>
                  Close
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    const role = selectedNotice.actionRole || 'Student';
                    setSelectedNotice(null);
                    onEnterAuth('signin', role);
                  }}
                >
                  <span>Log in as {selectedNotice.actionRole || 'Student'}</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Application Guidelines Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-xs" onClick={() => setSelectedApp(null)}>
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-light)] px-5.5 py-4">
              <div>
                <h2 className="font-[var(--font-heading)] text-base font-bold text-[var(--slate-900)]">{selectedApp.title}</h2>
                <p className="mt-0.5 text-xs text-[var(--slate-500)]">{selectedApp.subtitle}</p>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSelectedApp(null)} aria-label="Close">
                <X size={16} />
              </button>
            </div>
            <div className="flex flex-col gap-3.5 px-5.5 py-4.5">
              <ul className="flex flex-col gap-2 text-xs text-[var(--slate-600)]">
                {selectedApp.checklist.map((step, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="shrink-0 text-[var(--primary-600)]" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-end gap-2.5">
                <button type="button" className="btn btn-secondary" onClick={() => setSelectedApp(null)}>
                  Close
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    const role = selectedApp.targetRole || 'Student';
                    setSelectedApp(null);
                    onEnterAuth('signin', role);
                  }}
                >
                  <span>Proceed to {selectedApp.targetRole || 'Student'} Log in</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Online Examination Form Fill-Up Modal */}
      {isExamFormOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/65 p-4 backdrop-blur-xs" onClick={() => setIsExamFormOpen(false)}>
          <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-light)] px-5.5 py-4">
              <div>
                <h2 className="font-[var(--font-heading)] text-base font-bold text-[var(--slate-900)]">
                  Online Examination Form Fill-Up ({academicTerm})
                </h2>
                <p className="mt-0.5 text-xs text-[var(--slate-500)]">
                  Verify registration details, select examination papers, and generate your pre-exam reference.
                </p>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setIsExamFormOpen(false)} aria-label="Close">
                <X size={16} />
              </button>
            </div>

            {examReceiptRef ? (
              <div className="flex flex-col gap-3.5 px-5.5 py-5">
                <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
                  <span>
                    Pre-Exam Form Preview Prepared · Reference <strong>{examReceiptRef}</strong>
                  </span>
                </div>
                <div className="rounded-xl border border-[var(--border-light)] bg-[var(--slate-50)] px-3.5 py-3 text-xs leading-relaxed text-[var(--slate-600)]">
                  <div><strong>Candidate:</strong> {examCandidateName} ({examRegNo})</div>
                  <div><strong>Department &amp; Type:</strong> {examDepartment} · {examType}</div>
                  <div><strong>Selected Subjects:</strong> {selectedPaperIds.length} paper(s)</div>
                </div>
                <div className="flex flex-wrap justify-end gap-2.5">
                  <button type="button" className="btn btn-secondary" onClick={() => setExamReceiptRef('')}>
                    Edit Form Details
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      setIsExamFormOpen(false);
                      onEnterAuth('signin', 'Student');
                    }}
                  >
                    <span>Confirm via Student Log in</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitExamForm} className="flex flex-col gap-3 px-5.5 py-4.5">
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-[var(--slate-700)]" htmlFor="exam-form-regno">University Reg. / Roll No. *</label>
                    <input
                      id="exam-form-regno"
                      type="text"
                      className="text-input mt-1 w-full"
                      value={examRegNo}
                      onChange={(e) => setExamRegNo(e.target.value)}
                      placeholder="e.g. STU-1002"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[var(--slate-700)]" htmlFor="exam-form-name">Candidate Full Name *</label>
                    <input
                      id="exam-form-name"
                      type="text"
                      className="text-input mt-1 w-full"
                      value={examCandidateName}
                      onChange={(e) => setExamCandidateName(e.target.value)}
                      placeholder="Enter candidate name"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-[var(--slate-700)]" htmlFor="exam-form-dept">Department / Stream</label>
                    <select
                      id="exam-form-dept"
                      className="select-input mt-1 w-full"
                      value={examDepartment}
                      onChange={(e) => setExamDepartment(e.target.value)}
                    >
                      {departments.map((dep) => (
                        <option key={dep} value={dep}>{dep}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-[var(--slate-700)]" htmlFor="exam-form-type">Examination Type</label>
                    <select
                      id="exam-form-type"
                      className="select-input mt-1 w-full"
                      value={examType}
                      onChange={(e) => setExamType(e.target.value)}
                    >
                      <option value="Regular Semester Exam">Regular Semester Exam</option>
                      <option value="Supplementary / Backlog">Supplementary / Backlog</option>
                      <option value="PPR / PPS Scrutiny">PPR / PPS Scrutiny</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 text-xs font-semibold text-[var(--slate-700)]">
                    Select Examination Papers ({selectedPaperIds.length} selected)
                  </div>
                  <div className="flex max-h-40 flex-col gap-1.5 overflow-y-auto rounded-xl border border-[var(--border-light)] bg-[var(--slate-50)] p-2">
                    {availableCourses.map((course) => {
                      const pid = course.id || course.code;
                      const checked = selectedPaperIds.includes(pid);
                      return (
                        <label key={pid} className="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1 text-xs hover:bg-[var(--bg-surface)]">
                          <span className="inline-flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleExamPaper(pid)}
                            />
                            <strong>{course.code || pid}</strong> — {course.title || course.name}
                          </span>
                          <span className="text-[11px] text-[var(--slate-500)]">{course.credits || 3} Cr</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <label className="flex cursor-pointer items-start gap-2 text-xs text-[var(--slate-600)]">
                  <input
                    type="checkbox"
                    checked={examDeclared}
                    onChange={(e) => setExamDeclared(e.target.checked)}
                    required
                  />
                  <span>I verify that my attendance and continuous internal assessments qualify for this examination form submission.</span>
                </label>

                <div className="flex flex-wrap justify-end gap-2.5 pt-1">
                  <button type="button" className="btn btn-secondary" onClick={() => setIsExamFormOpen(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={selectedPaperIds.length === 0}>
                    <span>Generate Form Reference</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

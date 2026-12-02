import React, { useState } from 'react';
import {
  Download,
  Search,
  Heart,
  TrendingUp,
  Award,
  Calendar,
  ChevronRight,
  MessageSquare,
  Sparkles,
  ArrowUpRight,
  Check,
  Send,
  AlertCircle,
  Plus,
  Pencil,
  Trash2,
  Table,
  User,
  GraduationCap,
  SlidersHorizontal,
  ChevronLeft
} from 'lucide-react';
import { CLASS_AVERAGE_TREND } from '../../../data/portalData';
import EditStudentModal from './EditStudentModal';
import AddStudentModal from './AddStudentModal';
import AddExamModal from './AddExamModal';
import EditExamModal from './EditExamModal';
import EditTrendModal from './EditTrendModal';

export default function StudentsResultsView({
  students,
  setStudents,
  onOpenReportModal,
  showToast,
  workspace = 'admin',
  teacherUser,
  sections = [],
  selectedStudentId: propSelectedStudentId,
  setSelectedStudentId: propSetSelectedStudentId
}) {
  const [internalStudentId, setInternalStudentId] = useState('AST-1024');
  const selectedStudentId = propSelectedStudentId || internalStudentId;
  const setSelectedStudentId = propSetSelectedStudentId || setInternalStudentId;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState(() => {
    if (workspace === 'teacher' && teacherUser?.assignedClass) {
      return teacherUser.assignedClass;
    }
    return 'All classes';
  });
  const [performanceFilter, setPerformanceFilter] = useState('All performance levels');
  const [studentPage, setStudentPage] = useState(1);
  const studentsPerPage = 8;

  // View Mode: 'detail' (Student Profile) vs 'gradebook' (Class Gradebook batch grading)
  const [viewMode, setViewMode] = useState('detail');

  // Modals state
  const [isEditStudentOpen, setIsEditStudentOpen] = useState(false);
  const [studentToEdit, setStudentToEdit] = useState(null);
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const [isAddExamOpen, setIsAddExamOpen] = useState(false);
  const [isEditExamOpen, setIsEditExamOpen] = useState(false);
  const [examToEdit, setExamToEdit] = useState({ exam: null, index: -1 });
  const [isEditTrendOpen, setIsEditTrendOpen] = useState(false);

  // Next exam inline editing
  const [isEditingNextExam, setIsEditingNextExam] = useState(false);
  const [nextExamInput, setNextExamInput] = useState('');

  // Inline student rename
  const [isEditingStudentName, setIsEditingStudentName] = useState(false);
  const [inlineStudentName, setInlineStudentName] = useState('');

  // Class teacher feedback state
  const [newFeedbackText, setNewFeedbackText] = useState('');
  const [feedbackAuthor, setFeedbackAuthor] = useState(
    teacherUser?.name ? `${teacherUser.name.split(' ')[0]}'s feedback` : "Daniel's feedback"
  );
  const [feedbackDate, setFeedbackDate] = useState('Today');
  const [isAddingFeedback, setIsAddingFeedback] = useState(false);

  // Extract unique available sections list
  const availableSections = sections.length > 0
    ? sections.map(s => s.name || s.section)
    : ['Grade 10-A', 'Grade 10-B', 'Grade 11-A'];
  const allSectionNames = Array.from(new Set([
    ...availableSections,
    ...students.map(s => s.section).filter(Boolean)
  ]));

  // Preset Remarks for Class Teacher
  const PRESET_REMARKS = [
    "🌟 Excellent algebra reasoning, Maya. Keep showing each step of your working as we move into quadratic equations.",
    "📈 Demonstrates consistent score growth since August. Strong participation in analytical problem solving.",
    "⚠️ Needs to complete pending homework assignments and revise linear coordinate geometry formulas.",
    "🎯 Outstanding test performance! Strongly recommended for the Mathematics Olympiad clinic.",
    "💡 Active contributor in group problem-solving sessions and lab exercises."
  ];

  // Filter students based on search, section and performance
  const filteredStudents = students.filter(student => {
    // Search filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = student.name.toLowerCase().includes(q);
      const matchId = student.id.toLowerCase().includes(q);
      if (!matchName && !matchId) return false;
    }

    // Dynamic Section filter
    if (selectedClass !== 'All classes' && selectedClass !== 'All Sections') {
      const targetSec = selectedClass.includes('·') ? selectedClass.split('·')[0].trim() : selectedClass;
      if (student.section && student.section !== targetSec && !targetSec.includes(student.section)) {
        return false;
      }
    }

    // Performance filter
    if (performanceFilter === 'Needs support' && student.status !== 'Needs support') return false;
    if (performanceFilter === 'On track' && student.status !== 'On track') return false;
    if (performanceFilter === 'Excelling' && student.status !== 'Excelling') return false;

    return true;
  });

  // Active student object (safely resolved)
  const selectedStudent = students.find(s => s.id === selectedStudentId) || filteredStudents[0] || students[0] || {};

  const totalFiltered = filteredStudents.length;
  const paginatedStudents = filteredStudents.slice(
    (studentPage - 1) * studentsPerPage,
    studentPage * studentsPerPage
  );

  const needsSupportCount = students.filter(s => s.status === 'Needs support').length;

  // Add new student
  const handleAddStudent = (newSt) => {
    setStudents(prev => [newSt, ...prev]);
    setSelectedStudentId(newSt.id);
    showToast(`Enrolled student ${newSt.name} (${newSt.id})`);
  };

  // Update existing student
  const handleSaveStudent = (updatedSt, originalId = updatedSt.id) => {
    setStudents(prev => prev.map(s => (s.id === originalId ? updatedSt : s)));
    if (selectedStudentId === originalId) {
      setSelectedStudentId(updatedSt.id);
    }
    showToast(`✓ Updated profile for ${updatedSt.name} (${updatedSt.id})`);
  };

  // Quick rename student inline
  const handleQuickRenameStudent = (e) => {
    e.preventDefault();
    if (!inlineStudentName.trim()) return;
    const trimmed = inlineStudentName.trim();
    const newInitials = trimmed
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    setStudents(prev =>
      prev.map(s => {
        if (s.id === selectedStudentId) {
          return {
            ...s,
            name: trimmed,
            initials: newInitials
          };
        }
        return s;
      })
    );
    setIsEditingStudentName(false);
    showToast(`Renamed student to "${trimmed}".`);
  };

  // Delete student
  const handleDeleteStudent = (studentId) => {
    if (window.confirm(`Are you sure you want to remove ${selectedStudent.name}?`)) {
      setStudents(prev => prev.filter(s => s.id !== studentId));
      const remaining = students.filter(s => s.id !== studentId);
      if (remaining.length > 0) {
        setSelectedStudentId(remaining[0].id);
      }
      showToast(`Student record removed.`);
    }
  };

  // Quick steppers for attendance and score (Class Teacher grading)
  const handleAdjustScore = (studentId, delta) => {
    setStudents(prev =>
      prev.map(s => {
        if (s.id === studentId) {
          const newScore = Math.max(0, Math.min(100, s.score + delta));
          const newStatus = newScore >= 90 ? 'Excelling' : newScore >= 75 ? 'On track' : 'Needs support';
          return {
            ...s,
            score: newScore,
            status: newStatus
          };
        }
        return s;
      })
    );
    showToast('Score updated.');
  };

  const handleAdjustAttendance = (studentId, delta) => {
    setStudents(prev =>
      prev.map(s => {
        if (s.id === studentId) {
          return {
            ...s,
            attendance: Math.max(0, Math.min(100, s.attendance + delta))
          };
        }
        return s;
      })
    );
    showToast('Attendance updated.');
  };

  const handleQuickStatusChange = (studentId, newStatus) => {
    setStudents(prev =>
      prev.map(s => (s.id === studentId ? { ...s, status: newStatus } : s))
    );
    showToast(`Performance status set to ${newStatus}`);
  };

  // Add exam result to current student
  const handleAddExam = (newExam) => {
    setStudents(prev =>
      prev.map(s => {
        if (s.id === selectedStudentId) {
          return {
            ...s,
            exams: [newExam, ...(s.exams || [])]
          };
        }
        return s;
      })
    );
    showToast(`Recorded ${newExam.subject} assessment for ${selectedStudent.name}`);
  };

  // Save edited exam
  const handleSaveExam = (updatedExam, examIndex) => {
    setStudents(prev =>
      prev.map(s => {
        if (s.id === selectedStudentId) {
          const copy = [...(s.exams || [])];
          copy[examIndex] = updatedExam;
          return {
            ...s,
            exams: copy
          };
        }
        return s;
      })
    );
    showToast(`Updated ${updatedExam.subject} assessment for ${selectedStudent.name}`);
  };

  // Delete exam
  const handleDeleteExam = (examIndex) => {
    setStudents(prev =>
      prev.map(s => {
        if (s.id === selectedStudentId) {
          const copy = (s.exams || []).filter((_, i) => i !== examIndex);
          return {
            ...s,
            exams: copy
          };
        }
        return s;
      })
    );
    showToast('Assessment result deleted.');
  };

  // Save next exam notice
  const handleSaveNextExam = (e) => {
    e.preventDefault();
    setStudents(prev =>
      prev.map(s => {
        if (s.id === selectedStudentId) {
          return {
            ...s,
            nextExam: nextExamInput
          };
        }
        return s;
      })
    );
    setIsEditingNextExam(false);
    showToast('Next assessment schedule updated.');
  };

  // Save updated trend points
  const handleSaveTrend = (newTrend) => {
    setStudents(prev =>
      prev.map(s => {
        if (s.id === selectedStudentId) {
          const latestScore = newTrend[newTrend.length - 1]?.score ?? s.score;
          return {
            ...s,
            trend: newTrend,
            score: latestScore
          };
        }
        return s;
      })
    );
    showToast(`Updated performance trajectory chart for ${selectedStudent.name}`);
  };

  // Submit new feedback
  const handleAddFeedback = (e) => {
    e.preventDefault();
    if (!newFeedbackText.trim()) return;

    setStudents(prev =>
      prev.map(s => {
        if (s.id === selectedStudentId) {
          return {
            ...s,
            feedback: {
              author: feedbackAuthor.trim() || "Daniel's feedback",
              date: feedbackDate.trim() || 'Today',
              text: newFeedbackText
            }
          };
        }
        return s;
      })
    );
    showToast(`Class teacher remarks saved for ${selectedStudent.name}`);
    setIsAddingFeedback(false);
  };

  // Chart coordinates calculation (SVG)
  const chartWidth = 560;
  const chartHeight = 160;
  const paddingX = 40;
  const paddingY = 20;

  const trendBaseline = CLASS_AVERAGE_TREND && CLASS_AVERAGE_TREND.length > 0
    ? CLASS_AVERAGE_TREND
    : [
        { date: 'Sep 15', avg: 82 },
        { date: 'Sep 29', avg: 84 },
        { date: 'Oct 13', avg: 85 },
        { date: 'Oct 27', avg: 87 }
      ];

  const dates = trendBaseline.map(d => d.date);
  const totalSteps = Math.max(1, dates.length - 1);
  const getX = (index) => paddingX + (index * (chartWidth - paddingX * 2)) / totalSteps;
  const getY = (val) => {
    const minVal = 55;
    const maxVal = 100;
    const normalized = Math.max(0, Math.min(1, (val - minVal) / (maxVal - minVal)));
    return chartHeight - paddingY - normalized * (chartHeight - paddingY * 2);
  };

  // Student trend points
  const studentPoints = selectedStudent.trend || [];
  const studentPathD = studentPoints.length > 0
    ? studentPoints.reduce((acc, curr, idx) => {
        const x = getX(idx);
        const y = getY(curr.score);
        return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
      }, '')
    : '';

  const classAvgPathD = trendBaseline.reduce((acc, curr, idx) => {
    const x = getX(idx);
    const y = getY(curr.avg);
    return idx === 0 ? `M ${x} ${y}` : `${acc} L ${x} ${y}`;
  }, '');

  const [hoveredPoint, setHoveredPoint] = useState(null);

  return (
    <div className="flex flex-col">
      {/* View Header */}
      <div className="flex items-start justify-between mb-5 gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-[family-name:var(--font-heading)] text-[26px] font-bold text-[var(--slate-900)] leading-[1.2]">
              Students & results
            </h1>
            <span className="badge badge-active text-[11px]!">
              <GraduationCap size={12} />
              Class Teacher Suite
            </span>
          </div>
          <p className="text-[13.5px] text-[var(--slate-500)] mt-1">
            Understand the whole class. Grade assessments. Support each learner.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Toggle: Student Detail vs Class Gradebook */}
          <div className="flex items-center bg-[var(--slate-100)] border border-[var(--border-light)] rounded-[var(--radius-full)] p-[2px] gap-[2px]">
            <button
              className={`inline-flex items-center gap-1.5 text-[12px] font-semibold rounded-[var(--radius-full)] py-[5px] px-3 cursor-pointer transition-all duration-150 ease-in-out ${
                viewMode === 'detail'
                  ? 'bg-[var(--bg-surface)]! text-[var(--primary-600)] font-bold shadow-[0_1px_3px_rgba(0,0,0,0.08)]'
                  : 'bg-transparent! text-[var(--slate-600)] hover:text-[var(--slate-900)]'
              }`}
              onClick={() => setViewMode('detail')}
              title="Individual student profile and trajectory"
            >
              <User size={13} />
              <span>Student Profile</span>
            </button>
            <button
              className={`inline-flex items-center gap-1.5 text-[12px] font-semibold rounded-[var(--radius-full)] py-[5px] px-3 cursor-pointer transition-all duration-150 ease-in-out ${
                viewMode === 'gradebook'
                  ? 'bg-[var(--bg-surface)]! text-[var(--primary-600)] font-bold shadow-[0_1px_3px_rgba(0,0,0,0.08)]'
                  : 'bg-transparent! text-[var(--slate-600)] hover:text-[var(--slate-900)]'
              }`}
              onClick={() => setViewMode('gradebook')}
              title="Full class spreadsheet gradebook"
            >
              <Table size={13} />
              <span>Class Gradebook</span>
            </button>
          </div>

          <button className="btn btn-secondary" onClick={onOpenReportModal}>
            <Download size={16} />
            <span>Export class report</span>
          </button>
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex items-center justify-between mb-[18px] gap-3 flex-wrap transition-[background-color,border-color,color,box-shadow] duration-400">
        <div className="flex items-center gap-[10px]">
          <select
            className="select-input py-[7px]! px-[14px]! text-[13px]! text-[var(--slate-700)] cursor-pointer"
            value={selectedClass}
            onChange={(e) => {
              setSelectedClass(e.target.value);
              setStudentPage(1);
            }}
          >
            <option value="All classes">All classes ({students.length} students)</option>
            {allSectionNames.map(secName => {
              const count = students.filter(s => s.section === secName).length;
              return (
                <option key={secName} value={secName}>
                  {secName} · {count} students
                </option>
              );
            })}
          </select>

          <select
            className="select-input py-[7px]! px-[14px]! text-[13px]! text-[var(--slate-700)] cursor-pointer"
            value={performanceFilter}
            onChange={(e) => {
              setPerformanceFilter(e.target.value);
              setStudentPage(1);
            }}
          >
            <option value="All performance levels">All performance levels</option>
            <option value="Needs support">Needs support ({needsSupportCount})</option>
            <option value="On track">On track</option>
            <option value="Excelling">Excelling</option>
          </select>
        </div>

        <div className="bg-[var(--primary-50)] text-[var(--primary-700)] dark:text-[var(--primary-400)] py-1.5 px-[14px] rounded-[var(--radius-full)] text-[12px] font-semibold border border-[var(--primary-200)]">
          {workspace === 'teacher'
            ? `Your classes · ${teacherUser?.assignedClass || 'Grade 10-A'} (${teacherUser?.name || 'Daniel Reed'})`
            : `Admin view · All Sections (${students.length} students enrolled)`}
        </div>
      </div>

      {/* VIEW MODE 1: CLASS GRADEBOOK (Spreadsheet grading for entire cohort) */}
      {viewMode === 'gradebook' && (
        <div className="bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-lg)] p-[22px] shadow-[var(--shadow-sm)]">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <div>
              <h2 className="text-[16px] font-bold text-[var(--slate-900)]">
                {selectedClass === 'All classes' ? 'Institute Cohort' : selectedClass.split('·')[0].trim()} Master Gradebook
              </h2>
              <p className="text-[12px] text-[var(--slate-500)] mt-[2px]">
                Direct inline grading and attendance register. Click +/- to adjust marks or change status instantly.
              </p>
            </div>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => setIsAddStudentOpen(true)}
            >
              <Plus size={14} />
              <span>Enroll Student</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px] [&_th]:text-left [&_th]:py-[10px] [&_th]:px-3 [&_th]:text-[10.5px] [&_th]:font-bold [&_th]:text-[var(--slate-500)] [&_th]:bg-[var(--slate-50)] [&_th]:border-b [&_th]:border-[var(--border-light)] [&_th]:uppercase [&_th]:tracking-[0.5px] [&_th]:whitespace-nowrap [&_td]:p-3 [&_td]:border-b [&_td]:border-[var(--border-light)] [&_td]:align-middle [&_tbody_tr:hover_td]:bg-[var(--slate-50)]">
              <thead>
                <tr>
                  <th>STUDENT</th>
                  <th>SECTION</th>
                  <th>ATTENDANCE</th>
                  <th>OVERALL SCORE</th>
                  <th>GROWTH</th>
                  <th>STATUS</th>
                  <th>CLASS RANK</th>
                  <th>LATEST EXAM</th>
                  <th className="text-right!">QUICK ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((st) => (
                  <tr key={st.id}>
                    <td>
                      <div className="flex items-center gap-[10px]">
                        <div className="w-7 h-7 rounded-full bg-[var(--primary-100)] text-[var(--primary-700)] dark:bg-[rgba(99,102,241,0.2)] dark:text-[var(--primary-400)] font-bold text-[11px] flex items-center justify-center overflow-hidden shrink-0 relative">
                          {st.photo ? (
                            <img src={st.photo} alt={st.name} className="w-full h-full object-cover rounded-full" />
                          ) : (
                            st.initials
                          )}
                        </div>
                        <div>
                          <div className="font-semibold text-[var(--slate-900)]">{st.name}</div>
                          <div className="text-[11px] text-[var(--slate-400)]">{st.id}</div>
                        </div>
                      </div>
                    </td>
                    <td>{st.section}</td>
                    <td>
                      <div className="flex items-center gap-1">
                        <button
                          className="w-[22px] h-[22px] inline-flex items-center justify-center border! border-[var(--border-light)]! bg-[var(--bg-surface)]! rounded-[4px] text-[12px] font-bold text-[var(--slate-600)] cursor-pointer transition-all duration-150 ease-in-out hover:bg-[var(--slate-100)]! hover:border-[var(--primary-400)]! hover:text-[var(--primary-600)]"
                          onClick={() => handleAdjustAttendance(st.id, -1)}
                          title="Decrement attendance"
                        >
                          -
                        </button>
                        <span className="min-w-9 text-center font-bold tabular-nums text-[var(--slate-900)]">{st.attendance}%</span>
                        <button
                          className="w-[22px] h-[22px] inline-flex items-center justify-center border! border-[var(--border-light)]! bg-[var(--bg-surface)]! rounded-[4px] text-[12px] font-bold text-[var(--slate-600)] cursor-pointer transition-all duration-150 ease-in-out hover:bg-[var(--slate-100)]! hover:border-[var(--primary-400)]! hover:text-[var(--primary-600)]"
                          onClick={() => handleAdjustAttendance(st.id, 1)}
                          title="Increment attendance"
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        <button
                          className="w-[22px] h-[22px] inline-flex items-center justify-center border! border-[var(--border-light)]! bg-[var(--bg-surface)]! rounded-[4px] text-[12px] font-bold text-[var(--slate-600)] cursor-pointer transition-all duration-150 ease-in-out hover:bg-[var(--slate-100)]! hover:border-[var(--primary-400)]! hover:text-[var(--primary-600)]"
                          onClick={() => handleAdjustScore(st.id, -1)}
                          title="Decrement score"
                        >
                          -
                        </button>
                        <span className="min-w-9 text-center font-bold tabular-nums text-[var(--slate-900)]">{st.score}%</span>
                        <button
                          className="w-[22px] h-[22px] inline-flex items-center justify-center border! border-[var(--border-light)]! bg-[var(--bg-surface)]! rounded-[4px] text-[12px] font-bold text-[var(--slate-600)] cursor-pointer transition-all duration-150 ease-in-out hover:bg-[var(--slate-100)]! hover:border-[var(--primary-400)]! hover:text-[var(--primary-600)]"
                          onClick={() => handleAdjustScore(st.id, 1)}
                          title="Increment score"
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="text-[#059669] font-semibold">+{st.growth} pts</td>
                    <td>
                      <select
                        className={`border-0 rounded-[var(--radius-full)] py-[3px] px-2 text-[11px] font-bold cursor-pointer outline-none [font-family:inherit] [&>option]:bg-[var(--bg-surface)] [&>option]:text-[var(--slate-800)] ${
                          st.status === 'Excelling'
                            ? 'badge-blue'
                            : st.status === 'Needs support'
                            ? 'badge-draft'
                            : 'badge-active'
                        }`}
                        value={st.status}
                        onChange={(e) => handleQuickStatusChange(st.id, e.target.value)}
                      >
                        <option value="On track">On track</option>
                        <option value="Needs support">Needs support</option>
                        <option value="Excelling">Excelling</option>
                      </select>
                    </td>
                    <td>{st.rank}</td>
                    <td className="text-[12px] text-[var(--slate-600)]">
                      {st.exams?.[0] ? `${st.exams[0].subject}: ${st.exams[0].score}` : 'Pending'}
                    </td>
                    <td className="text-right">
                      <div className="flex gap-1.5 justify-end">
                        <button
                          className="btn btn-secondary btn-sm py-[3px]! px-2! text-[11px]!"
                          onClick={() => {
                            setSelectedStudentId(st.id);
                            setViewMode('detail');
                          }}
                          title="View detailed student profile"
                        >
                          Profile
                        </button>
                        <button
                          className="btn btn-secondary btn-sm py-[3px]! px-2! text-[11px]!"
                          onClick={() => {
                            setStudentToEdit(st);
                            setIsEditStudentOpen(true);
                          }}
                          title="Edit full student record"
                        >
                          <Pencil size={11} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW MODE 2: STUDENT PROFILE VIEW (Detailed trajectory & Maya Patel exam cards) */}
      {viewMode === 'detail' && (
        <div className="grid grid-cols-1 min-[1081px]:grid-cols-[390px_1fr] gap-6 items-start">
          {/* Left Column: Student Selection List */}
          <div className="bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-lg)] p-[18px] flex flex-col">
            <div className="flex items-center justify-between mb-[14px] gap-[10px]">
              <div>
                <h2 className="text-[15px] font-bold text-[var(--slate-900)]">
                  {selectedClass === 'All classes' ? 'All Institute' : selectedClass.split('·')[0].trim()} students
                </h2>
                <p className="text-[12px] text-[var(--slate-400)] mt-[2px]">
                  Select a student to explore their progress
                </p>
              </div>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => setIsAddStudentOpen(true)}
                title="Enroll a new student"
              >
                <Plus size={14} />
                <span>Add student</span>
              </button>
            </div>

            {/* Search Box */}
            <div className="flex items-center gap-2 bg-[var(--slate-50)] border border-[var(--border-light)] rounded-[var(--radius-md)] py-2 px-3 mb-3">
              <Search size={15} className="text-[var(--slate-400)] shrink-0" />
              <input
                type="text"
                className="border-0 bg-transparent outline-none w-full text-[13px] text-[var(--slate-800)] placeholder:text-[var(--slate-400)]"
                placeholder="Search students by name or ID"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setStudentPage(1);
                }}
              />
            </div>

            {/* Student Table / Cards */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-[12.5px] [&_th]:text-left [&_th]:p-2 [&_th]:text-[10.5px] [&_th]:font-semibold [&_th]:text-[var(--slate-400)] [&_th]:tracking-[0.5px] [&_th]:border-b [&_th]:border-[var(--border-light)] [&_th:last-child]:text-right [&_td]:py-[10px] [&_td]:px-2 [&_td]:border-b [&_td]:border-[var(--border-light)]">
                <thead>
                  <tr>
                    <th>STUDENT</th>
                    <th>ATTEND.</th>
                    <th>SCORE</th>
                    <th>GROWTH</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedStudents.map((st) => {
                    const isSelected = selectedStudentId === st.id;
                    return (
                      <tr
                        key={st.id}
                        className={`cursor-pointer transition-all duration-150 ease-in-out rounded-[var(--radius-md)] ${
                          isSelected ? 'bg-[var(--primary-50)]' : 'hover:bg-[var(--slate-50)]'
                        }`}
                        onClick={() => setSelectedStudentId(st.id)}
                      >
                        <td>
                          <div className="flex items-center gap-[10px]">
                            <div className="w-8 h-8 rounded-full bg-[var(--primary-100)] text-[var(--primary-700)] dark:bg-[rgba(99,102,241,0.2)] dark:text-[var(--primary-400)] font-bold text-[11px] flex items-center justify-center overflow-hidden shrink-0 relative">
                              {st.photo ? (
                                <img src={st.photo} alt={st.name} className="w-full h-full object-cover rounded-full" />
                              ) : (
                                st.initials
                              )}
                            </div>
                            <div className="flex flex-col">
                              <span className="font-semibold text-[var(--slate-900)] leading-[1.2]">{st.name}</span>
                              <span className="text-[11px] text-[var(--slate-400)] mt-px">{st.id}</span>
                            </div>
                          </div>
                        </td>
                        <td className="text-[var(--slate-700)] font-medium">{st.attendance}%</td>
                        <td className="text-[var(--slate-700)] font-medium">{st.score}%</td>
                        <td className="text-right font-semibold text-[#10b981] text-[11.5px] relative">
                          <div className="flex items-center justify-end gap-1.5">
                            <span>+{st.growth} pts</span>
                            <button
                              type="button"
                              className="bg-transparent border-0 text-[var(--slate-400)] cursor-pointer p-[2px] opacity-70 rounded-[3px] transition-all duration-150 ease-in-out hover:text-[var(--primary-600)] hover:bg-[var(--slate-100)]! hover:opacity-100"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedStudentId(st.id);
                                setStudentToEdit(st);
                                setIsEditStudentOpen(true);
                              }}
                              title={`Edit ${st.name} record`}
                            >
                              <Pencil size={11} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center justify-between pt-3 px-1 pb-1.5">
              <span className="text-[11.5px] text-[var(--slate-500)]">
                {totalFiltered > 0
                  ? `${(studentPage - 1) * studentsPerPage + 1}–${Math.min(studentPage * studentsPerPage, totalFiltered)} of ${totalFiltered} students`
                  : '0 students'}
              </span>
              {totalFiltered > studentsPerPage && (
                <div className="flex gap-1">
                  <button
                    className="btn btn-secondary btn-sm"
                    disabled={studentPage === 1}
                    onClick={() => setStudentPage(p => Math.max(1, p - 1))}
                  >
                    Prev
                  </button>
                  <button
                    className="btn btn-secondary btn-sm"
                    disabled={studentPage * studentsPerPage >= totalFiltered}
                    onClick={() => setStudentPage(p => p + 1)}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>

            {/* Needs Support Alert Banner */}
            <div
              className="mt-4 bg-[var(--amber-50)] border border-[var(--amber-100)] rounded-[var(--radius-md)] py-3 px-[14px] flex items-start gap-[10px] cursor-pointer transition-all duration-150 ease-in-out hover:brightness-105 hover:-translate-y-px"
              onClick={() => setPerformanceFilter('Needs support')}
              title="Click to filter to students needing support"
            >
              <div className="w-6 h-6 rounded-full bg-[var(--amber-100)] flex items-center justify-center shrink-0">
                <Heart size={16} className="text-[var(--amber-600)]" />
              </div>
              <div className="text-[11.5px] text-[var(--amber-600)] leading-[1.4]">
                <strong>{needsSupportCount} students</strong> in your classes need support. Filter by performance level to plan interventions.
              </div>
            </div>
          </div>

          {/* Right Column: Selected Student Detail Dashboard */}
          <div className="flex flex-col gap-4 transition-[background-color,border-color,color,box-shadow] duration-400">
            {selectedStudent && (
              <>
                {/* Profile Card */}
                <div className="bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-lg)] p-[22px] transition-[background-color,border-color,color,box-shadow] duration-400">
                  <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
                    <div className="flex items-center gap-[14px]">
                      <div className="w-12 h-12 rounded-full bg-[var(--primary-100)] text-[var(--primary-700)] dark:bg-[rgba(99,102,241,0.2)] dark:text-[var(--primary-400)] text-[16px] font-bold flex items-center justify-center overflow-hidden shrink-0 relative">
                        {selectedStudent.photo ? (
                          <img src={selectedStudent.photo} alt={selectedStudent.name} className="w-full h-full object-cover rounded-full" />
                        ) : (
                          selectedStudent.initials
                        )}
                      </div>
                      <div>
                        {!isEditingStudentName ? (
                          <div className="flex items-center gap-2">
                            <h2
                              className="font-[family-name:var(--font-heading)] text-[20px] font-bold text-[var(--slate-900)] cursor-pointer"
                              onClick={() => {
                                setInlineStudentName(selectedStudent.name);
                                setIsEditingStudentName(true);
                              }}
                              title="Click to rename student"
                            >
                              {selectedStudent.name}
                            </h2>
                            <button
                              type="button"
                              className="bg-transparent border-0 text-[var(--slate-400)] cursor-pointer py-[2px] px-1 ml-1 rounded-[3px] transition-all duration-150 ease-in-out hover:text-[var(--primary-600)] hover:bg-[var(--slate-100)]!"
                              onClick={() => {
                                setInlineStudentName(selectedStudent.name);
                                setIsEditingStudentName(true);
                              }}
                              title="Rename student"
                            >
                              <Pencil size={13} />
                            </button>
                          </div>
                        ) : (
                          <form onSubmit={handleQuickRenameStudent} className="flex gap-1.5 items-center my-[3px]">
                            <input
                              type="text"
                              className="text-input text-[15px]! font-bold py-[2px]! px-2! h-7 w-[220px]"
                              value={inlineStudentName}
                              onChange={(e) => setInlineStudentName(e.target.value)}
                              required
                              autoFocus
                            />
                            <button type="submit" className="btn btn-primary btn-sm py-[2px]! px-2! text-[11px]!">
                              Save
                            </button>
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm py-[2px]! px-1.5! text-[11px]!"
                              onClick={() => setIsEditingStudentName(false)}
                            >
                              Cancel
                            </button>
                          </form>
                        )}
                        <div className="text-[12px] text-[var(--slate-400)] mt-[2px]">
                          {selectedStudent.id} · {selectedStudent.section} · {selectedStudent.term}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        className={`badge border-0 cursor-pointer outline-none ${
                          selectedStudent.status === 'Excelling'
                            ? 'badge-blue'
                            : selectedStudent.status === 'Needs support'
                            ? 'badge-draft'
                            : 'badge-active'
                        }`}
                        value={selectedStudent.status}
                        onChange={(e) => handleQuickStatusChange(selectedStudent.id, e.target.value)}
                        title="Change status"
                      >
                        <option value="On track">On track</option>
                        <option value="Needs support">Needs support</option>
                        <option value="Excelling">Excelling</option>
                      </select>

                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          setStudentToEdit(selectedStudent);
                          setIsEditStudentOpen(true);
                        }}
                        title="Edit student profile and performance stats"
                      >
                        <Pencil size={13} />
                        <span>Edit</span>
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteStudent(selectedStudent.id)}
                        title="Remove student record"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>

                  {/* 4 KPI Metrics with Quick Steppers */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="group bg-[var(--slate-50)] border border-[var(--border-light)] rounded-[var(--radius-md)] py-3 px-[14px] transition-[background-color,border-color,color,box-shadow] duration-400">
                      <div className="text-[11px] text-[var(--slate-400)] font-medium">Attendance</div>
                      <div className="flex items-center justify-between">
                        <span className="text-[20px] font-bold text-[var(--slate-900)] mt-1">{selectedStudent.attendance}%</span>
                        <div className="inline-flex items-center gap-[2px] opacity-70 transition-opacity duration-150 ease-in-out group-hover:opacity-100">
                          <button
                            className="w-[18px] h-[18px] inline-flex items-center justify-center rounded-[3px] border! border-[var(--border-light)]! bg-[var(--bg-surface)]! text-[var(--slate-600)] text-[11px] font-bold cursor-pointer p-0 leading-none transition-all duration-150 ease-in-out hover:bg-[var(--primary-50)]! hover:border-[var(--primary-300)]! hover:text-[var(--primary-700)]"
                            onClick={() => handleAdjustAttendance(selectedStudent.id, -1)}
                            title="-1% attendance"
                          >
                            -
                          </button>
                          <button
                            className="w-[18px] h-[18px] inline-flex items-center justify-center rounded-[3px] border! border-[var(--border-light)]! bg-[var(--bg-surface)]! text-[var(--slate-600)] text-[11px] font-bold cursor-pointer p-0 leading-none transition-all duration-150 ease-in-out hover:bg-[var(--primary-50)]! hover:border-[var(--primary-300)]! hover:text-[var(--primary-700)]"
                            onClick={() => handleAdjustAttendance(selectedStudent.id, 1)}
                            title="+1% attendance"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="group bg-[var(--slate-50)] border border-[var(--border-light)] rounded-[var(--radius-md)] py-3 px-[14px] transition-[background-color,border-color,color,box-shadow] duration-400">
                      <div className="text-[11px] text-[var(--slate-400)] font-medium">Overall score</div>
                      <div className="flex items-center justify-between">
                        <span className="text-[20px] font-bold text-[var(--slate-900)] mt-1">{selectedStudent.score}%</span>
                        <div className="inline-flex items-center gap-[2px] opacity-70 transition-opacity duration-150 ease-in-out group-hover:opacity-100">
                          <button
                            className="w-[18px] h-[18px] inline-flex items-center justify-center rounded-[3px] border! border-[var(--border-light)]! bg-[var(--bg-surface)]! text-[var(--slate-600)] text-[11px] font-bold cursor-pointer p-0 leading-none transition-all duration-150 ease-in-out hover:bg-[var(--primary-50)]! hover:border-[var(--primary-300)]! hover:text-[var(--primary-700)]"
                            onClick={() => handleAdjustScore(selectedStudent.id, -1)}
                            title="-1 pt score"
                          >
                            -
                          </button>
                          <button
                            className="w-[18px] h-[18px] inline-flex items-center justify-center rounded-[3px] border! border-[var(--border-light)]! bg-[var(--bg-surface)]! text-[var(--slate-600)] text-[11px] font-bold cursor-pointer p-0 leading-none transition-all duration-150 ease-in-out hover:bg-[var(--primary-50)]! hover:border-[var(--primary-300)]! hover:text-[var(--primary-700)]"
                            onClick={() => handleAdjustScore(selectedStudent.id, 1)}
                            title="+1 pt score"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[var(--slate-50)] border border-[var(--border-light)] rounded-[var(--radius-md)] py-3 px-[14px] transition-[background-color,border-color,color,box-shadow] duration-400">
                      <div className="text-[11px] text-[var(--slate-400)] font-medium">Growth</div>
                      <div className="text-[20px] font-bold text-[#10b981] mt-1">+{selectedStudent.growth} pts</div>
                    </div>

                    <div className="bg-[var(--slate-50)] border border-[var(--border-light)] rounded-[var(--radius-md)] py-3 px-[14px] transition-[background-color,border-color,color,box-shadow] duration-400">
                      <div className="text-[11px] text-[var(--slate-400)] font-medium">Class rank</div>
                      <div className="text-[20px] font-bold text-[var(--slate-900)] mt-1">{selectedStudent.rank}</div>
                    </div>
                  </div>
                </div>

                {/* Individual Growth & Performance Chart Card */}
                <div className="bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-lg)] py-5 px-[22px]">
                  <div className="flex items-start justify-between mb-3 flex-wrap gap-[10px]">
                    <div>
                      <h3 className="text-[15px] font-bold text-[var(--slate-900)]">Individual growth & performance</h3>
                      <div className="text-[12px] text-[var(--slate-400)] mt-[2px]">
                        {selectedStudent.name} · Compared with Grade 10-A
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-[12px] text-[var(--slate-600)] flex-wrap">
                      <div className="flex items-center gap-1.5">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--primary-600)]" />
                        <span>Overall score</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#10b981]" />
                        <span>Class average</span>
                      </div>
                      <button
                        className="btn btn-secondary btn-sm py-[3px]! px-2! text-[11px]! gap-1! ml-1.5"
                        onClick={() => setIsEditTrendOpen(true)}
                        title="Directly edit weekly score points"
                      >
                        <Pencil size={11} />
                        <span>Edit Trend</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex items-baseline gap-[10px] mb-4">
                    <span className="text-[24px] font-extrabold text-[var(--slate-900)]">{selectedStudent.score}%</span>
                    <span className="text-[12.5px] font-semibold text-[var(--primary-600)]">+{selectedStudent.growth} pts since August</span>
                  </div>

                  {/* SVG Line Chart */}
                  <div className="w-full relative overflow-hidden">
                    <svg
                      viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                      className="w-full h-[180px]"
                      preserveAspectRatio="none"
                    >
                      {/* Y-axis guidelines */}
                      <line x1={paddingX} y1={getY(100)} x2={chartWidth - paddingX} y2={getY(100)} className="stroke-[var(--border-light)] [stroke-dasharray:4_4] stroke-1" />
                      <text x={paddingX - 10} y={getY(100) + 4} className="text-[10px] fill-[var(--slate-400)] [font-family:inherit]">100%</text>

                      <line x1={paddingX} y1={getY(80)} x2={chartWidth - paddingX} y2={getY(80)} className="stroke-[var(--border-light)] [stroke-dasharray:4_4] stroke-1" />
                      <text x={paddingX - 10} y={getY(80) + 4} className="text-[10px] fill-[var(--slate-400)] [font-family:inherit]">80%</text>

                      <line x1={paddingX} y1={getY(60)} x2={chartWidth - paddingX} y2={getY(60)} className="stroke-[var(--border-light)] [stroke-dasharray:4_4] stroke-1" />
                      <text x={paddingX - 10} y={getY(60) + 4} className="text-[10px] fill-[var(--slate-400)] [font-family:inherit]">60%</text>

                      {/* Class Average Trend (Dashed Line) */}
                      <path
                        d={classAvgPathD}
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />

                      {/* Student Overall Score Trend (Solid Purple Line) */}
                      <path
                        d={studentPathD}
                        fill="none"
                        stroke="#4f46e5"
                        strokeWidth="2.5"
                      />

                      {/* Data Points */}
                      {studentPoints.map((pt, idx) => {
                        const x = getX(idx);
                        const y = getY(pt.score);
                        return (
                          <g key={idx}>
                            <circle
                              cx={x}
                              cy={y}
                              r={hoveredPoint === idx ? 6 : 4}
                              className="fill-[var(--primary-600)] stroke-[var(--bg-surface)] stroke-2 cursor-pointer transition-[r] duration-150 ease-in-out hover:fill-[var(--primary-700)]"
                              onMouseEnter={() => setHoveredPoint(idx)}
                              onMouseLeave={() => setHoveredPoint(null)}
                            />
                            {/* X-axis date labels */}
                            <text x={x} y={chartHeight - 4} textAnchor="middle" className="text-[10.5px] fill-[var(--slate-400)] [font-family:inherit]">
                              {pt.date}
                            </text>
                          </g>
                        );
                      })}
                    </svg>

                    {/* Tooltip on hover */}
                    {hoveredPoint !== null && (
                      <div
                        className="absolute bg-[var(--slate-900)] text-white py-1.5 px-[10px] rounded-[var(--radius-sm)] text-[11px] pointer-events-none -translate-x-1/2 z-20 whitespace-nowrap shadow-[var(--shadow-lg)]"
                        style={{
                          left: `${(getX(hoveredPoint) / chartWidth) * 100}%`,
                          top: `${getY(studentPoints[hoveredPoint].score) - 45}px`
                        }}
                      >
                        <div className="font-bold text-[#cbd5e1] mb-[2px]">{studentPoints[hoveredPoint].date}</div>
                        <div>Score: <strong>{studentPoints[hoveredPoint].score}%</strong></div>
                        <div>Class Avg: {CLASS_AVERAGE_TREND[hoveredPoint]?.avg}%</div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Exam Results Table Card with Full Row Editing */}
                <div className="bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-lg)] py-5 px-[22px]">
                  <div className="flex items-start justify-between mb-[14px]">
                    <div>
                      <h3 className="text-[15px] font-bold text-[var(--slate-900)]">{selectedStudent.name}'s exam results</h3>
                      <div className="text-[12px] text-[var(--slate-400)] mt-[2px]">Published assessments from current courses</div>
                    </div>
                    <div className="flex items-center gap-[10px]">
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => setIsAddExamOpen(true)}
                        title="Add assessment"
                      >
                        <Plus size={13} />
                        <span>Add exam</span>
                      </button>
                      <button
                        className="text-[12px] font-semibold text-[var(--primary-600)] hover:underline"
                        onClick={() => onOpenReportModal()}
                      >
                        Full report
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-[13px] [&_th]:text-left [&_th]:py-2 [&_th]:px-[10px] [&_th]:text-[10.5px] [&_th]:font-semibold [&_th]:text-[var(--slate-400)] [&_th]:border-b [&_th]:border-[var(--border-light)] [&_td]:py-3 [&_td]:px-[10px] [&_td]:border-b [&_td]:border-[var(--border-light)]">
                      <thead>
                        <tr>
                          <th>SUBJECT</th>
                          <th>ASSESSMENT</th>
                          <th>SCORE</th>
                          <th>GRADE</th>
                          <th className="text-right!">ACTION</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedStudent.exams?.map((ex, i) => (
                          <tr key={i}>
                            <td className="font-semibold text-[var(--slate-900)]">{ex.subject}</td>
                            <td className="text-[var(--slate-500)]">{ex.assessment}</td>
                            <td className="text-[var(--slate-700)] tabular-nums font-medium">{ex.score}</td>
                            <td>
                              <span
                                className={`badge-grade ${
                                  ex.grade === 'A+'
                                    ? 'badge-grade-aplus'
                                    : ex.grade === 'A'
                                    ? 'badge-grade-a'
                                    : ex.grade?.startsWith('B')
                                    ? 'badge-grade-b'
                                    : 'badge-grade-c'
                                }`}
                              >
                                {ex.grade}
                              </span>
                            </td>
                            <td className="text-right whitespace-nowrap">
                              <button
                                className="bg-transparent! border! border-[var(--border-light)]! text-[var(--slate-500)] rounded-[4px] py-[3px] px-[7px] cursor-pointer text-[11px] inline-flex items-center gap-[3px] transition-all duration-150 ease-in-out hover:text-[var(--primary-600)] hover:border-[var(--primary-300)]! hover:bg-[var(--primary-50)]!"
                                onClick={() => {
                                  setExamToEdit({ exam: ex, index: i });
                                  setIsEditExamOpen(true);
                                }}
                                title="Edit mark & grade"
                              >
                                <Pencil size={11} />
                                <span>Edit</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Next Exam Notice with Inline Edit */}
                  <div className="flex items-center gap-2 mt-[14px] text-[12px] text-[var(--slate-500)] font-medium">
                    <Calendar size={14} className="text-[var(--primary-600)]" />
                    {!isEditingNextExam ? (
                      <>
                        <span>Next exam: {selectedStudent.nextExam}</span>
                        <button
                          className="bg-transparent border-0 text-[var(--slate-400)] cursor-pointer py-[2px] px-1 ml-1 rounded-[3px] transition-all duration-150 ease-in-out hover:text-[var(--primary-600)] hover:bg-[var(--slate-100)]!"
                          onClick={() => {
                            setNextExamInput(selectedStudent.nextExam || 'Mathematics midterm · 12 October');
                            setIsEditingNextExam(true);
                          }}
                          title="Edit next exam date & topic"
                        >
                          <Pencil size={12} />
                        </button>
                      </>
                    ) : (
                      <form onSubmit={handleSaveNextExam} className="flex gap-1.5 items-center">
                        <input
                          type="text"
                          className="text-input py-[2px]! px-1.5! text-[11px]! h-[26px] w-60"
                          value={nextExamInput}
                          onChange={(e) => setNextExamInput(e.target.value)}
                          placeholder="e.g. Physics practical · 18 October"
                          required
                          autoFocus
                        />
                        <button type="submit" className="btn btn-primary btn-sm py-[2px]! px-2! text-[11px]!">
                          Save
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm py-[2px]! px-1.5! text-[11px]!"
                          onClick={() => setIsEditingNextExam(false)}
                        >
                          Cancel
                        </button>
                      </form>
                    )}
                  </div>
                </div>

                {/* Class Teacher Feedback Card with Preset Remark Suggestions */}
                <div className="bg-[var(--emerald-50)] border border-[var(--emerald-100)] rounded-[var(--radius-lg)] py-4 px-5 transition-[background-color,border-color,color,box-shadow] duration-400">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5 text-[12.5px] font-bold text-[var(--emerald-600)]">
                      <MessageSquare size={15} />
                      <span>{selectedStudent.feedback?.author || 'Teacher feedback'} · {selectedStudent.feedback?.date || 'Today'}</span>
                    </div>
                    {!isAddingFeedback && (
                      <button
                        className="text-[11.5px] font-semibold text-[var(--emerald-600)] bg-[var(--bg-surface)]! border! border-[var(--emerald-100)]! py-[3px] px-2 rounded-[var(--radius-sm)] hover:bg-[var(--emerald-100)]!"
                        onClick={() => {
                          setNewFeedbackText(selectedStudent.feedback?.text || '');
                          setFeedbackAuthor(selectedStudent.feedback?.author || "Daniel's feedback");
                          setFeedbackDate(selectedStudent.feedback?.date || 'Today');
                          setIsAddingFeedback(true);
                        }}
                      >
                        Update note
                      </button>
                    )}
                  </div>

                  {!isAddingFeedback ? (
                    <p className="text-[13px] text-[var(--slate-800)] leading-[1.5] italic">
                      "{selectedStudent.feedback?.text}"
                    </p>
                  ) : (
                    <form onSubmit={handleAddFeedback} className="flex flex-col gap-2 mt-1.5">
                      {/* Preset Remark Suggestions */}
                      <div className="text-[11px] text-[var(--slate-600)] font-semibold">
                        Quick Remark Presets (click to insert):
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-1 mb-1.5">
                        {PRESET_REMARKS.map((preset, idx) => (
                          <button
                            key={idx}
                            type="button"
                            className="text-[11px] font-medium py-[3px] px-2 rounded-[var(--radius-full)] bg-[var(--bg-surface)]! border! border-[var(--border-light)]! text-[var(--slate-700)] cursor-pointer transition-all duration-150 ease-in-out text-left hover:bg-[var(--primary-50)]! hover:border-[var(--primary-300)]! hover:text-[var(--primary-700)]"
                            onClick={() => setNewFeedbackText(preset)}
                          >
                            {preset.slice(0, 35)}...
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-2 mb-1.5">
                        <div>
                          <label className="text-[10.5px] text-[var(--slate-500)] font-semibold">Teacher Name / Signature</label>
                          <input
                            type="text"
                            className="text-input w-full text-[12px]! py-1! px-2!"
                            value={feedbackAuthor}
                            onChange={(e) => setFeedbackAuthor(e.target.value)}
                            placeholder="e.g. Daniel Reed (Class Teacher)"
                          />
                        </div>
                        <div>
                          <label className="text-[10.5px] text-[var(--slate-500)] font-semibold">Date Label</label>
                          <input
                            type="text"
                            className="text-input w-full text-[12px]! py-1! px-2!"
                            value={feedbackDate}
                            onChange={(e) => setFeedbackDate(e.target.value)}
                            placeholder="e.g. 28 Sep or Today"
                          />
                        </div>
                      </div>

                      <textarea
                        className="textarea-input"
                        value={newFeedbackText}
                        onChange={(e) => setNewFeedbackText(e.target.value)}
                        placeholder="Add instructor observation, academic commendation, or intervention note..."
                        rows={3}
                        required
                        autoFocus
                      />

                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => setIsAddingFeedback(false)}
                        >
                          Cancel
                        </button>
                        <button type="submit" className="btn btn-primary btn-sm">
                          <Send size={13} />
                          <span>Save note</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Edit Student Modal */}
      <EditStudentModal
        isOpen={isEditStudentOpen}
        onClose={() => {
          setIsEditStudentOpen(false);
          setStudentToEdit(null);
        }}
        student={studentToEdit || selectedStudent}
        onSaveStudent={handleSaveStudent}
        onDeleteStudent={handleDeleteStudent}
      />

      {/* Add Student Modal */}
      <AddStudentModal
        isOpen={isAddStudentOpen}
        onClose={() => setIsAddStudentOpen(false)}
        onAddStudent={handleAddStudent}
      />

      {/* Add Exam Modal */}
      <AddExamModal
        isOpen={isAddExamOpen}
        onClose={() => setIsAddExamOpen(false)}
        studentName={selectedStudent.name}
        onAddExam={handleAddExam}
      />

      {/* Edit Exam Modal */}
      <EditExamModal
        isOpen={isEditExamOpen}
        onClose={() => {
          setIsEditExamOpen(false);
          setExamToEdit({ exam: null, index: -1 });
        }}
        exam={examToEdit.exam}
        examIndex={examToEdit.index}
        onSaveExam={handleSaveExam}
        onDeleteExam={handleDeleteExam}
        studentName={selectedStudent.name}
      />

      {/* Edit Trend Points Modal */}
      <EditTrendModal
        isOpen={isEditTrendOpen}
        onClose={() => setIsEditTrendOpen(false)}
        student={selectedStudent}
        onSaveTrend={handleSaveTrend}
      />
    </div>
  );
}

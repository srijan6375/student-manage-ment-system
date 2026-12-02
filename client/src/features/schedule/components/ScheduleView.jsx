import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Pencil, Plus, Trash2 } from 'lucide-react';
import { TIMETABLE_DATA } from '../../../data/portalData';
import EditScheduleModal from './EditScheduleModal';

const FALLBACK_PERIODS = [
  { period: 'Period 1 (08:30 - 09:15)', mon: 'Mathematics', tue: 'Physics', wed: 'Literature', thu: 'Chemistry', fri: 'English' },
  { period: 'Period 2 (09:20 - 10:05)', mon: 'Chemistry', tue: 'Geometry', wed: 'Physics', thu: 'History', fri: 'Physical Ed' },
  { period: 'Period 3 (10:20 - 11:05)', mon: 'English', tue: 'Biology', wed: 'Algebra', thu: 'Arts', fri: 'Computer Science' },
  { period: 'Period 4 (11:10 - 11:55)', mon: 'Physical Ed', tue: 'History', wed: 'Geometry', thu: 'Algebra', fri: 'Physics' },
  { period: 'Period 5 (12:45 - 01:30)', mon: 'Computer Science', tue: 'Physical Ed', wed: 'Biology', thu: 'English', fri: 'History' },
  { period: 'Period 6 (01:35 - 02:20)', mon: 'Academic Advising', tue: 'Library', wed: 'Study Hall', thu: 'Faculty Hours', fri: 'Weekly Assembly' }
];

const DEFAULT_TIMETABLES = {
  'Grade 10-A': (TIMETABLE_DATA && TIMETABLE_DATA.length > 0) ? TIMETABLE_DATA : FALLBACK_PERIODS,
  'Grade 10-B': [
    { period: 'Period 1 (08:30 - 09:15)', mon: 'World History', tue: 'Algebra II', wed: 'Literature', thu: 'Chemistry Lab', fri: 'English Literature' },
    { period: 'Period 2 (09:20 - 10:05)', mon: 'Chemistry Lab', tue: 'Geometry', wed: 'Physics I', thu: 'World History', fri: 'Physical Education' },
    { period: 'Period 3 (10:20 - 11:05)', mon: 'English Literature', tue: 'Biology', wed: 'Algebra II', thu: 'Music / Art', fri: 'Computer Science' },
    { period: 'Period 4 (11:10 - 11:55)', mon: 'Physical Education', tue: 'World History', wed: 'Geometry', thu: 'Algebra II', fri: 'Physics I' },
    { period: 'Period 5 (12:45 - 01:30)', mon: 'Computer Science', tue: 'Physical Education', wed: 'Biology', thu: 'English Literature', fri: 'World History' },
    { period: 'Period 6 (01:35 - 02:20)', mon: 'Academic Advising', tue: 'Library Research', wed: 'Study Hall', thu: 'Faculty Office Hours', fri: 'Weekly Assembly' },
  ],
  'Grade 11-A': [
    { period: 'Period 1 (08:30 - 09:15)', mon: 'AP Calculus AB', tue: 'AP Physics C', wed: 'World Literature', thu: 'Organic Chemistry', fri: 'AP Calculus AB' },
    { period: 'Period 2 (09:20 - 10:05)', mon: 'Organic Chemistry', tue: 'AP Calculus AB', wed: 'AP US History', thu: 'AP Physics C', fri: 'Economics' },
    { period: 'Period 3 (10:20 - 11:05)', mon: 'AP US History', tue: 'Organic Chemistry', wed: 'AP Calculus AB', thu: 'Computer Science II', fri: 'World Literature' },
    { period: 'Period 4 (11:10 - 11:55)', mon: 'AP Physics C', tue: 'Computer Science II', wed: 'Economics', thu: 'AP US History', fri: 'AP Physics C' },
    { period: 'Period 5 (12:45 - 01:30)', mon: 'Economics', tue: 'World Literature', wed: 'Computer Science II', thu: 'Organic Chemistry', fri: 'Study Seminar' },
    { period: 'Period 6 (01:35 - 02:20)', mon: 'College Prep Advisory', tue: 'Lab Practicum', wed: 'Library Research', thu: 'Faculty Office Hours', fri: 'Honors Colloquium' },
  ]
};

export default function ScheduleView({
  workspace,
  sections = [],
  showToast,
  timetableBySection: propTimetableBySection,
  setTimetableBySection: propSetTimetableBySection
}) {
  const [activeSection, setActiveSection] = useState('Grade 10-A');
  const [internalTimetableBySection, setInternalTimetableBySection] = useState(() => {
    try {
      const saved = localStorage.getItem('portal_timetables_by_section');
      return saved ? JSON.parse(saved) : DEFAULT_TIMETABLES;
    } catch (e) {
      return DEFAULT_TIMETABLES;
    }
  });

  const timetableBySection = propTimetableBySection || internalTimetableBySection;
  const setTimetableBySection = propSetTimetableBySection || setInternalTimetableBySection;

  useEffect(() => {
    if (!propTimetableBySection) {
      localStorage.setItem('portal_timetables_by_section', JSON.stringify(internalTimetableBySection));
    }
  }, [internalTimetableBySection, propTimetableBySection]);

  const timetable = timetableBySection[activeSection] || DEFAULT_TIMETABLES['Grade 10-A'] || TIMETABLE_DATA;

  // Extract unique available sections list
  const availableSections = sections.length > 0
    ? sections.map(s => s.name || s.section)
    : ['Grade 10-A', 'Grade 10-B', 'Grade 11-A'];
  const allSectionNames = Array.from(new Set([
    ...availableSections,
    'Grade 10-A', 'Grade 10-B', 'Grade 11-A'
  ]));

  const [editingBlock, setEditingBlock] = useState(null);

  const handleBlockClick = (rowIdx, dayKey, currentSubject, dayLabel, period) => {
    setEditingBlock({
      rowIdx,
      dayKey,
      day: dayLabel,
      period,
      subject: currentSubject,
      room: activeSection.includes('11') ? 'Lab 3' : 'Room 204'
    });
  };

  const handleSaveBlock = (updated) => {
    setTimetableBySection(prev => {
      const currentList = prev[activeSection] || DEFAULT_TIMETABLES[activeSection] || TIMETABLE_DATA;
      const copy = [...currentList];
      copy[updated.rowIdx] = {
        ...copy[updated.rowIdx],
        [updated.dayKey]: updated.subject,
        period: updated.period || copy[updated.rowIdx].period
      };
      return {
        ...prev,
        [activeSection]: copy
      };
    });
    if (showToast) {
      showToast(`Updated ${activeSection} · ${updated.day} period to "${updated.subject}".`);
    }
  };

  const handleAddPeriodRow = () => {
    setTimetableBySection(prev => {
      const currentList = prev[activeSection] || DEFAULT_TIMETABLES[activeSection] || TIMETABLE_DATA;
      const newPeriodNum = currentList.length + 1;
      const newRow = {
        period: `Period ${newPeriodNum} (14:30 - 15:30)`,
        mon: 'Elective Workshop',
        tue: 'Lab Practicum',
        wed: 'Academic Mentorship',
        thu: 'Independent Study',
        fri: 'Weekly Review'
      };
      return {
        ...prev,
        [activeSection]: [...currentList, newRow]
      };
    });
    if (showToast) showToast(`Added Period ${timetable.length + 1} to ${activeSection} timetable.`);
  };

  const handleDeletePeriodRow = (rowIdx, e) => {
    if (e) e.stopPropagation();
    if (window.confirm(`Delete this period from ${activeSection} timetable?`)) {
      setTimetableBySection(prev => {
        const currentList = prev[activeSection] || DEFAULT_TIMETABLES[activeSection] || TIMETABLE_DATA;
        const copy = currentList.filter((_, idx) => idx !== rowIdx);
        return {
          ...prev,
          [activeSection]: copy
        };
      });
      if (showToast) showToast(`Removed period from ${activeSection}.`);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-5 gap-4 flex-wrap">
        <div>
          <h1 className="font-[family-name:var(--font-heading)] text-[26px] font-bold text-[var(--slate-900)] leading-[1.2]">
            {workspace === 'admin' ? 'Schedule Management' : 'Class Schedule'}
          </h1>
          <p className="text-[13.5px] text-[var(--slate-500)] mt-1">
            Weekly academic timetable, room assignments, and instructional blocks. (Click any block to edit)
          </p>
        </div>

        <div className="flex gap-2 items-center">
          <select
            className="select-input"
            value={activeSection}
            onChange={(e) => setActiveSection(e.target.value)}
          >
            {allSectionNames.map((secName) => (
              <option key={secName} value={secName}>
                Schedule: {secName}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="btn btn-primary btn-sm py-1.5! px-3! text-[12px]! gap-[5px]!"
            onClick={handleAddPeriodRow}
            title="Add a new period slot to this section timetable"
          >
            <Plus size={14} />
            <span>Add Period</span>
          </button>
        </div>
      </div>

      {/* Timetable Card */}
      <div className="bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-lg)] p-5 transition-[background-color,border-color,color,box-shadow] duration-400">
        <div className="flex items-center justify-between mb-[18px] flex-wrap gap-3">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[var(--slate-700)]">
            <Calendar size={15} />
            <span>Week 6 (Oct 05 - Oct 09, 2026) · Regular Schedule</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-semibold py-[3px] px-2 rounded-[4px] bg-[var(--primary-50)] text-[var(--primary-600)]">
              Core Course
            </span>
            <span className="text-[11px] font-semibold py-[3px] px-2 rounded-[4px] bg-[#eff6ff] text-[#1d4ed8] dark:bg-[#1e3a8a] dark:text-[#93c5fd]">
              Lab / Elective
            </span>
            <span className="text-[11px] font-semibold py-[3px] px-2 rounded-[4px] bg-[var(--slate-100)] text-[var(--slate-600)]">
              Faculty Block
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[760px] [&_th]:py-[10px] [&_th]:px-3 [&_th]:text-[11px] [&_th]:font-bold [&_th]:text-[var(--slate-400)] [&_th]:text-left [&_th]:border-b [&_th]:border-[var(--border-light)] [&_th]:bg-[var(--slate-50)] [&_td]:p-[10px] [&_td]:border-b [&_td]:border-[var(--border-light)] [&_td]:align-top">
            <thead>
              <tr>
                <th className="w-[170px]">TIME & PERIOD</th>
                <th>MONDAY</th>
                <th>TUESDAY</th>
                <th>WEDNESDAY</th>
                <th>THURSDAY</th>
                <th>FRIDAY</th>
              </tr>
            </thead>
            <tbody>
              {timetable.map((row, idx) => (
                <tr key={idx}>
                  <td className="relative text-[11.5px] font-semibold text-[var(--slate-500)] pt-[18px]!">
                    <div className="flex items-center justify-between gap-1.5">
                      <div
                        className="flex items-center gap-1.5 cursor-pointer"
                        onClick={() => handleBlockClick(idx, 'mon', row.mon, 'Monday', row.period)}
                        title="Click to edit period timing label"
                      >
                        <Clock size={13} className="text-[var(--slate-400)] shrink-0" />
                        <span className="font-semibold">{row.period}</span>
                        <Pencil size={11} className="opacity-60 ml-[3px] shrink-0" />
                      </div>
                      <button
                        type="button"
                        onClick={(e) => handleDeletePeriodRow(idx, e)}
                        title="Delete period row"
                        className="bg-transparent border-0 cursor-pointer text-[var(--slate-400)] p-[2px] hover:text-[#ef4444] transition-colors"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </td>
                  <td>
                    <div
                      className="rounded-[var(--radius-md)] py-[10px] px-3 min-h-[64px] flex flex-col justify-between transition-all duration-150 ease-in-out cursor-pointer bg-[var(--primary-50)] border border-[var(--primary-200)] hover:-translate-y-[2px] hover:shadow-[var(--shadow-sm)] hover:brightness-[0.97]"
                      onClick={() => handleBlockClick(idx, 'mon', row.mon, 'Monday', row.period)}
                      title="Click to edit Monday period"
                    >
                      <div className="text-[var(--primary-600)] font-bold text-[12.5px]">{row.mon}</div>
                      <div className="flex items-center gap-1 text-[11px] text-[var(--slate-400)] mt-1"><MapPin size={11} /> Room 204</div>
                    </div>
                  </td>
                  <td>
                    <div
                      className="rounded-[var(--radius-md)] py-[10px] px-3 min-h-[64px] flex flex-col justify-between transition-all duration-150 ease-in-out cursor-pointer bg-[#eff6ff] border border-[#bfdbfe] dark:bg-[#1e293b] dark:border-[#3b82f6] hover:-translate-y-[2px] hover:shadow-[var(--shadow-sm)] hover:brightness-[0.97]"
                      onClick={() => handleBlockClick(idx, 'tue', row.tue, 'Tuesday', row.period)}
                      title="Click to edit Tuesday period"
                    >
                      <div className="text-[#2563eb] dark:text-[#60a5fa] font-bold text-[12.5px]">{row.tue}</div>
                      <div className="flex items-center gap-1 text-[11px] text-[var(--slate-400)] mt-1"><MapPin size={11} /> Room 206</div>
                    </div>
                  </td>
                  <td>
                    <div
                      className="rounded-[var(--radius-md)] py-[10px] px-3 min-h-[64px] flex flex-col justify-between transition-all duration-150 ease-in-out cursor-pointer bg-[var(--primary-50)] border border-[var(--primary-200)] hover:-translate-y-[2px] hover:shadow-[var(--shadow-sm)] hover:brightness-[0.97]"
                      onClick={() => handleBlockClick(idx, 'wed', row.wed, 'Wednesday', row.period)}
                      title="Click to edit Wednesday period"
                    >
                      <div className="text-[var(--primary-600)] font-bold text-[12.5px]">{row.wed}</div>
                      <div className="flex items-center gap-1 text-[11px] text-[var(--slate-400)] mt-1"><MapPin size={11} /> Lab 3</div>
                    </div>
                  </td>
                  <td>
                    <div
                      className="rounded-[var(--radius-md)] py-[10px] px-3 min-h-[64px] flex flex-col justify-between transition-all duration-150 ease-in-out cursor-pointer bg-[var(--primary-50)] border border-[var(--primary-200)] hover:-translate-y-[2px] hover:shadow-[var(--shadow-sm)] hover:brightness-[0.97]"
                      onClick={() => handleBlockClick(idx, 'thu', row.thu, 'Thursday', row.period)}
                      title="Click to edit Thursday period"
                    >
                      <div className="text-[var(--primary-600)] font-bold text-[12.5px]">{row.thu}</div>
                      <div className="flex items-center gap-1 text-[11px] text-[var(--slate-400)] mt-1"><MapPin size={11} /> Room 204</div>
                    </div>
                  </td>
                  <td>
                    <div
                      className="rounded-[var(--radius-md)] py-[10px] px-3 min-h-[64px] flex flex-col justify-between transition-all duration-150 ease-in-out cursor-pointer bg-[var(--slate-50)] border border-[var(--border-light)] hover:-translate-y-[2px] hover:shadow-[var(--shadow-sm)] hover:brightness-[0.97]"
                      onClick={() => handleBlockClick(idx, 'fri', row.fri, 'Friday', row.period)}
                      title="Click to edit Friday period"
                    >
                      <div className="text-[var(--slate-600)] font-semibold text-[12.5px]">{row.fri}</div>
                      <div className="flex items-center gap-1 text-[11px] text-[var(--slate-400)] mt-1"><MapPin size={11} /> Room 102</div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Schedule Modal */}
      <EditScheduleModal
        isOpen={Boolean(editingBlock)}
        onClose={() => setEditingBlock(null)}
        blockData={editingBlock}
        onSaveBlock={handleSaveBlock}
      />
    </div>
  );
}

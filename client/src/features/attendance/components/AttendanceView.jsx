import React, { useState, useEffect } from 'react';
import {
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  HelpCircle,
  Save,
  Search,
  Filter,
  Users,
  Pencil,
  Plus,
  ArrowUpDown,
  Download
} from 'lucide-react';
import EditStudentModal from '../../students/components/EditStudentModal';
import AddStudentModal from '../../students/components/AddStudentModal';

export default function AttendanceView({ students, setStudents, sections = [], showToast }) {
  const [selectedDate, setSelectedDate] = useState('2026-10-06');
  const [selectedSection, setSelectedSection] = useState('Grade 10-A');
  const [search, setSearch] = useState('');

  // Modals for editing/adding students directly from Attendance view
  const [isEditStudentOpen, setIsEditStudentOpen] = useState(false);
  const [studentToEdit, setStudentToEdit] = useState(null);
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);

  // Initial attendance status map keyed by student id
  const [attendanceRecords, setAttendanceRecords] = useState(() => {
    const saved = localStorage.getItem(`portal_attendance_daily_2026-10-06`);
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    const map = {};
    students.forEach((s) => {
      map[s.id] = s.attendance >= 85 ? 'present' : s.attendance >= 75 ? 'late' : 'absent';
    });
    return map;
  });

  // Load date-specific attendance records when selectedDate changes
  useEffect(() => {
    const savedForDate = localStorage.getItem(`portal_attendance_daily_${selectedDate}`);
    if (savedForDate) {
      try {
        setAttendanceRecords(JSON.parse(savedForDate));
        return;
      } catch (e) {}
    }
    // Fallback to baseline based on each student's current attendance
    const map = {};
    students.forEach((s) => {
      map[s.id] = s.attendance >= 85 ? 'present' : s.attendance >= 75 ? 'late' : 'absent';
    });
    setAttendanceRecords(map);
  }, [selectedDate]);

  // Extract unique available sections list
  const availableSections = sections.length > 0
    ? sections.map(s => s.name || s.section)
    : ['Grade 10-A', 'Grade 10-B', 'Grade 11-A'];
  const allSectionNames = Array.from(new Set([
    ...availableSections,
    ...students.map(s => s.section).filter(Boolean)
  ]));

  // Consistent status resolver (used everywhere so table and summary pills never mismatch)
  const getStudentStatus = (studentId, currentAttendance) => {
    if (attendanceRecords[studentId]) return attendanceRecords[studentId];
    return currentAttendance >= 85 ? 'present' : currentAttendance >= 75 ? 'late' : 'absent';
  };

  const handleStatusChange = (studentId, status) => {
    setAttendanceRecords(prev => {
      const updated = {
        ...prev,
        [studentId]: status
      };
      localStorage.setItem(`portal_attendance_daily_${selectedDate}`, JSON.stringify(updated));
      return updated;
    });
  };

  const markAll = (status) => {
    const updated = { ...attendanceRecords };
    filteredStudents.forEach(s => {
      updated[s.id] = status;
    });
    setAttendanceRecords(updated);
    localStorage.setItem(`portal_attendance_daily_${selectedDate}`, JSON.stringify(updated));
    showToast(`Marked ${filteredStudents.length} students as ${status}`);
  };

  // Adjust attendance percentage (+1 or -1) directly on the row
  const handleAdjustAttendance = (studentId, delta) => {
    if (!setStudents) return;
    setStudents(prev =>
      prev.map(s => {
        if (s.id === studentId) {
          const newAtt = Math.max(0, Math.min(100, s.attendance + delta));
          return { ...s, attendance: newAtt };
        }
        return s;
      })
    );
  };

  // Save records permanently to React state, localStorage, and disk project files via /api/save-defaults
  const handleSave = async () => {
    const updatedStudents = students.map(s => {
      const rec = getStudentStatus(s.id, s.attendance);
      let newAtt = s.attendance;
      if (rec === 'absent' && s.attendance > 10) newAtt = Math.max(0, s.attendance - 1);
      if (rec === 'present' && s.attendance < 100) newAtt = Math.min(100, s.attendance + 1);
      return {
        ...s,
        attendance: newAtt
      };
    });

    if (setStudents) {
      setStudents(updatedStudents);
    }

    localStorage.setItem('portal_students', JSON.stringify(updatedStudents));
    localStorage.setItem(`portal_attendance_daily_${selectedDate}`, JSON.stringify(attendanceRecords));

    // Persist permanently into project folder via backend endpoint
    try {
      const master = JSON.parse(localStorage.getItem('portal_master_default') || '{}');
      const payload = {
        ...master,
        students: updatedStudents,
        savedAt: new Date().toISOString()
      };
      localStorage.setItem('portal_master_default', JSON.stringify(payload));

      const resp = await fetch('/api/save-defaults', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (resp.ok) {
        showToast(`✓ Saved Attendance for ${selectedSection} (${selectedDate}) permanently to project files in folder!`);
        return;
      }
    } catch (e) {
      console.warn('Backend save:', e);
    }

    showToast(`✓ Attendance for ${selectedSection} on ${selectedDate} saved & student records updated.`);
  };

  // Handle saving an edited student from the inline modal
  const handleSaveStudent = async (updatedSt, originalId = updatedSt.id) => {
    const updatedList = students.map(s => (s.id === originalId ? updatedSt : s));
    if (setStudents) setStudents(updatedList);
    localStorage.setItem('portal_students', JSON.stringify(updatedList));

    try {
      const master = JSON.parse(localStorage.getItem('portal_master_default') || '{}');
      const payload = { ...master, students: updatedList };
      localStorage.setItem('portal_master_default', JSON.stringify(payload));
      await fetch('/api/save-defaults', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (e) {}

    showToast(`✓ Updated profile for ${updatedSt.name} (${updatedSt.id})`);
  };

  // Handle adding a new student from the inline modal
  const handleAddStudent = async (newSt) => {
    const updatedList = [newSt, ...students];
    if (setStudents) setStudents(updatedList);
    localStorage.setItem('portal_students', JSON.stringify(updatedList));

    try {
      const master = JSON.parse(localStorage.getItem('portal_master_default') || '{}');
      const payload = { ...master, students: updatedList };
      localStorage.setItem('portal_master_default', JSON.stringify(payload));
      await fetch('/api/save-defaults', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (e) {}

    showToast(`Enrolled new student ${newSt.name} into ${newSt.section}`);
  };

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
                          s.id.toLowerCase().includes(search.toLowerCase());
    const matchesSection = selectedSection === 'All' || s.section === selectedSection || s.class === selectedSection;
    return matchesSearch && matchesSection;
  });

  const total = filteredStudents.length;
  const presentCount = filteredStudents.filter(s => getStudentStatus(s.id, s.attendance) === 'present').length;
  const lateCount = filteredStudents.filter(s => getStudentStatus(s.id, s.attendance) === 'late').length;
  const absentCount = filteredStudents.filter(s => getStudentStatus(s.id, s.attendance) === 'absent').length;

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-5 gap-4 flex-wrap">
        <div>
          <h1 className="font-[family-name:var(--font-heading)] text-[26px] font-bold text-[var(--slate-900)] leading-[1.2]">
            Attendance Sheet
          </h1>
          <p className="text-[13.5px] text-[var(--slate-500)] mt-1">
            Daily roll call and section-level attendance registration. Changes save permanently into project folder.
          </p>
        </div>

        <div className="flex items-center gap-[10px]">
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setIsAddStudentOpen(true)}
            title="Enroll a student directly into this section"
          >
            <Plus size={14} />
            <span>Add Student</span>
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => markAll('present')}>
            Mark all present
          </button>
          <button className="btn btn-primary" onClick={handleSave} title="Save records permanently into project folder">
            <Save size={16} />
            <span>Save records</span>
          </button>
        </div>
      </div>

      {/* Filter Bar & Summary */}
      <div className="bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-lg)] py-[18px] px-5 mb-5 flex flex-col gap-4 transition-[background-color,border-color,color,box-shadow] duration-400">
        <div className="flex items-end gap-4 flex-wrap">
          <div className="flex flex-col gap-1.5">
            <label className="text-[11.5px] font-semibold text-[var(--slate-600)]">Academic Section</label>
            <select
              className="select-input"
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
            >
              <option value="All">All Sections ({students.length} students)</option>
              {allSectionNames.map((secName) => {
                const count = students.filter(s => s.section === secName || s.class === secName).length;
                return (
                  <option key={secName} value={secName}>
                    {secName} ({count} students)
                  </option>
                );
              })}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[11.5px] font-semibold text-[var(--slate-600)]">Roll Call Date</label>
            <input
              type="date"
              className="text-input"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-1.5 flex-1 min-w-[220px]">
            <label className="text-[11.5px] font-semibold text-[var(--slate-600)]">Find Student</label>
            <div className="relative flex items-center">
              <Search size={14} className="pointer-events-none absolute left-[10px] text-[var(--slate-400)]" />
              <input
                type="text"
                placeholder="Search by name or ID..."
                className="text-input w-full pl-8!"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Quick Summary Pill Bar */}
        <div className="flex items-center gap-3 border-t border-[var(--border-light)] pt-[14px] flex-wrap">
          <div className="flex items-center gap-1.5 py-[5px] px-3 rounded-[var(--radius-full)] text-[12px] font-medium bg-[var(--emerald-50)] text-[var(--emerald-600)] border border-[var(--emerald-100)]">
            <CheckCircle size={15} />
            <span>Present: <strong>{presentCount}</strong> / {total}</span>
          </div>
          <div className="flex items-center gap-1.5 py-[5px] px-3 rounded-[var(--radius-full)] text-[12px] font-medium bg-[var(--amber-50)] text-[var(--amber-600)] border border-[var(--amber-100)]">
            <Clock size={15} />
            <span>Late: <strong>{lateCount}</strong></span>
          </div>
          <div className="flex items-center gap-1.5 py-[5px] px-3 rounded-[var(--radius-full)] text-[12px] font-medium bg-[var(--rose-50)] text-[var(--rose-600)] border border-[var(--rose-100)]">
            <XCircle size={15} />
            <span>Absent: <strong>{absentCount}</strong></span>
          </div>
        </div>
      </div>

      {/* Roster Table */}
      <div className="bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-lg)] py-4 px-5 overflow-x-auto transition-[background-color,border-color,color,box-shadow] duration-400">
        <table className="w-full border-collapse text-[13px] [&_th]:text-left [&_th]:py-[10px] [&_th]:px-3 [&_th]:text-[11px] [&_th]:font-semibold [&_th]:text-[var(--slate-400)] [&_th]:tracking-[0.5px] [&_th]:border-b [&_th]:border-[var(--border-light)] [&_td]:py-3 [&_td]:px-3 [&_td]:border-b [&_td]:border-[var(--border-light)]">
          <thead>
            <tr>
              <th>STUDENT</th>
              <th>SECTION</th>
              <th>TERM ATTENDANCE</th>
              <th>STATUS</th>
              <th>MARK ROLL CALL</th>
              <th className="text-right!">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((st) => {
              const currentStatus = getStudentStatus(st.id, st.attendance);
              return (
                <tr key={st.id}>
                  <td>
                    <div className="flex items-center gap-[10px]">
                      <div className="w-[34px] h-[34px] rounded-full bg-[var(--slate-100)] text-[var(--slate-700)] font-bold text-[11.5px] flex items-center justify-center relative overflow-hidden shrink-0">
                        {st.photo && (
                          <img
                            src={st.photo}
                            alt={st.name}
                            className="absolute top-0 left-0 w-full h-full object-cover rounded-full"
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          />
                        )}
                        <span className="relative z-0">{st.initials}</span>
                      </div>
                      <div>
                        <div className="font-semibold text-[var(--slate-900)]">{st.name}</div>
                        <div className="text-[11px] text-[var(--slate-400)]">{st.id}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-purple text-[11px]!">
                      {st.section || 'Grade 10-A'}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center gap-[10px] w-40">
                      <div className="flex-1 h-1.5 bg-[var(--slate-200)] rounded-[4px] overflow-hidden">
                        <div
                          className="h-full rounded-[4px]"
                          style={{
                            width: `${st.attendance}%`,
                            backgroundColor: st.attendance >= 85 ? '#10b981' : st.attendance >= 75 ? '#f59e0b' : '#ef4444'
                          }}
                        />
                      </div>
                      <span className="text-[12px] font-semibold text-[var(--slate-700)] min-w-8">{st.attendance}%</span>
                      <div className="inline-flex gap-[3px] items-center ml-1.5">
                        <button
                          type="button"
                          className="w-[22px] h-[22px] rounded-[4px] border! border-[var(--border-light)]! bg-[var(--bg-surface)]! text-[var(--slate-700)] font-bold text-[13px] leading-none flex items-center justify-center cursor-pointer transition-all duration-150 ease-in-out select-none hover:bg-[var(--slate-100)]! hover:border-[var(--primary-500)]! hover:text-[var(--primary-600)] active:scale-[0.92]"
                          onClick={() => handleAdjustAttendance(st.id, -1)}
                          title="Decrease attendance by 1%"
                        >
                          -
                        </button>
                        <button
                          type="button"
                          className="w-[22px] h-[22px] rounded-[4px] border! border-[var(--border-light)]! bg-[var(--bg-surface)]! text-[var(--slate-700)] font-bold text-[13px] leading-none flex items-center justify-center cursor-pointer transition-all duration-150 ease-in-out select-none hover:bg-[var(--slate-100)]! hover:border-[var(--primary-500)]! hover:text-[var(--primary-600)] active:scale-[0.92]"
                          onClick={() => handleAdjustAttendance(st.id, 1)}
                          title="Increase attendance by 1%"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        currentStatus === 'present'
                          ? 'badge-active'
                          : currentStatus === 'late'
                          ? 'badge-draft'
                          : 'badge-archived'
                      }`}
                    >
                      {currentStatus.toUpperCase()}
                    </span>
                  </td>
                  <td>
                    <div className="inline-flex border border-[var(--border-light)] rounded-[var(--radius-md)] overflow-hidden">
                      <button
                        className={`py-[5px] px-3 text-[12px] font-semibold border-r! border-[var(--border-light)]! transition-all duration-150 ease-in-out ${
                          currentStatus === 'present'
                            ? 'bg-[#10b981]! text-white'
                            : 'bg-[var(--bg-surface)]! text-[var(--slate-600)] hover:bg-[var(--slate-50)]!'
                        }`}
                        onClick={() => handleStatusChange(st.id, 'present')}
                        title="Mark Present"
                      >
                        Present
                      </button>
                      <button
                        className={`py-[5px] px-3 text-[12px] font-semibold border-r! border-[var(--border-light)]! transition-all duration-150 ease-in-out ${
                          currentStatus === 'late'
                            ? 'bg-[#f59e0b]! text-white'
                            : 'bg-[var(--bg-surface)]! text-[var(--slate-600)] hover:bg-[var(--slate-50)]!'
                        }`}
                        onClick={() => handleStatusChange(st.id, 'late')}
                        title="Mark Late"
                      >
                        Late
                      </button>
                      <button
                        className={`py-[5px] px-3 text-[12px] font-semibold border-r-0! transition-all duration-150 ease-in-out ${
                          currentStatus === 'absent'
                            ? 'bg-[#ef4444]! text-white'
                            : 'bg-[var(--bg-surface)]! text-[var(--slate-600)] hover:bg-[var(--slate-50)]!'
                        }`}
                        onClick={() => handleStatusChange(st.id, 'absent')}
                        title="Mark Absent"
                      >
                        Absent
                      </button>
                    </div>
                  </td>
                  <td className="text-right">
                    <button
                      className="btn btn-secondary btn-sm py-1! px-2! text-[11.5px]! gap-1!"
                      onClick={() => {
                        setStudentToEdit(st);
                        setIsEditStudentOpen(true);
                      }}
                      title="Edit student profile and photo"
                    >
                      <Pencil size={11} />
                      <span>Edit</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Edit Student Modal */}
      {studentToEdit && (
        <EditStudentModal
          isOpen={isEditStudentOpen}
          onClose={() => {
            setIsEditStudentOpen(false);
            setStudentToEdit(null);
          }}
          student={studentToEdit}
          onSaveStudent={handleSaveStudent}
          onDeleteStudent={(id) => {
            const remaining = students.filter(s => s.id !== id);
            if (setStudents) setStudents(remaining);
            localStorage.setItem('portal_students', JSON.stringify(remaining));
            setIsEditStudentOpen(false);
            showToast('Student record removed.');
          }}
        />
      )}

      {/* Add Student Modal */}
      <AddStudentModal
        isOpen={isAddStudentOpen}
        onClose={() => setIsAddStudentOpen(false)}
        onAddStudent={handleAddStudent}
      />
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { Mail, BookOpen, Award, Plus, Search, Filter, Trash2, Pencil, Building2 } from 'lucide-react';
import { TEACHERS_LIST, INITIAL_DEPARTMENTS } from '../../../data/portalData';
import AddTeacherModal from './AddTeacherModal';
import EditTeacherModal from './EditTeacherModal';
import ManageDepartmentsModal from './ManageDepartmentsModal';

export default function TeachersView({
  courses,
  setCourses,
  showToast,
  teachers: propTeachers,
  setTeachers: propSetTeachers,
  departments = INITIAL_DEPARTMENTS,
  onAddDepartment,
  onRenameDepartment,
  onDeleteDepartment
}) {
  const [internalTeachers, setInternalTeachers] = useState(() => {
    const saved = localStorage.getItem('portal_teachers');
    return saved ? JSON.parse(saved) : TEACHERS_LIST;
  });

  const teachers = propTeachers || internalTeachers;
  const setTeachers = propSetTeachers || setInternalTeachers;

  useEffect(() => {
    if (!propTeachers) {
      localStorage.setItem('portal_teachers', JSON.stringify(internalTeachers));
    }
  }, [internalTeachers, propTeachers]);

  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [isAddTeacherOpen, setIsAddTeacherOpen] = useState(false);
  const [isEditTeacherOpen, setIsEditTeacherOpen] = useState(false);
  const [isManageDeptOpen, setIsManageDeptOpen] = useState(false);
  const [teacherToEdit, setTeacherToEdit] = useState(null);

  const filteredTeachers = teachers.filter(t => {
    if (departmentFilter !== 'All' && t.department !== departmentFilter) return false;
    if (search && !t.name.toLowerCase().includes(search.toLowerCase()) && !t.email.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleAddTeacher = (newT) => {
    setTeachers(prev => [newT, ...prev]);
    showToast(`Added faculty member ${newT.name}`);
  };

  const handleSaveTeacher = (updatedT) => {
    const oldName = teacherToEdit?.name;
    setTeachers(prev => prev.map(t => (t.name === oldName ? updatedT : t)));
    if (setCourses && oldName && oldName !== updatedT.name) {
      setCourses(prev =>
        prev.map(c => (c.teacher === oldName ? { ...c, teacher: updatedT.name } : c))
      );
    }
    showToast(`Updated faculty details for ${updatedT.name}`);
  };

  const handleDeleteTeacher = (name) => {
    if (window.confirm(`Remove faculty member ${name}?`)) {
      setTeachers(prev => prev.filter(t => t.name !== name));
      if (setCourses) {
        setCourses(prev =>
          prev.map(c => (c.teacher === name ? { ...c, teacher: 'Unassigned' } : c))
        );
      }
      showToast(`Faculty member removed.`);
    }
  };

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-5 gap-4 flex-wrap">
        <div>
          <h1 className="font-[family-name:var(--font-heading)] text-[26px] font-bold text-[var(--slate-900)] leading-[1.2]">
            Teachers & Faculty
          </h1>
          <p className="text-[13.5px] text-[var(--slate-500)] mt-1">
            Institute educators, department leads, and course assignment roster.
          </p>
        </div>

        <div className="flex gap-2 items-center">
          <button
            className="btn btn-secondary"
            onClick={() => setIsManageDeptOpen(true)}
            title="Add or organize departments"
          >
            <Building2 size={16} />
            <span>Manage Departments</span>
          </button>

          <button
            className="btn btn-primary"
            onClick={() => setIsAddTeacherOpen(true)}
          >
            <Plus size={16} />
            <span>Add faculty member</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between gap-4 mb-[22px] flex-wrap">
        <div className="relative flex items-center w-80 max-w-full">
          <Search size={15} className="pointer-events-none absolute left-3 text-[var(--slate-400)]" />
          <input
            type="text"
            className="text-input w-full pl-9!"
            placeholder="Search teachers by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto">
          {['All', ...departments].map(dept => (
            <button
              key={dept}
              className={`py-1.5 px-3 text-[12.5px] font-medium rounded-[var(--radius-full)] transition-all duration-150 ease-in-out border! whitespace-nowrap ${
                departmentFilter === dept
                  ? 'bg-[var(--primary-600)]! text-white border-[var(--primary-600)]!'
                  : 'text-[var(--slate-600)] bg-[var(--bg-surface)]! border-[var(--border-light)]! hover:bg-[var(--slate-100)]!'
              }`}
              onClick={() => setDepartmentFilter(dept)}
            >
              {dept}
            </button>
          ))}
          <button
            type="button"
            className="py-1.5 px-3 text-[12.5px] font-medium rounded-[var(--radius-full)] bg-[var(--bg-surface)]! border! border-dashed! border-[var(--border-light)]! text-[var(--primary-600)] inline-flex items-center gap-[3px] transition-all duration-150 ease-in-out hover:bg-[var(--slate-100)]! whitespace-nowrap"
            onClick={() => setIsManageDeptOpen(true)}
            title="Add new department"
          >
            <Plus size={12} />
            <span>Dept</span>
          </button>
        </div>
      </div>

      {/* Teachers Grid */}
      <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-[18px]">
        {filteredTeachers.map(teacher => {
          const assignedCourses = courses.filter(c => c.teacher === teacher.name);
          return (
            <div
              key={teacher.name}
              className="bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-lg)] p-[18px] flex flex-col justify-between transition-all duration-150 ease-in-out hover:border-[var(--border-hover)] hover:shadow-[var(--shadow-md)] hover:-translate-y-[2px]"
            >
              <div className="flex items-center gap-3 mb-[14px]">
                <div className="w-[42px] h-[42px] rounded-full bg-[var(--primary-100)] text-[var(--primary-700)] font-bold text-[14px] flex items-center justify-center shrink-0 overflow-hidden relative">
                  {teacher.photo && (
                    <img
                      src={teacher.photo}
                      alt={teacher.name}
                      className="w-full h-full object-cover rounded-full"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  )}
                  <span>{teacher.avatar}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-[14.5px] font-bold text-[var(--slate-900)]">{teacher.name}</h3>
                  <div className="text-[11.5px] text-[var(--slate-500)] mt-[2px]">{teacher.role}</div>
                </div>
                <div className="flex gap-1 items-center">
                  <button
                    className="p-1 rounded-[var(--radius-sm)] text-[var(--slate-400)] bg-transparent! border! border-[var(--border-light)]! cursor-pointer inline-flex items-center justify-center transition-all duration-150 ease-in-out hover:text-[var(--primary-600)] hover:bg-[var(--primary-50)]! hover:border-[var(--primary-300)]!"
                    onClick={() => {
                      setTeacherToEdit(teacher);
                      setIsEditTeacherOpen(true);
                    }}
                    title="Edit faculty details and photo"
                  >
                    <Pencil size={13} />
                  </button>
                  <button
                    className="p-1 rounded-[var(--radius-sm)] text-[var(--slate-400)] bg-transparent! border! border-[var(--border-light)]! cursor-pointer inline-flex items-center justify-center transition-all duration-150 ease-in-out hover:text-[#ef4444] hover:bg-[#fee2e2]! hover:border-[#fca5a5]!"
                    onClick={() => handleDeleteTeacher(teacher.name)}
                    title="Remove faculty member"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2 py-3 border-y border-[var(--border-light)] mb-3">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="text-[var(--slate-400)]">Department:</span>
                  <span className="badge badge-purple">{teacher.department}</span>
                </div>

                {teacher.assignedClass && (
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-[var(--slate-400)]">Class Teacher:</span>
                    <span className="badge badge-active text-[11px]!">
                      {teacher.assignedClass}
                    </span>
                  </div>
                )}

                {teacher.room && (
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-[var(--slate-400)]">Office / Room:</span>
                    <span className="text-[12px] font-semibold text-[var(--slate-700)]">
                      {teacher.room}
                    </span>
                  </div>
                )}

                {teacher.phone && (
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-[var(--slate-400)]">Phone:</span>
                    <span className="text-[12px] text-[var(--slate-600)]">
                      {teacher.phone}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between text-[12px]">
                  <span className="text-[var(--slate-400)]">Assigned:</span>
                  <span className="font-semibold text-[var(--slate-700)]">
                    {assignedCourses.length} {assignedCourses.length === 1 ? 'course' : 'courses'}
                  </span>
                </div>

                {assignedCourses.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {assignedCourses.map(c => (
                      <span
                        key={c.id}
                        className="text-[11px] bg-[var(--slate-50)] border border-[var(--border-light)] text-[var(--slate-700)] py-[2px] px-[7px] rounded-[4px]"
                      >
                        {c.name} ({c.code})
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center">
                <a href={`mailto:${teacher.email}`} className="inline-flex items-center gap-1.5 text-[11.5px] text-[var(--primary-600)] no-underline hover:underline">
                  <Mail size={13} />
                  <span>{teacher.email}</span>
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Teacher Modal */}
      <AddTeacherModal
        isOpen={isAddTeacherOpen}
        onClose={() => setIsAddTeacherOpen(false)}
        onAddTeacher={handleAddTeacher}
        departments={departments}
        onAddDepartment={onAddDepartment}
      />

      {/* Edit Teacher Modal */}
      <EditTeacherModal
        isOpen={isEditTeacherOpen}
        onClose={() => {
          setIsEditTeacherOpen(false);
          setTeacherToEdit(null);
        }}
        teacher={teacherToEdit}
        onSaveTeacher={handleSaveTeacher}
        departments={departments}
        onAddDepartment={onAddDepartment}
      />

      {/* Manage Departments Modal */}
      <ManageDepartmentsModal
        isOpen={isManageDeptOpen}
        onClose={() => setIsManageDeptOpen(false)}
        departments={departments}
        onAddDepartment={onAddDepartment}
        onRenameDepartment={onRenameDepartment}
        onDeleteDepartment={onDeleteDepartment}
        teachers={teachers}
      />
    </div>
  );
}

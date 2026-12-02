import React, { useState, useEffect } from 'react';
import {
  Plus,
  Pencil,
  Rocket,
  Info,
  X,
  Check,
  ChevronRight,
  BookOpen,
  Atom,
  Binary,
  BookMarked,
  Leaf,
  BarChart3,
  FlaskConical,
  Landmark,
  Palette,
  TrendingUp,
  Globe2,
  Feather,
  Sparkles,
  ArrowRight,
  Trash2,
  Lock,
  Copy
} from 'lucide-react';

import EditSectionModal from './EditSectionModal';
import EditCourseModal from './EditCourseModal';

export default function CoursesSectionsView({
  courses,
  setCourses,
  sections,
  setSections,
  teachers,
  onOpenCreateCourse,
  onOpenAddSection,
  showToast,
  selectedCourseId: propSelectedCourseId,
  setSelectedCourseId: propSetSelectedCourseId
}) {
  // Filters & State
  const [selectedGrade, setSelectedGrade] = useState('All grades');
  const [selectedTerm, setSelectedTerm] = useState('Fall term 2026');
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'active' | 'draft' | 'archived'
  const [page, setPage] = useState(1);
  const [itemsPerPage] = useState(6);
  const [showAllSections, setShowAllSections] = useState(false);
  const [sectionToEdit, setSectionToEdit] = useState(null);
  const [courseToEdit, setCourseToEdit] = useState(null);

  // Selected course for editing drawer
  const [internalCourseId, setInternalCourseId] = useState('mat-101');
  const selectedCourseId = propSelectedCourseId || internalCourseId;
  const setSelectedCourseId = propSetSelectedCourseId || setInternalCourseId;
  const [isDrawerOpen, setIsDrawerOpen] = useState(true);

  // Form state for right drawer
  const selectedCourse = courses.find(c => c.id === selectedCourseId) || courses[0];
  const [editFormData, setEditFormData] = useState({
    name: selectedCourse?.name || '',
    code: selectedCourse?.code || '',
    credits: selectedCourse?.credits || '4 credits',
    description: selectedCourse?.description || '',
    teacher: selectedCourse?.teacher || 'Daniel Reed',
    status: selectedCourse?.status || 'Active',
    section: 'Grade 10 - Section A',
    capacity: selectedCourse?.capacity || 36,
    attendanceMin: selectedCourse?.attendanceMin || '85%',
    term: 'Fall 2026 · 16 weeks',
    elements: {
      attendance: selectedCourse?.elements?.attendance ?? true,
      growth: selectedCourse?.elements?.growth ?? true,
      examResults: selectedCourse?.elements?.examResults ?? true,
      resources: selectedCourse?.elements?.resources ?? true
    }
  });

  // When selectedCourse or courses list updates, synchronize form
  useEffect(() => {
    if (selectedCourse) {
      setEditFormData({
        name: selectedCourse.name || '',
        code: selectedCourse.code || '',
        credits: selectedCourse.credits || '4 credits',
        description: selectedCourse.description || '',
        teacher: selectedCourse.teacher || 'Daniel Reed',
        status: selectedCourse.status || 'Active',
        section: `${selectedCourse.grade || 'Grade 10'} - Section ${(Array.isArray(selectedCourse.sections) ? selectedCourse.sections[0]?.split('-')[1] : null) || 'A'}`,
        capacity: selectedCourse.capacity || 36,
        attendanceMin: selectedCourse.attendanceMin || '85%',
        term: 'Fall 2026 · 16 weeks',
        elements: {
          attendance: selectedCourse.elements?.attendance ?? true,
          growth: selectedCourse.elements?.growth ?? true,
          examResults: selectedCourse.elements?.examResults ?? true,
          resources: selectedCourse.elements?.resources ?? true
        }
      });
    }
  }, [selectedCourseId, courses]);

  // When user clicks a course card
  const handleSelectCourse = (course) => {
    setSelectedCourseId(course.id);
    setIsDrawerOpen(true);
  };

  // Launch course handler for Draft
  const handleLaunchCourse = (courseId, e) => {
    if (e) e.stopPropagation();
    setCourses(prev =>
      prev.map(c => (c.id === courseId ? { ...c, status: 'Active', studentsCount: 64 } : c))
    );
    showToast('Course launched successfully! Syllabus and section enrollments are now live.');
  };

  // Quick Duplicate course handler
  const handleDuplicateCourse = (course, e) => {
    if (e) e.stopPropagation();
    const newCourse = {
      ...course,
      id: `${course.id}-copy-${Date.now().toString().slice(-4)}`,
      name: `${course.name} (Copy)`,
      code: `${course.code}-C`,
      status: 'Draft',
      studentsCount: 0
    };
    setCourses(prev => [newCourse, ...prev]);
    showToast(`Duplicated course as "${newCourse.name}" (Draft).`);
  };

  // Quick Toggle Course Status
  const handleToggleCourseStatus = (courseId, newStatus, e) => {
    if (e) e.stopPropagation();
    setCourses(prev =>
      prev.map(c => (c.id === courseId ? { ...c, status: newStatus } : c))
    );
    showToast(`Updated course status to "${newStatus}".`);
  };

  // Filter courses
  const filteredCourses = courses.filter(c => {
    if (selectedGrade !== 'All grades' && c.grade !== selectedGrade) return false;
    if (activeTab === 'active' && c.status !== 'Active') return false;
    if (activeTab === 'draft' && c.status !== 'Draft') return false;
    if (activeTab === 'archived' && c.status !== 'Archived') return false;
    return true;
  });

  const totalFiltered = filteredCourses.length;
  const displayedCourses = filteredCourses.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  // Tab counts
  const allCount = courses.length;
  const activeCount = courses.filter(c => c.status === 'Active').length;
  const draftCount = courses.filter(c => c.status === 'Draft').length;
  const archivedCount = courses.filter(c => c.status === 'Archived').length;

  // Toggle drawer element setting
  const toggleElement = (key) => {
    setEditFormData(prev => ({
      ...prev,
      elements: {
        ...prev.elements,
        [key]: !prev.elements[key]
      }
    }));
  };

  // Save changes from side drawer
  const handleSaveChanges = (e) => {
    e.preventDefault();
    setCourses(prev =>
      prev.map(c => {
        if (c.id === selectedCourseId) {
          return {
            ...c,
            name: editFormData.name,
            code: editFormData.code,
            credits: editFormData.credits,
            description: editFormData.description,
            teacher: editFormData.teacher,
            status: editFormData.status,
            capacity: Number(editFormData.capacity),
            attendanceMin: editFormData.attendanceMin,
            elements: { ...editFormData.elements }
          };
        }
        return c;
      })
    );

    // Also update class sections table if section matches
    setSections(prev =>
      prev.map(s => {
        const secSearch = editFormData.section ? editFormData.section.replace(' - Section ', '-') : '';
        if (secSearch && s.section.includes(secSearch)) {
          return {
            ...s,
            classTeacher: editFormData.teacher,
            capacity: Number(editFormData.capacity) || s.capacity
          };
        }
        return s;
      })
    );

    showToast(`✓ Changes saved for ${editFormData.name} · ${editFormData.section}`);
  };

  // Delete course
  const handleDeleteCourse = (courseId) => {
    if (window.confirm(`Are you sure you want to delete "${selectedCourse.name}" from the curriculum?`)) {
      setCourses(prev => prev.filter(c => c.id !== courseId));
      setIsDrawerOpen(false);
      showToast(`Course "${selectedCourse.name}" has been deleted.`);
    }
  };

  // Icon renderer
  const renderCourseIcon = (iconType) => {
    switch (iconType) {
      case 'sigma':
        return <span className="text-[20px] font-bold text-[var(--primary-600)] leading-none">Σ</span>;
      case 'atom':
        return <Atom size={19} className="text-[#3b82f6]" />;
      case 'code':
        return <Binary size={19} className="text-[#8b5cf6]" />;
      case 'book':
        return <BookMarked size={19} className="text-[#6366f1]" />;
      case 'leaf':
        return <Leaf size={19} className="text-[#10b981]" />;
      case 'chart':
        return <BarChart3 size={19} className="text-[#f59e0b]" />;
      case 'flask':
        return <FlaskConical size={19} className="text-[#ec4899]" />;
      case 'landmark':
        return <Landmark size={19} className="text-[#d97706]" />;
      case 'palette':
        return <Palette size={19} className="text-[#a855f7]" />;
      case 'trending':
        return <TrendingUp size={19} className="text-[#06b6d4]" />;
      case 'globe':
        return <Globe2 size={19} className="text-[#059669]" />;
      case 'feather':
        return <Feather size={19} className="text-[#6366f1]" />;
      default:
        return <BookOpen size={19} className="text-[var(--primary-600)]" />;
    }
  };

  const sectionsToShow = showAllSections ? sections : sections.slice(0, 3);

  return (
    <div className="flex flex-col xl:flex-row gap-7 relative items-start">
      {/* Main Left Content Area */}
      <div className="flex-1 min-w-0 w-full">
        {/* Top View Title & Actions */}
        <div className="flex items-start justify-between mb-5 gap-4 flex-wrap">
          <div>
            <h1 className="font-[family-name:var(--font-heading)] text-[26px] font-bold text-[var(--slate-900)] leading-[1.2]">Courses & sections</h1>
            <p className="text-[13.5px] text-[var(--slate-500)] mt-1">Shape your curriculum and give every section the right tools.</p>
          </div>

          <div className="flex items-center gap-[10px]">
            <button className="btn btn-secondary" onClick={onOpenAddSection}>
              <Plus size={16} />
              <span>Add section</span>
            </button>
            <button className="btn btn-primary" onClick={onOpenCreateCourse}>
              <Plus size={16} />
              <span>Create course</span>
            </button>
          </div>
        </div>

        {/* Filters and Tags Bar */}
        <div className="flex items-center justify-between mb-[18px] gap-3 flex-wrap transition-colors duration-300">
          <div className="flex items-center gap-[10px]">
            <select
              className="select-input py-[7px]! px-[14px]! text-[13px]! text-[var(--slate-700)]! cursor-pointer"
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
            >
              <option value="All grades">All grades</option>
              <option value="Grade 10">Grade 10</option>
              <option value="Grade 11">Grade 11</option>
              <option value="Grade 12">Grade 12</option>
            </select>

            <select
              className="select-input py-[7px]! px-[14px]! text-[13px]! text-[var(--slate-700)]! cursor-pointer"
              value={selectedTerm}
              onChange={(e) => setSelectedTerm(e.target.value)}
            >
              <option value="Fall term 2026">Fall term 2026</option>
              <option value="Spring term 2027">Spring term 2027</option>
            </select>
          </div>

          <div className="bg-[var(--primary-50)] text-[var(--primary-700)] dark:text-[var(--primary-400)] py-1.5 px-[14px] rounded-full text-[12px] font-semibold border border-[var(--primary-200)]">
            Institute-wide access
          </div>
        </div>

        {/* Status Tabs Navigation */}
        <div className="flex items-center gap-5 border-b border-[var(--border-light)] mb-[22px] overflow-x-auto whitespace-nowrap">
          <button
            className={`relative pt-2 px-1 pb-3 text-[13.5px] transition-colors duration-150 ease-in-out ${
              activeTab === 'all'
                ? 'text-[var(--primary-600)] font-semibold after:content-[""] after:absolute after:-bottom-px after:left-0 after:right-0 after:h-[2px] after:bg-[var(--primary-600)] after:rounded-[2px]'
                : 'font-medium text-[var(--slate-500)] hover:text-[var(--slate-800)]'
            }`}
            onClick={() => { setActiveTab('all'); setPage(1); }}
          >
            All courses · {allCount}
          </button>
          <button
            className={`relative pt-2 px-1 pb-3 text-[13.5px] transition-colors duration-150 ease-in-out ${
              activeTab === 'active'
                ? 'text-[var(--primary-600)] font-semibold after:content-[""] after:absolute after:-bottom-px after:left-0 after:right-0 after:h-[2px] after:bg-[var(--primary-600)] after:rounded-[2px]'
                : 'font-medium text-[var(--slate-500)] hover:text-[var(--slate-800)]'
            }`}
            onClick={() => { setActiveTab('active'); setPage(1); }}
          >
            Active · {activeCount}
          </button>
          <button
            className={`relative pt-2 px-1 pb-3 text-[13.5px] transition-colors duration-150 ease-in-out ${
              activeTab === 'draft'
                ? 'text-[var(--primary-600)] font-semibold after:content-[""] after:absolute after:-bottom-px after:left-0 after:right-0 after:h-[2px] after:bg-[var(--primary-600)] after:rounded-[2px]'
                : 'font-medium text-[var(--slate-500)] hover:text-[var(--slate-800)]'
            }`}
            onClick={() => { setActiveTab('draft'); setPage(1); }}
          >
            Draft · {draftCount}
          </button>
          <button
            className={`relative pt-2 px-1 pb-3 text-[13.5px] transition-colors duration-150 ease-in-out ${
              activeTab === 'archived'
                ? 'text-[var(--primary-600)] font-semibold after:content-[""] after:absolute after:-bottom-px after:left-0 after:right-0 after:h-[2px] after:bg-[var(--primary-600)] after:rounded-[2px]'
                : 'font-medium text-[var(--slate-500)] hover:text-[var(--slate-800)]'
            }`}
            onClick={() => { setActiveTab('archived'); setPage(1); }}
          >
            Archived · {archivedCount}
          </button>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-4 mb-5">
          {displayedCourses.map((course) => {
            const isSelected = selectedCourseId === course.id && isDrawerOpen;
            return (
              <div
                key={course.id}
                className={`bg-[var(--bg-surface)] border rounded-[var(--radius-lg)] p-[18px] flex flex-col justify-between cursor-pointer transition-all duration-200 ease-in-out min-h-[168px] ${
                  isSelected
                    ? 'border-[var(--primary-500)] shadow-[0_0_0_1.5px_var(--primary-500),0_4px_12px_rgba(99,102,241,0.12)]'
                    : 'border-[var(--border-light)] hover:border-[var(--border-hover)] hover:shadow-[var(--shadow-md)] hover:-translate-y-px'
                }`}
                onClick={() => handleSelectCourse(course)}
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--slate-50)] border border-[var(--border-light)] flex items-center justify-center shrink-0">
                    {renderCourseIcon(course.iconType)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[15px] font-bold text-[var(--slate-900)] leading-[1.25]">{course.name}</h3>
                    <div className="text-[11.5px] text-[var(--slate-400)] mt-[3px]">
                      {course.code} · {course.type}
                    </div>
                  </div>
                  <div className="shrink-0">
                    <select
                      className={`border-none! rounded-full py-[3px] px-2 text-[11px] font-bold capitalize cursor-pointer outline-none font-[inherit] transition-all duration-150 ease-in-out hover:brightness-95 [&>option]:bg-[var(--bg-surface)] [&>option]:text-[var(--slate-800)] ${
                        course.status === 'Active'
                          ? 'badge-active'
                          : course.status === 'Draft'
                          ? 'badge-draft'
                          : 'badge-archived'
                      }`}
                      value={course.status}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => handleToggleCourseStatus(course.id, e.target.value, e)}
                      title="Quick change course status"
                    >
                      <option value="Active">Active</option>
                      <option value="Draft">Draft</option>
                      <option value="Archived">Archived</option>
                    </select>
                  </div>
                </div>

                <div className="mt-[14px]">
                  <div className="text-[12.5px] text-[var(--slate-500)] mb-3">
                    {course.teacher} · {course.sections.join(' · ')}
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--border-light)] pt-3">
                    <span className="text-[12.5px] text-[var(--slate-500)] font-medium">
                      {course.studentsCount > 0 ? `${course.studentsCount} students` : 'No enrolments yet'}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        className="inline-flex items-center justify-center w-7 h-7 rounded-[var(--radius-sm)] bg-[var(--bg-surface)] border border-[var(--border-light)] text-[var(--slate-500)] cursor-pointer transition-all duration-150 ease-in-out hover:bg-[var(--slate-50)] hover:border-[var(--primary-300)] hover:text-[var(--primary-600)]"
                        onClick={(e) => handleDuplicateCourse(course, e)}
                        title="Duplicate course"
                      >
                        <Copy size={13} />
                      </button>

                      {course.status === 'Draft' ? (
                        <button
                          className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-white bg-[var(--primary-600)] rounded-[var(--radius-sm)] py-[5px] px-3 shadow-[0_1px_3px_rgba(79,70,229,0.3)] transition-all duration-150 ease-in-out hover:bg-[var(--primary-700)]"
                          onClick={(e) => handleLaunchCourse(course.id, e)}
                        >
                          <Rocket size={14} />
                          <span>Launch course</span>
                        </button>
                      ) : (
                        <button
                          className="inline-flex items-center gap-[5px] text-[12.5px] font-semibold text-[var(--slate-700)] bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-sm)] py-1 px-[10px] transition-all duration-150 ease-in-out hover:bg-[var(--slate-50)] hover:border-[var(--border-hover)] hover:text-[var(--slate-900)]"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectCourse(course);
                            setCourseToEdit(course);
                          }}
                          title={`Edit ${course.name} and assign faculty`}
                        >
                          <Pencil size={13} />
                          <span>Edit</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Showing and Next Page Footer */}
        <div className="flex items-center justify-between mb-6 py-1">
          <span className="text-[12.5px] text-[var(--slate-500)]">
            Showing {displayedCourses.length} of {totalFiltered} courses
          </span>
          {totalFiltered > itemsPerPage && (
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => setPage(page === 1 ? 2 : 1)}
            >
              {page === 1 ? 'Next page' : 'Previous page'}
            </button>
          )}
        </div>

        {/* Announcement / Ready to launch Notice Banner */}
        {courses.some(c => c.status === 'Draft') && (
          <div className="bg-[var(--emerald-50)] border border-[var(--emerald-100)] rounded-[var(--radius-md)] py-3 px-[18px] flex items-center justify-between gap-4 mb-7 animate-[fadeIn_0.2s_ease] transition-colors duration-300">
            <div className="flex items-center gap-[10px] text-[var(--emerald-600)] text-[13px]">
              <Rocket size={17} className="text-[var(--emerald-600)] shrink-0" />
              <span>
                <strong>Data science</strong> is ready to launch. Its syllabus, teacher assignments, and section settings are complete.
              </span>
            </div>
            <button
              className="text-[12.5px] font-bold text-[var(--emerald-600)] bg-[var(--bg-surface)] border border-[var(--emerald-100)] rounded-[var(--radius-sm)] py-1 px-[10px] transition-colors duration-150 hover:bg-[var(--emerald-100)]"
              onClick={() => handleLaunchCourse('ds-201')}
            >
              Launch now
            </button>
          </div>
        )}

        {/* Class Sections Section */}
        <div className="bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-lg)] p-5 mb-5 transition-colors duration-300">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-[16px] font-bold text-[var(--slate-900)]">Class sections</h2>
              <p className="text-[12px] text-[var(--slate-400)] mt-px">24 active sections across the institute</p>
            </div>
            <button
              className="text-[12.5px] font-semibold text-[var(--slate-600)] bg-[var(--slate-50)] border border-[var(--border-light)] rounded-[var(--radius-sm)] py-1 px-[10px] transition-colors duration-150 hover:bg-[var(--slate-100)] hover:text-[var(--slate-900)]"
              onClick={() => setShowAllSections(!showAllSections)}
            >
              {showAllSections ? 'Show less' : 'View all'}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr>
                  <th className="text-left py-[10px] px-[14px] text-[11px] font-semibold text-[var(--slate-400)] tracking-[0.5px] border-b border-[var(--border-light)]">SECTION</th>
                  <th className="text-left py-[10px] px-[14px] text-[11px] font-semibold text-[var(--slate-400)] tracking-[0.5px] border-b border-[var(--border-light)]">CLASS TEACHER</th>
                  <th className="text-left py-[10px] px-[14px] text-[11px] font-semibold text-[var(--slate-400)] tracking-[0.5px] border-b border-[var(--border-light)]">STUDENTS</th>
                  <th className="text-left py-[10px] px-[14px] text-[11px] font-semibold text-[var(--slate-400)] tracking-[0.5px] border-b border-[var(--border-light)]">ROOM</th>
                  <th className="text-left py-[10px] px-[14px] text-[11px] font-semibold text-[var(--slate-400)] tracking-[0.5px] border-b border-[var(--border-light)]">STATUS</th>
                  <th className="text-left py-[10px] px-[14px] text-[11px] font-semibold text-[var(--slate-400)] tracking-[0.5px] border-b border-[var(--border-light)]">ACTION</th>
                </tr>
              </thead>
              <tbody>
                {sectionsToShow.map((sec) => (
                  <tr
                    key={sec.id}
                    className={`cursor-pointer transition-colors duration-150 ease-in-out hover:bg-[var(--slate-50)] ${sec.isEditing ? 'bg-[var(--slate-50)]' : ''}`}
                    onClick={() => {
                      setSections(prev =>
                        prev.map(s => ({ ...s, isEditing: s.id === sec.id }))
                      );
                      setEditFormData(prev => ({
                        ...prev,
                        section: sec.section,
                        capacity: sec.capacity
                      }));
                      setIsDrawerOpen(true);
                    }}
                  >
                    <td
                      className="p-[14px] border-b border-[var(--border-light)] font-semibold text-[var(--slate-900)] cursor-pointer transition-colors duration-150 hover:text-[var(--primary-600)]"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSectionToEdit(sec);
                      }}
                      title="Click to edit section"
                    >
                      {sec.section}
                    </td>
                    <td
                      className="p-[14px] border-b border-[var(--border-light)] text-[var(--slate-700)] cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSectionToEdit(sec);
                      }}
                      title={`Click to edit Class Teacher (${sec.classTeacher})`}
                    >
                      <div className="inline-flex items-center gap-1.5 cursor-pointer group">
                        <span className="font-semibold group-hover:text-[var(--primary-600)] group-hover:underline">{sec.classTeacher}</span>
                        <span className="text-[var(--primary-600)] opacity-80" title="Edit Class Teacher">
                          <Pencil size={11} />
                        </span>
                      </div>
                    </td>
                    <td className="p-[14px] border-b border-[var(--border-light)] text-[var(--slate-600)] tabular-nums">
                      {sec.studentsEnrolled} / {sec.capacity}
                    </td>
                    <td
                      className="p-[14px] border-b border-[var(--border-light)] text-[var(--slate-500)] cursor-pointer transition-colors duration-150 hover:text-[var(--primary-600)]"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSectionToEdit(sec);
                      }}
                      title="Click to change room"
                    >
                      {sec.room}
                    </td>
                    <td className="p-[14px] border-b border-[var(--border-light)] text-[var(--slate-700)]">
                      <span className="badge badge-active">{sec.status}</span>
                    </td>
                    <td className="p-[14px] border-b border-[var(--border-light)] text-[var(--slate-700)]">
                      <div className="flex items-center gap-2">
                        {sec.isEditing && (
                          <span className="text-[var(--primary-600)] font-semibold text-[11.5px] bg-[var(--primary-50)] border border-[var(--primary-200)] py-[2px] px-[7px] rounded-[var(--radius-sm)] dark:bg-[rgba(99,102,241,0.15)] dark:border-[rgba(99,102,241,0.3)] dark:text-[var(--primary-400)]">
                            Editing
                          </span>
                        )}
                        <button
                          className="btn btn-secondary btn-sm py-[3px]! px-2! text-[12px]! inline-flex items-center gap-1!"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSectionToEdit(sec);
                          }}
                          title={`Edit ${sec.section} Class Teacher & Settings`}
                        >
                          <Pencil size={11} />
                          <span>Edit</span>
                          <ArrowRight size={11} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right Drawer: Edit Course & Section */}
      {isDrawerOpen && selectedCourse && (
        <aside className="w-full min-w-full static max-h-none mt-5 xl:w-[380px] xl:min-w-[380px] xl:sticky xl:top-[84px] xl:max-h-[calc(100vh-100px)] xl:mt-0 bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-xl)] p-[22px] shadow-[var(--shadow-md)] overflow-y-auto animate-[slideInRight_0.2s_ease-out] transition-colors duration-300">
          <div className="flex items-start justify-between mb-[10px]">
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[17px] font-bold text-[var(--slate-900)]">Edit course & section</h2>
              <div className="text-[12px] text-[var(--slate-500)] mt-[2px]">
                {selectedCourse.name} · {editFormData.section}
              </div>
            </div>
            <button
              className="p-[5px] rounded-[var(--radius-sm)] text-[var(--slate-400)] transition-all duration-150 ease-in-out hover:bg-[var(--slate-100)] hover:text-[var(--slate-800)]"
              onClick={() => setIsDrawerOpen(false)}
              aria-label="Close edit drawer"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mb-4">
            <span className="badge badge-active">
              <Check size={12} />
              Published course
            </span>
          </div>

          <form className="flex flex-col gap-[14px]" onSubmit={handleSaveChanges}>
            {/* Course Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Course name *</label>
              <input
                type="text"
                className="text-input"
                value={editFormData.name}
                onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                required
              />
            </div>

            {/* Course Code, Credits & Status */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] font-semibold text-[var(--slate-700)]">Course code *</label>
                <input
                  type="text"
                  className="text-input"
                  value={editFormData.code}
                  onChange={(e) => setEditFormData({ ...editFormData, code: e.target.value })}
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] font-semibold text-[var(--slate-700)]">Credits</label>
                <select
                  className="select-input"
                  value={editFormData.credits}
                  onChange={(e) => setEditFormData({ ...editFormData, credits: e.target.value })}
                >
                  <option value="2 credits">2 credits</option>
                  <option value="3 credits">3 credits</option>
                  <option value="4 credits">4 credits</option>
                  <option value="5 credits">5 credits</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Lifecycle Status</label>
              <select
                className="select-input"
                value={editFormData.status}
                onChange={(e) => setEditFormData({ ...editFormData, status: e.target.value })}
              >
                <option value="Active">Active (Published to class sections)</option>
                <option value="Draft">Draft (In syllabus preparation)</option>
                <option value="Archived">Archived (Past academic year)</option>
              </select>
            </div>

            {/* Course Description */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Course description</label>
              <textarea
                className="textarea-input"
                rows={3}
                value={editFormData.description}
                onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
              />
            </div>

            {/* Lead Teacher */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Lead teacher *</label>
              <input
                type="text"
                list="drawer-lead-teachers-list"
                className="text-input"
                value={editFormData.teacher}
                onChange={(e) => setEditFormData({ ...editFormData, teacher: e.target.value })}
                placeholder="Type or select faculty teacher"
                required
              />
              <datalist id="drawer-lead-teachers-list">
                {teachers.map(t => (
                  <option key={t.name} value={t.name}>
                    {t.name} ({t.department || t.role})
                  </option>
                ))}
              </datalist>
            </div>

            {/* Section Settings Divider */}
            <div className="text-[13px] font-bold text-[var(--slate-800)] border-t border-[var(--border-light)] pt-[14px] mt-1">Section settings</div>

            {/* Section Select */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Section *</label>
              <select
                className="select-input"
                value={editFormData.section}
                onChange={(e) => setEditFormData({ ...editFormData, section: e.target.value })}
              >
                <option value="Grade 10 - Section A">Grade 10 - Section A</option>
                <option value="Grade 10 - Section B">Grade 10 - Section B</option>
                <option value="Grade 11 - Section A">Grade 11 - Section A</option>
                <option value="Grade 11 - Section B">Grade 11 - Section B</option>
                <option value="Grade 12 - Section A">Grade 12 - Section A</option>
              </select>
            </div>

            {/* Capacity & Attendance Min */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] font-semibold text-[var(--slate-700)]">Capacity</label>
                <select
                  className="select-input"
                  value={editFormData.capacity}
                  onChange={(e) => setEditFormData({ ...editFormData, capacity: e.target.value })}
                >
                  <option value="30">30 students</option>
                  <option value="32">32 students</option>
                  <option value="34">34 students</option>
                  <option value="36">36 students</option>
                  <option value="40">40 students</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] font-semibold text-[var(--slate-700)]">Attendance minimum</label>
                <select
                  className="select-input"
                  value={editFormData.attendanceMin}
                  onChange={(e) => setEditFormData({ ...editFormData, attendanceMin: e.target.value })}
                >
                  <option value="75%">75%</option>
                  <option value="80%">80%</option>
                  <option value="85%">85%</option>
                  <option value="90%">90%</option>
                </select>
              </div>
            </div>

            {/* Academic Term */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-700)]">Academic term</label>
              <select
                className="select-input"
                value={editFormData.term}
                onChange={(e) => setEditFormData({ ...editFormData, term: e.target.value })}
              >
                <option value="Fall 2026 · 16 weeks">Fall 2026 · 16 weeks</option>
                <option value="Spring 2027 · 16 weeks">Spring 2027 · 16 weeks</option>
              </select>
            </div>

            {/* Student Section Elements (Toggles) */}
            <div className="text-[13px] font-bold text-[var(--slate-800)] border-t border-[var(--border-light)] pt-[14px] mt-1">Student section elements</div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <div className="text-[12.5px] font-semibold text-[var(--slate-800)]">Attendance & schedule</div>
                  <div className="text-[11px] text-[var(--slate-400)]">Visible to enrolled students</div>
                </div>
                <button
                  type="button"
                  className={`w-[42px] h-6 rounded-full relative transition-colors duration-200 ease-in-out p-[2px] ${
                    editFormData.elements.attendance ? 'bg-[var(--primary-600)]' : 'bg-[var(--slate-300)]'
                  }`}
                  onClick={() => toggleElement('attendance')}
                  aria-label="Toggle attendance visibility"
                >
                  <span
                    className={`block w-5 h-5 bg-white rounded-full shadow-[0_1px_3px_rgba(0,0,0,0.2)] transition-transform duration-200 ease-in-out ${
                      editFormData.elements.attendance ? 'translate-x-[18px]' : ''
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <div className="text-[12.5px] font-semibold text-[var(--slate-800)]">Growth & performance</div>
                  <div className="text-[11px] text-[var(--slate-400)]">Show progress charts</div>
                </div>
                <button
                  type="button"
                  className={`w-[42px] h-6 rounded-full relative transition-colors duration-200 ease-in-out p-[2px] ${
                    editFormData.elements.growth ? 'bg-[var(--primary-600)]' : 'bg-[var(--slate-300)]'
                  }`}
                  onClick={() => toggleElement('growth')}
                  aria-label="Toggle growth visibility"
                >
                  <span
                    className={`block w-5 h-5 bg-white rounded-full shadow-[0_1px_3px_rgba(0,0,0,0.2)] transition-transform duration-200 ease-in-out ${
                      editFormData.elements.growth ? 'translate-x-[18px]' : ''
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <div className="text-[12.5px] font-semibold text-[var(--slate-800)]">Exam results</div>
                  <div className="text-[11px] text-[var(--slate-400)]">Visible after teacher publishes</div>
                </div>
                <button
                  type="button"
                  className={`w-[42px] h-6 rounded-full relative transition-colors duration-200 ease-in-out p-[2px] ${
                    editFormData.elements.examResults ? 'bg-[var(--primary-600)]' : 'bg-[var(--slate-300)]'
                  }`}
                  onClick={() => toggleElement('examResults')}
                  aria-label="Toggle exam results visibility"
                >
                  <span
                    className={`block w-5 h-5 bg-white rounded-full shadow-[0_1px_3px_rgba(0,0,0,0.2)] transition-transform duration-200 ease-in-out ${
                      editFormData.elements.examResults ? 'translate-x-[18px]' : ''
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <div className="text-[12.5px] font-semibold text-[var(--slate-800)]">Learning resources</div>
                  <div className="text-[11px] text-[var(--slate-400)]">Show course materials</div>
                </div>
                <button
                  type="button"
                  className={`w-[42px] h-6 rounded-full relative transition-colors duration-200 ease-in-out p-[2px] ${
                    editFormData.elements.resources ? 'bg-[var(--primary-600)]' : 'bg-[var(--slate-300)]'
                  }`}
                  onClick={() => toggleElement('resources')}
                  aria-label="Toggle learning resources visibility"
                >
                  <span
                    className={`block w-5 h-5 bg-white rounded-full shadow-[0_1px_3px_rgba(0,0,0,0.2)] transition-transform duration-200 ease-in-out ${
                      editFormData.elements.resources ? 'translate-x-[18px]' : ''
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Info Box */}
            <div className="flex items-start gap-[10px] bg-[var(--slate-50)] border border-[var(--border-light)] rounded-[var(--radius-md)] py-[10px] px-3 mt-1.5">
              <Info size={16} className="text-[var(--primary-600)] shrink-0 mt-px" />
              <div className="text-[11.5px] text-[var(--primary-600)] leading-[1.4]">
                Course details apply to both sections. Element settings apply to 10-A only.
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-end gap-[10px] mt-[10px]">
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => handleDeleteCourse(selectedCourse.id)}
                title="Delete this course"
              >
                <Trash2 size={15} />
                <span>Delete</span>
              </button>
              <div className="flex-1" />
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setIsDrawerOpen(false)}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                <Check size={16} />
                <span>Save changes</span>
              </button>
            </div>

            <div className="text-[11px] text-[var(--slate-400)] text-center mt-1.5">
              Changes won't affect existing exam records.
            </div>
          </form>
        </aside>
      )}

      {/* Edit Course Modal (Opens instantly when clicking Edit on any course card) */}
      <EditCourseModal
        isOpen={Boolean(courseToEdit)}
        onClose={() => setCourseToEdit(null)}
        course={courseToEdit}
        teachers={teachers}
        onSaveCourse={(updatedCourse) => {
          setCourses(prev => prev.map(c => (c.id === updatedCourse.id ? updatedCourse : c)));
          // Synchronize side drawer form if this course is active
          if (selectedCourseId === updatedCourse.id) {
            setEditFormData(prev => ({
              ...prev,
              name: updatedCourse.name,
              code: updatedCourse.code,
              credits: updatedCourse.credits,
              teacher: updatedCourse.teacher,
              status: updatedCourse.status,
              description: updatedCourse.description,
              capacity: updatedCourse.capacity,
              attendanceMin: updatedCourse.attendanceMin,
              elements: { ...updatedCourse.elements }
            }));
          }
          // Sync teacher to matching sections
          setSections(prev =>
            prev.map(s => {
              if (updatedCourse.sections.some(secCode => s.section.includes(secCode))) {
                return { ...s, classTeacher: updatedCourse.teacher };
              }
              return s;
            })
          );
          showToast(`✓ Saved changes for ${updatedCourse.name}`);
        }}
        onDeleteCourse={handleDeleteCourse}
      />

      {/* Edit Section Modal (Opens when clicking Edit or Class Teacher in sections table) */}
      <EditSectionModal
        isOpen={Boolean(sectionToEdit)}
        onClose={() => setSectionToEdit(null)}
        section={sectionToEdit}
        teachers={teachers}
        onSaveSection={(updatedSec) => {
          setSections(prev => prev.map(s => s.id === updatedSec.id ? updatedSec : s));
          // Also sync class teacher to any matching courses
          setCourses(prev =>
            prev.map(c => {
              const secShort = updatedSec.section.split(' ')[1] || '';
              if (Array.isArray(c.sections) && c.sections.some(sc => updatedSec.section.includes(sc) || sc === secShort)) {
                return { ...c, teacher: updatedSec.classTeacher };
              }
              return c;
            })
          );
          showToast(`✓ Updated ${updatedSec.section} (Class Teacher: ${updatedSec.classTeacher})`);
        }}
        onDeleteSection={(secId) => {
          setSections(prev => prev.filter(s => s.id !== secId));
          showToast('Section removed.');
        }}
      />
    </div>
  );
}

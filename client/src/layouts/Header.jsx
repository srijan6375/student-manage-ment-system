import React, { useState } from 'react';
import {
  Search,
  Bell,
  Menu,
  ChevronRight,
  Sparkles,
  Calendar,
  CheckCircle2,
  Sun,
  Moon,
  Save,
  RotateCcw,
  Check,
  ShieldCheck,
  Sliders,
  GraduationCap,
  Compass,
  HardDrive,
  AppWindow,
  RefreshCw,
  LogOut
} from 'lucide-react';

export default function Header({
  workspace,
  userRole,
  onWorkspaceChange,
  activeNav,
  onOpenMobileSidebar,
  onOpenSearch,
  theme,
  onToggleTheme,
  onSaveAsDefault,
  onResetDefaults,
  academicTerm = 'Fall 2026',
  onSelectTerm,
  onOpenCustomizer,
  adminUser,
  teacherUser,
  studentUser,
  onOpenEditProfile,
  onOpenMonumentsTour,
  isColorFlowActive = true,
  onToggleColorFlow,
  diskSyncStatus = 'synced',
  lastSavedTime = null,
  onOpenAppWindow,
  onLogout
}) {
  const [showNotifications, setShowNotifications] = useState(false);

  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Data science course draft ready to launch', time: '10m ago', unread: true },
    { id: 2, title: 'Midterm schedule updated for Grade 10', time: '1h ago', unread: true },
    { id: 3, title: 'Exam scores published by Daniel Reed', time: '3h ago', unread: false }
  ]);

  const navLabels = {
    overview: 'Overview',
    schedule: workspace === 'admin' ? 'Schedule management' : 'Class schedule',
    courses: 'Courses & sections',
    attendance:
      workspace === 'admin'
        ? 'Attendance'
        : workspace === 'student'
        ? 'Attendance & schedule'
        : 'Attendance sheet',
    learning: 'Learning & results',
    announcements: 'Announcements',
    students: 'Students & results',
    teachers: 'Teachers',
    resources: 'Resources'
  };

  const portalLabel =
    workspace === 'admin'
      ? 'Admin portal'
      : workspace === 'teacher'
      ? 'Teacher portal'
      : 'Student portal';
  const pageLabel = navLabels[activeNav] || 'Overview';
  const activePersona =
    workspace === 'admin'
      ? adminUser
      : workspace === 'teacher'
      ? teacherUser
      : studentUser;

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  return (
    <header className="h-16 bg-[var(--bg-surface)] border-b border-[var(--border-light)] flex items-center justify-between px-4 lg:px-7 sticky top-0 z-30 transition-[background-color,border-color] duration-[250ms] ease-in-out">
      <div className="flex items-center gap-4">
        <button
          className="flex lg:hidden p-[7px] rounded-[var(--radius-sm)] text-[var(--slate-600)] hover:bg-[var(--slate-100)] hover:text-[var(--slate-900)]"
          onClick={onOpenMobileSidebar}
          aria-label="Toggle navigation"
        >
          <Menu size={20} />
        </button>

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[13px]" aria-label="Breadcrumbs">
          <span className="text-[var(--slate-500)] font-medium">{portalLabel}</span>
          <ChevronRight size={14} className="text-[var(--slate-400)]" />
          <span className="text-[var(--slate-800)] font-semibold">{pageLabel}</span>
        </nav>
      </div>

      <div className="flex items-center gap-[10px]">
        {/* Active Persona & Master Actions (Strictly scoped to single entity) */}
        <div className="flex items-center gap-1.5 bg-[var(--slate-50)] border border-[var(--border-light)] py-[3px] pr-[6px] pl-[10px] rounded-full">
          <div
            className={`flex items-center gap-[5px] text-[11.5px] font-bold cursor-pointer ${
              workspace === 'teacher' || workspace === 'student'
                ? 'text-[#059669]'
                : 'text-[var(--primary-600)]'
            }`}
            onClick={onOpenEditProfile}
            title={`${activePersona?.name || 'User'} (Click to edit profile)`}
          >
            {workspace === 'student' ? (
              <>
                <GraduationCap size={14} className="text-[#059669]" />
                <span>
                  {studentUser?.name?.split(' ')[0] || 'Student'}
                  {studentUser?.studentCode ? ` (${studentUser.studentCode})` : ''}
                </span>
              </>
            ) : workspace === 'teacher' ? (
              <>
                <GraduationCap size={14} className="text-[#059669]" />
                <span>Teacher: {teacherUser?.name?.split(' ')[0] || 'Daniel'} ({teacherUser?.assignedClass ? teacherUser.assignedClass.replace('Grade ', '') : '10-A'})</span>
              </>
            ) : (
              <>
                <ShieldCheck size={14} className="text-[var(--primary-600)]" />
                <span>Admin: {adminUser?.name?.split(' ')[0] || 'Olivia'}</span>
              </>
            )}
          </div>

          {workspace !== 'student' && (
            <>
              {/* Live Disk Folder Sync Status Indicator */}
              <div
                className={`inline-flex items-center gap-[5px] text-[11px] font-semibold py-[3px] px-[9px] rounded-full border select-none transition-all duration-200 ease-in-out ${
                  diskSyncStatus === 'saving'
                    ? 'text-[#2563eb] border-[#bfdbfe] bg-[#eff6ff]'
                    : diskSyncStatus === 'error'
                    ? 'text-[#dc2626] border-[#fecaca] bg-[#fef2f2]'
                    : 'text-[#059669] border-[#a7f3d0] bg-[#ecfdf5]'
                }`}
                title={`Disk Sync: ${diskSyncStatus === 'saving' ? 'Writing changes directly to project folder files...' : 'All edits are permanently synced to project files on disk'}${lastSavedTime ? ` · Last: ${lastSavedTime}` : ''}`}
              >
                {diskSyncStatus === 'saving' ? (
                  <RefreshCw size={11} className="animate-[spinSlow_1.2s_linear_infinite]" />
                ) : diskSyncStatus === 'error' ? (
                  <HardDrive size={11} className="text-[#ef4444]" />
                ) : (
                  <CheckCircle2 size={11} className="text-[#10b981]" />
                )}
                <span>
                  {diskSyncStatus === 'saving'
                    ? 'Syncing to folder...'
                    : diskSyncStatus === 'error'
                    ? 'Folder sync err'
                    : 'Folder auto-synced'}
                </span>
              </div>

              {/* Special Desktop App Window Mode */}
              <button
                type="button"
                className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[var(--slate-700)] bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-full py-1 px-[10px] cursor-pointer transition-all duration-150 ease-in-out hover:bg-[var(--slate-100)] hover:text-[var(--primary-600)] hover:border-[var(--primary-500)] hover:-translate-y-px"
                onClick={onOpenAppWindow}
                title="Launch Aster Portal in Special Standalone Desktop App Window (Edge App Mode)"
              >
                <AppWindow size={13} className="text-[var(--primary-600)]" />
                <span>App Mode</span>
              </button>

              {onSaveAsDefault && (
                <button
                  className="inline-flex items-center gap-[5px] text-[11.5px] font-bold text-white bg-[var(--primary-600)] rounded-full py-1 px-[10px] transition-all duration-150 ease-in-out hover:bg-[var(--primary-700)] hover:-translate-y-px"
                  onClick={onSaveAsDefault}
                  title="Set current portal configuration as the permanent default"
                >
                  <Save size={13} />
                  <span>Save as Default</span>
                </button>
              )}

              {onResetDefaults && (
                <button
                  className="py-1 px-[6px] rounded-full text-[var(--slate-400)] bg-[var(--bg-surface)] border border-[var(--border-light)] flex items-center justify-center transition-all duration-150 ease-in-out hover:text-[#ef4444] hover:border-[#fca5a5]"
                  onClick={onResetDefaults}
                  title="Reset portal data back to factory defaults"
                >
                  <RotateCcw size={13} />
                </button>
              )}
            </>
          )}
        </div>

        {/* Global Search Bar */}
        <div
          className="hidden lg:flex items-center gap-2 bg-[var(--slate-50)] border border-[var(--border-light)] rounded-full py-[6px] px-[14px] w-[220px] cursor-pointer transition-all duration-150 ease-in-out hover:bg-[var(--bg-surface)] hover:border-[var(--border-hover)] hover:shadow-[0_1px_3px_rgba(0,0,0,0.05)]"
          onClick={onOpenSearch}
        >
          <Search size={15} className="text-[var(--slate-400)]" />
          <input
            type="text"
            readOnly
            placeholder="Search your workspace"
            className="border-none bg-transparent outline-none w-full text-[13px] text-[var(--slate-700)] cursor-pointer placeholder:text-[var(--slate-400)]"
          />
          <kbd className="text-[10.5px] font-semibold text-[var(--slate-400)] bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[4px] py-px px-[5px] font-[inherit] shadow-[0_1px_1px_rgba(0,0,0,0.04)] whitespace-nowrap">
            ⌘ K
          </kbd>
        </div>

        {/* Academic Term Dropdown Pill */}
        <div
          className="hidden md:flex items-center gap-1.5 bg-[var(--slate-50)] border border-[var(--border-light)] rounded-[var(--radius-md)] py-1 px-[10px] text-[12px] font-semibold text-[var(--slate-700)] transition-[border-color] duration-150 ease-in-out hover:border-[var(--primary-300)]"
          title="Active academic term"
        >
          <Calendar size={13} className="text-[var(--primary-600)]" />
          <select
            className="bg-transparent border-none outline-none text-[12px] font-semibold text-[var(--slate-700)] cursor-pointer pr-1 [&>option]:bg-[var(--bg-surface)] [&>option]:text-[var(--slate-800)]"
            value={academicTerm}
            onChange={(e) => onSelectTerm && onSelectTerm(e.target.value)}
            title="Change active academic term"
          >
            <option value="Fall 2026">Fall 2026</option>
            <option value="Spring 2027">Spring 2027</option>
            <option value="Summer 2027">Summer 2027</option>
            <option value="Academic Year 2026-27">Academic Year 2026-27</option>
          </select>
        </div>

        {/* Color Flow Smooth Animation Controller */}
        <button
          type="button"
          className={`inline-flex items-center gap-1.5 py-[5px] px-3 rounded-full text-[11.5px] font-bold cursor-pointer border-[1.5px] transition-all duration-[250ms] ease-[cubic-bezier(0.4,0,0.2,1)] select-none hover:-translate-y-px ${
            isColorFlowActive
              ? 'bg-[linear-gradient(135deg,rgba(99,102,241,0.14)_0%,rgba(236,72,153,0.14)_50%,rgba(245,158,11,0.14)_100%)] border-[var(--primary-500)] text-[var(--primary-600)] shadow-[0_0_12px_-2px_rgba(99,102,241,0.4)]'
              : 'bg-[var(--bg-surface)] border-[var(--border-light)] text-[var(--slate-700)] hover:border-[var(--primary-400)] hover:bg-[var(--slate-50)]'
          }`}
          onClick={onToggleColorFlow}
          title={isColorFlowActive ? "Color Flow Animation: Active (Click to pause)" : "Color Flow Animation: Paused (Click to start)"}
          aria-label="Toggle Color Flow Animation"
        >
          <Sparkles
            size={13}
            className={isColorFlowActive ? 'animate-[sparkleSpin_4s_linear_infinite] text-[#ec4899]' : ''}
          />
          <span>{isColorFlowActive ? "🌈 Color Flow: ON" : "Color Flow: OFF"}</span>
        </button>

        {/* 7 Famous Monuments Showcase Tour */}
        <button
          className="w-[34px] h-[34px] rounded-full flex items-center justify-center relative bg-[var(--primary-50)] border border-[var(--primary-200)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[var(--primary-100)] hover:scale-[1.08] hover:shadow-[0_0_10px_rgba(99,102,241,0.3)] dark:bg-[rgba(99,102,241,0.15)] dark:border-[rgba(99,102,241,0.3)]"
          onClick={onOpenMonumentsTour}
          title="Explore 7 World Monuments Loading Screen Showcase"
          aria-label="View 7 Wonders Showcase"
        >
          <Compass size={17} className="text-[var(--primary-600)]" />
        </button>

        {/* Theme Mode Toggle (Light / Dark) */}
        <button
          className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-[var(--slate-600)] relative transition-[background-color,color] duration-150 hover:bg-[var(--slate-100)] hover:text-[var(--slate-900)]"
          onClick={onToggleTheme}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          aria-label="Toggle dark mode"
        >
          {theme === 'dark' ? <Sun size={17} className="text-[#f59e0b]" /> : <Moon size={17} />}
        </button>

        {/* Portal Customizer & Theme Settings */}
        <button
          className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-[var(--slate-600)] relative transition-[background-color,color] duration-150 hover:bg-[var(--slate-100)] hover:text-[var(--slate-900)]"
          onClick={onOpenCustomizer}
          title="Open Portal Customizer & Theme Settings"
          aria-label="Open settings"
        >
          <Sliders size={17} />
        </button>

        {/* Notifications Icon with popover */}
        <div className="relative">
          <button
            className="w-[34px] h-[34px] rounded-full flex items-center justify-center text-[var(--slate-600)] relative transition-[background-color,color] duration-150 hover:bg-[var(--slate-100)] hover:text-[var(--slate-900)]"
            onClick={() => setShowNotifications(!showNotifications)}
            aria-label="View notifications"
          >
            <Bell size={18} />
            {notifications.some(n => n.unread) && (
              <span className="absolute top-[6px] right-[6px] w-[7px] h-[7px] bg-[var(--primary-600)] rounded-full border-2 border-[var(--bg-surface)]" />
            )}
          </button>

          {showNotifications && (
            <div className="absolute top-[calc(100%+8px)] right-0 w-[310px] bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-md)] shadow-[var(--shadow-lg)] p-3 z-50 animate-[fadeIn_0.15s_ease]">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-light)] mb-2">
                <span className="text-[12.5px] font-bold text-[var(--slate-800)]">Notifications</span>
                <button
                  className="text-[11px] text-[var(--primary-600)] font-semibold hover:underline"
                  onClick={markAllRead}
                >
                  Mark all as read
                </button>
              </div>
              <div className="flex flex-col gap-2">
                {notifications.map(item => (
                  <div
                    key={item.id}
                    className="flex items-start gap-2 py-1.5 px-2 rounded-[var(--radius-sm)] transition-colors duration-150 hover:bg-[var(--slate-50)]"
                  >
                    <div className="w-[6px] h-[6px] rounded-full bg-[var(--primary-500)] mt-1.5 shrink-0" />
                    <div>
                      <p
                        className={`text-[12px] leading-[1.35] ${
                          item.unread ? 'font-semibold text-[var(--slate-900)]' : 'text-[var(--slate-700)]'
                        }`}
                      >
                        {item.title}
                      </p>
                      <span className="text-[10.5px] text-[var(--slate-400)]">{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Avatar Chip */}
        <div
          className="w-[34px] h-[34px] rounded-full bg-[var(--primary-100)] text-[var(--primary-700)] font-bold text-[12px] flex items-center justify-center cursor-pointer overflow-hidden p-0"
          onClick={onOpenEditProfile}
          title={`${activePersona?.name || 'User'} (Click to edit profile)`}
        >
          {activePersona?.photo ? (
            <img
              src={activePersona.photo}
              alt={activePersona.name}
              className="w-full h-full object-cover rounded-full"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          ) : (
            activePersona?.initials || (workspace === 'student' ? 'ST' : workspace === 'teacher' ? 'DR' : 'OC')
          )}
        </div>

        {/* Logout Button */}
        {onLogout && (
          <button
            type="button"
            className="w-[34px] h-[34px] rounded-full flex items-center justify-center relative transition-[background-color,color] duration-150 text-[#ef4444] border border-[rgba(239,68,68,0.2)] hover:bg-[var(--slate-100)]"
            onClick={onLogout}
            title="Sign out of account"
            aria-label="Sign out"
          >
            <LogOut size={16} />
          </button>
        )}
      </div>
    </header>
  );
}

import React, { useState } from 'react';
import {
  LayoutGrid,
  Calendar,
  BookOpen,
  CheckSquare,
  Users,
  GraduationCap,
  HelpCircle,
  Settings,
  FolderOpen,
  ChevronsUpDown,
  Sparkles,
  X,
  Check,
  Edit2,
  LogOut,
  TrendingUp,
  Megaphone
} from 'lucide-react';

export default function Sidebar({
  workspace, // 'admin' | 'teacher' | 'student'
  userRole,
  onWorkspaceChange,
  activeNav,
  onNavChange,
  isOpen,
  onClose,
  branding = { name: 'aster', tagline: 'INSTITUTE' },
  onUpdateBranding,
  isEditSession,
  termWidget,
  onOpenEditTermWidget,
  onOpenCustomizer,
  adminUser,
  teacherUser,
  studentUser,
  onOpenEditProfile,
  onLogout
}) {
  const [workspaceMenuOpen, setWorkspaceMenuOpen] = useState(false);
  const [isEditingBrand, setIsEditingBrand] = useState(false);
  const [brandForm, setBrandForm] = useState(branding);

  // Nav menus based on workspace
  const adminNavItems = [
    { id: 'overview', label: 'Overview', icon: LayoutGrid },
    { id: 'schedule', label: 'Schedule management', icon: Calendar },
    { id: 'courses', label: 'Courses & sections', icon: BookOpen },
    { id: 'attendance', label: 'Attendance', icon: CheckSquare },
    { id: 'students', label: 'Students & results', icon: GraduationCap },
    { id: 'teachers', label: 'Teachers', icon: Users },
  ];

  const teacherNavItems = [
    { id: 'overview', label: 'Overview', icon: LayoutGrid },
    { id: 'attendance', label: 'Attendance sheet', icon: CheckSquare },
    { id: 'students', label: 'Students & results', icon: GraduationCap },
    { id: 'schedule', label: 'Class schedule', icon: Calendar },
    { id: 'resources', label: 'Resources', icon: FolderOpen },
  ];

  const studentNavItems = [
    { id: 'overview', label: 'Overview', icon: LayoutGrid },
    { id: 'attendance', label: 'Attendance & schedule', icon: Calendar },
    { id: 'learning', label: 'Learning & results', icon: TrendingUp },
    { id: 'announcements', label: 'Announcements', icon: Megaphone },
    { id: 'resources', label: 'Resources', icon: FolderOpen },
  ];

  const currentNavItems =
    workspace === 'admin'
      ? adminNavItems
      : workspace === 'teacher'
      ? teacherNavItems
      : studentNavItems;

  const activePersona =
    workspace === 'admin'
      ? adminUser
      : workspace === 'teacher'
      ? teacherUser
      : studentUser;

  const handleBrandSave = (e) => {
    e.preventDefault();
    if (onUpdateBranding) {
      onUpdateBranding(brandForm);
    }
    setIsEditingBrand(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/45 backdrop-blur-[2px] z-[39] lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`w-[var(--sidebar-width)] min-w-[var(--sidebar-width)] bg-[var(--bg-surface)] border-r border-[var(--border-light)] flex flex-col pt-5 px-4 pb-4 h-screen z-40 transition-[transform,background-color,border-color] duration-[250ms] ease-in-out fixed inset-y-0 left-0 shadow-[var(--shadow-lg)] lg:sticky lg:top-0 lg:shadow-none ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between pt-1 px-2 pb-4">
          {!isEditingBrand ? (
            <div
              className={`flex items-center gap-[10px] ${
                isEditSession
                  ? 'cursor-pointer p-1 rounded-[var(--radius-sm)] transition-colors duration-150 hover:bg-[var(--slate-100)]'
                  : ''
              }`}
              onClick={() => {
                if (isEditSession) {
                  setBrandForm(branding);
                  setIsEditingBrand(true);
                }
              }}
              title={isEditSession ? 'Click to customize institute name & tagline' : ''}
            >
              <div className="w-8 h-8 bg-[var(--primary-600)] rounded-[9px] flex items-center justify-center shadow-[0_2px_6px_rgba(79,70,229,0.3)] shrink-0">
                {branding?.logoUrl ? (
                  <img
                    src={branding.logoUrl}
                    alt="Logo"
                    className="w-full h-full object-cover rounded-[inherit]"
                  />
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" className="w-[18px] h-[18px]">
                    <path
                      d="M12 2L14.2 8.5L20.5 10.5L14.2 12.5L12 19L9.8 12.5L3.5 10.5L9.8 8.5L12 2Z"
                      fill="white"
                    />
                  </svg>
                )}
              </div>
              <div className="flex flex-col">
                <span className="font-[family-name:var(--font-heading)] text-[19px] font-bold text-[var(--slate-900)] tracking-[-0.5px] leading-[1.1]">
                  {branding.name}
                </span>
                <span className="text-[9px] font-bold tracking-[1.6px] text-[var(--slate-400)] leading-none mt-[2px]">
                  {branding.tagline}
                </span>
              </div>
              {isEditSession && <Edit2 size={12} className="text-[var(--primary-600)] ml-1" />}
            </div>
          ) : (
            <form onSubmit={handleBrandSave} className="flex flex-col gap-1.5 w-full">
              <input
                type="text"
                className="text-input !py-1 !px-2 !text-[14px] !font-bold"
                value={brandForm.name}
                onChange={(e) => setBrandForm({ ...brandForm, name: e.target.value })}
                placeholder="School name"
                autoFocus
              />
              <input
                type="text"
                className="text-input !py-[3px] !px-2 !text-[10px] !font-semibold"
                value={brandForm.tagline}
                onChange={(e) => setBrandForm({ ...brandForm, tagline: e.target.value })}
                placeholder="Tagline / ACADEMY"
              />
              <div className="flex gap-1.5">
                <button type="submit" className="btn btn-primary btn-sm">Save</button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setIsEditingBrand(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          <button
            className="flex lg:hidden p-1.5 rounded-[6px] text-[var(--slate-500)] hover:bg-[var(--slate-100)]"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Active Entity Workspace Indicator (Strictly locked to user's role) */}
        <div className="relative mb-[22px]">
          <div
            className="w-full flex items-center justify-between py-[9px] px-3 bg-[var(--bg-surface)] border border-[var(--border-light)] rounded-[var(--radius-md)] text-left transition-all duration-150 ease-in-out cursor-default hover:bg-[var(--slate-50)] hover:border-[var(--border-hover)]"
          >
            <div className="flex flex-col">
              <span className="text-[13px] font-semibold text-[var(--slate-800)]">
                {workspace === 'admin'
                  ? 'Admin workspace'
                  : workspace === 'teacher'
                  ? 'Teacher workspace'
                  : 'Student workspace'}
              </span>
              <span className="text-[11px] text-[var(--slate-400)] mt-px">
                {workspace === 'admin'
                  ? 'Administration only'
                  : workspace === 'teacher'
                  ? 'Assigned classes only'
                  : 'My academic journey'}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Sections */}
        <div className="flex flex-col">
          <div className="text-[10.5px] font-bold text-[var(--slate-400)] tracking-[0.8px] px-[10px] pb-2">
            WORKSPACE
          </div>
          <nav className="flex flex-col gap-[3px]">
            {currentNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  className={`flex items-center gap-3 py-[9px] px-3 rounded-[var(--radius-md)] text-[13px] text-left w-full transition-all duration-150 ease-in-out ${
                    isActive
                      ? 'bg-[var(--primary-50)] text-[var(--primary-700)] dark:text-[var(--primary-400)] font-semibold'
                      : 'text-[var(--slate-600)] font-medium hover:bg-[var(--slate-100)] hover:text-[var(--slate-900)]'
                  }`}
                  onClick={() => {
                    onNavChange(item.id);
                    if (window.innerWidth < 1024) onClose();
                  }}
                >
                  <Icon size={18} className="shrink-0 text-current" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Motivational Term Progress Card */}
        <div
          className="group mt-6 bg-[var(--slate-50)] border border-[var(--border-light)] rounded-[var(--radius-lg)] p-[14px] transition-all duration-200 ease-in-out cursor-pointer relative hover:bg-[var(--primary-50)] hover:border-[var(--primary-200)] hover:shadow-[var(--shadow-sm)] hover:-translate-y-px"
          onClick={onOpenEditTermWidget}
          title="Click to edit term progress & quote"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="text-[12.5px] font-semibold text-[var(--slate-900)]">
              {termWidget?.title || 'A little progress, every day.'}
            </div>
            <Edit2
              size={12}
              className="text-[var(--slate-400)] opacity-0 transition-opacity duration-150 ease-in-out group-hover:opacity-100 group-hover:text-[var(--primary-600)] shrink-0"
            />
          </div>
          <div className="text-[11px] text-[var(--slate-500)] mt-[3px] mb-[10px]">
            {termWidget?.meta || 'Fall term 2026 Week 6 of 16'}
          </div>
          <div className="w-full h-[5px] bg-[var(--slate-200)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--primary-600)] rounded-full"
              style={{ width: `${termWidget?.percentage ?? 37.5}%` }}
            />
          </div>
          <div className="text-[10.5px] text-[var(--slate-400)] mt-2">
            {termWidget?.dates || '31 Aug – 18 Dec'}
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Support & Settings Links */}
        <div className="flex flex-col gap-[2px] mb-4 border-t border-[var(--border-light)] pt-3">
          <button
            className="flex items-center gap-[10px] py-[7px] px-[10px] rounded-[var(--radius-sm)] text-[var(--slate-600)] text-[12.5px] font-medium text-left hover:bg-[var(--slate-100)] hover:text-[var(--slate-900)]"
            onClick={() => alert('Aster Help & Support: Contact support@aster.edu or consult the faculty handbook.')}
          >
            <HelpCircle size={17} />
            <span>Help & support</span>
          </button>
          <button
            className="flex items-center gap-[10px] py-[7px] px-[10px] rounded-[var(--radius-sm)] text-[var(--slate-600)] text-[12.5px] font-medium text-left hover:bg-[var(--slate-100)] hover:text-[var(--slate-900)]"
            onClick={onOpenCustomizer}
            title="Open Portal Settings & Customizer"
          >
            <Settings size={17} />
            <span>Settings & Themes</span>
          </button>
          {onLogout && (
            <button
              className="flex items-center gap-[10px] py-[7px] px-[10px] rounded-[var(--radius-sm)] text-[#ef4444] text-[12.5px] font-medium text-left hover:bg-[var(--slate-100)]"
              onClick={onLogout}
              title="Sign Out of Portal"
            >
              <LogOut size={17} />
              <span>Sign Out</span>
            </button>
          )}
        </div>

        {/* User Profile Card */}
        <div
          className="flex items-center gap-[10px] p-[10px] rounded-[var(--radius-md)] bg-[var(--slate-50)] border border-[var(--border-light)] cursor-pointer transition-all duration-150 ease-in-out hover:bg-[var(--primary-50)] hover:border-[var(--primary-200)]"
          onClick={onOpenEditProfile}
          title="Click to edit your profile details"
        >
          <div className="w-[34px] h-[34px] rounded-full bg-[var(--primary-100)] text-[var(--primary-700)] font-bold text-[12.5px] flex items-center justify-center shrink-0 overflow-hidden p-0">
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
          <div className="flex flex-col overflow-hidden flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1">
              <span className="text-[12.5px] font-semibold text-[var(--slate-800)] whitespace-nowrap overflow-hidden text-ellipsis">
                {activePersona?.name || (workspace === 'student' ? 'Student' : workspace === 'admin' ? 'Olivia Chen' : 'Daniel Reed')}
              </span>
              <Edit2 size={11} className="text-[var(--slate-400)] shrink-0" />
            </div>
            <div className="text-[11px] text-[var(--slate-400)] whitespace-nowrap overflow-hidden text-ellipsis">
              {workspace === 'student'
                ? (activePersona?.section ? `${activePersona.section}${activePersona.studentCode ? ` · ${activePersona.studentCode}` : ''}` : activePersona?.role || 'Student')
                : activePersona?.role || (workspace === 'admin' ? 'Institute administrator' : 'Mathematics faculty')}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

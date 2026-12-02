import React from 'react';
import {
  X,
  Palette,
  School,
  Sparkles,
  Save,
  RotateCcw,
  Check,
  User,
  Sliders,
  Download,
  GraduationCap,
  Compass,
  Cloud
} from 'lucide-react';
import PhotoUploader from '../components/common/PhotoUploader';
import { uploadAPI } from '../services/api';

export default function PortalCustomizerDrawer({
  isOpen,
  onClose,
  branding,
  onUpdateBranding,
  theme,
  onToggleTheme,
  primaryColor,
  onChangePrimaryColor,
  adminUser,
  onUpdateAdminUser,
  teacherUser,
  onUpdateTeacherUser,
  defaultNav,
  onChangeDefaultNav,
  onSaveAsDefault,
  onResetDefaults,
  courses,
  students,
  sections,
  showToast,
  onOpenMonumentsTour,
  isColorFlowActive = true,
  onToggleColorFlow
}) {
  if (!isOpen) return null;

  const colorThemes = [
    { id: 'indigo', name: 'Aster Indigo', primary: '#4f46e5', accent: '#6366f1', lightBg: '#f5f3ff' },
    { id: 'blue', name: 'Ocean Blue', primary: '#2563eb', accent: '#3b82f6', lightBg: '#eff6ff' },
    { id: 'emerald', name: 'Emerald Green', primary: '#059669', accent: '#10b981', lightBg: '#ecfdf5' },
    { id: 'violet', name: 'Royal Violet', primary: '#7c3aed', accent: '#8b5cf6', lightBg: '#fbf7ff' },
    { id: 'rose', name: 'Crimson Rose', primary: '#e11d48', accent: '#f43f5e', lightBg: '#fff1f2' },
    { id: 'amber', name: 'Sunset Amber', primary: '#d97706', accent: '#f59e0b', lightBg: '#fffbeb' },
  ];

  const handleExportJSON = () => {
    const data = {
      branding,
      theme,
      primaryColor,
      adminUser,
      defaultNav,
      courses,
      students,
      sections,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aster_portal_backup_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Portal configuration exported as JSON backup.');
  };

  return (
    <div
      className="fixed inset-0 bg-[rgba(15,23,42,0.55)] backdrop-blur-[4px] z-[100] flex justify-end animate-[fadeIn_0.2s_ease-out]"
      onClick={onClose}
    >
      <aside
        className="w-[480px] max-w-[95vw] h-screen bg-[var(--bg-surface)] border-l border-[var(--border-light)] shadow-[-10px_0_25px_-5px_rgba(0,0,0,0.2)] flex flex-col animate-[slideDrawerLeft_0.25s_cubic-bezier(0.16,1,0.3,1)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between py-5 px-6 border-b border-[var(--border-light)]">
          <div className="flex items-center gap-3">
            <Sliders size={20} className="text-[var(--primary-600)]" />
            <div>
              <h2 className="font-[family-name:var(--font-heading)] text-[17px] font-bold text-[var(--slate-900)]">
                Portal Customizer & Settings
              </h2>
              <p className="text-[12px] text-[var(--slate-500)] mt-[2px]">
                Configure institute identity, color themes, and starting defaults.
              </p>
            </div>
          </div>
          <button
            className="p-1.5 rounded-[var(--radius-sm)] text-[var(--slate-400)] transition-all duration-150 ease-in-out hover:bg-[var(--slate-100)] hover:text-[var(--slate-900)]"
            onClick={onClose}
            aria-label="Close customizer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pt-5 px-6 pb-10 flex flex-col gap-6">
          {/* Section 1: Institute Branding */}
          <div className="flex flex-col gap-3 pb-5 border-b border-[var(--border-light)] last:border-b-0">
            <div className="flex items-center gap-2 text-[13.5px] font-bold text-[var(--slate-800)]">
              <School size={16} />
              <span>Institute Identity & Branding</span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-600)]">Institute / School Name</label>
              <input
                type="text"
                className="text-input"
                value={branding.name}
                onChange={(e) => onUpdateBranding({ ...branding, name: e.target.value })}
                placeholder="e.g. Apex Academy or Stanford"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold text-[var(--slate-600)]">Subtitle / Tagline</label>
              <input
                type="text"
                className="text-input"
                value={branding.tagline}
                onChange={(e) => onUpdateBranding({ ...branding, tagline: e.target.value })}
                placeholder="e.g. INSTITUTE or HIGH SCHOOL"
              />
            </div>

            {/* Cloud Image Uploads via ImageKit */}
            <div className="mt-4 pt-[14px] border-t border-[var(--border-light)]">
              <PhotoUploader
                photo={branding.logoUrl || ''}
                onPhotoChange={(newUrl) => onUpdateBranding({ ...branding, logoUrl: newUrl })}
                initials={branding.name ? branding.name[0].toUpperCase() : 'A'}
                label="Institute Brand Logo (ImageKit Cloud)"
                idPrefix="brand-logo"
                folder="branding"
              />
            </div>

            <div className="mt-[14px] pt-[14px] border-t border-[var(--border-light)]">
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[12px] font-semibold text-[var(--slate-600)] m-0">
                  Landing Page Hero Image / Banner (Cloud)
                </label>
                {branding.heroImageUrl && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#059669] font-semibold">
                    <Cloud size={12} /> ImageKit
                  </span>
                )}
              </div>

              {branding.heroImageUrl ? (
                <div className="relative rounded-lg overflow-hidden border border-[var(--border-light)] mb-2">
                  <img
                    src={branding.heroImageUrl}
                    alt="Landing Hero Banner"
                    className="w-full h-[110px] object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => onUpdateBranding({ ...branding, heroImageUrl: '' })}
                    className="btn btn-danger btn-sm !absolute top-1.5 right-1.5 !py-[3px] !px-2 !text-[11px]"
                  >
                    Remove
                  </button>
                </div>
              ) : null}

              <PhotoUploader
                photo={branding.heroImageUrl || ''}
                onPhotoChange={(newUrl) => onUpdateBranding({ ...branding, heroImageUrl: newUrl })}
                initials="LP"
                label="Upload New Landing Page Banner"
                idPrefix="landing-hero"
                folder="landing"
              />

              <button
                type="button"
                className="btn btn-secondary btn-sm w-full mt-[10px] flex items-center justify-center gap-1.5"
                onClick={async () => {
                  try {
                    await uploadAPI.updateLandingSettings({
                      name: branding.name,
                      tagline: branding.tagline,
                      logoUrl: branding.logoUrl,
                      heroImageUrl: branding.heroImageUrl
                    });
                    showToast('Saved branding & landing images to cloud database.');
                  } catch (err) {
                    showToast(err.message || 'Failed to save to cloud.');
                  }
                }}
              >
                <Cloud size={14} />
                <span>Save Branding & Landing to Cloud</span>
              </button>
            </div>
          </div>

          {/* Section 2: Color Palette Accent */}
          <div className="flex flex-col gap-3 pb-5 border-b border-[var(--border-light)] last:border-b-0">
            <div className="flex items-center gap-2 text-[13.5px] font-bold text-[var(--slate-800)]">
              <Palette size={16} />
              <span>Color Theme & Accents</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {colorThemes.map((c) => {
                const isActive = primaryColor === c.primary || primaryColor === c.id;
                return (
                  <button
                    key={c.id}
                    className={`flex items-center gap-[10px] py-2 px-3 rounded-[var(--radius-md)] border text-left transition-all duration-150 ease-in-out relative ${
                      isActive
                        ? 'border-[var(--primary-600)] shadow-[0_0_0_1.5px_var(--primary-600)] bg-[var(--bg-surface)]'
                        : 'border-[var(--border-light)] bg-[var(--slate-50)] hover:bg-[var(--bg-surface)] hover:border-[var(--border-hover)]'
                    }`}
                    onClick={() => {
                      onChangePrimaryColor(c.primary);
                      document.documentElement.style.setProperty('--primary-600', c.primary);
                      document.documentElement.style.setProperty('--primary-500', c.accent);
                      document.documentElement.style.setProperty('--primary-50', c.lightBg);
                    }}
                    title={`Switch to ${c.name} palette`}
                  >
                    <span
                      className="w-4 h-4 rounded-full shrink-0"
                      style={{ backgroundColor: c.primary }}
                    />
                    <span className="text-[12.5px] font-semibold text-[var(--slate-800)] flex-1">
                      {c.name}
                    </span>
                    {isActive && <Check size={14} className="text-[var(--primary-600)]" />}
                  </button>
                );
              })}
            </div>

            {/* Continuous Smooth Color Flow Control */}
            <div className="mt-[14px] p-3 bg-[var(--slate-50)] rounded-[var(--radius-md)] border border-[var(--border-light)]">
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5">
                  <Sparkles size={14} className="text-[#ec4899]" />
                  <span className="text-[12.5px] font-bold text-[var(--slate-800)]">
                    Liquid Color Flow Animation
                  </span>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm !text-white !py-[3px] !px-[10px] !text-[11px] !font-bold !rounded-full border-none ${
                    isColorFlowActive ? 'bg-[#10b981]' : 'bg-[var(--slate-400)]'
                  }`}
                  onClick={onToggleColorFlow}
                >
                  {isColorFlowActive ? 'ACTIVE (ON)' : 'PAUSED'}
                </button>
              </div>
              <p className="text-[11.5px] text-[var(--slate-500)] m-0 leading-[1.4]">
                {isColorFlowActive
                  ? '✨ Portal accent colors and ambient aurora mesh smoothly transition every 3.2s.'
                  : '⏸ Animation is paused. Using static custom accent color above.'}
              </p>
            </div>

            <div className="flex items-center justify-between mt-3">
              <span className="text-[12px] font-semibold text-[var(--slate-600)]">Color Scheme:</span>
              <button className="btn btn-secondary btn-sm" onClick={onToggleTheme}>
                Current: <strong>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</strong> (Click to switch)
              </button>
            </div>

            <div className="mt-3 pt-3 border-t border-[var(--border-light)]">
              <button
                type="button"
                className="btn btn-primary w-full flex items-center justify-center gap-2"
                onClick={() => {
                  onClose();
                  if (onOpenMonumentsTour) onOpenMonumentsTour();
                }}
              >
                <Compass size={16} />
                <span>Launch 7 World Wonders Tour (All 7 Photos)</span>
              </button>
            </div>
          </div>

          {/* Section 3: User Personas */}
          <div className="flex flex-col gap-3 pb-5 border-b border-[var(--border-light)] last:border-b-0">
            <div className="flex items-center gap-2 text-[13.5px] font-bold text-[var(--slate-800)]">
              <User size={16} />
              <span>Active Administrator Persona</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] font-semibold text-[var(--slate-600)]">Admin Full Name</label>
                <input
                  type="text"
                  className="text-input"
                  value={adminUser?.name || ''}
                  onChange={(e) => onUpdateAdminUser && onUpdateAdminUser({
                    ...adminUser,
                    name: e.target.value,
                    initials: e.target.value.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase()
                  })}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] font-semibold text-[var(--slate-600)]">Role Title</label>
                <input
                  type="text"
                  className="text-input"
                  value={adminUser?.role || ''}
                  onChange={(e) => onUpdateAdminUser && onUpdateAdminUser({ ...adminUser, role: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Section 4: Default Landing View */}
          <div className="flex flex-col gap-3 pb-5 border-b border-[var(--border-light)] last:border-b-0">
            <div className="flex items-center gap-2 text-[13.5px] font-bold text-[var(--slate-800)]">
              <Sparkles size={16} />
              <span>Starting Landing View</span>
            </div>

            <div className="flex flex-col gap-2">
              {[
                { id: 'courses', label: 'Courses & sections (Curriculum)' },
                { id: 'students', label: 'Students & results (Analytics)' },
                { id: 'overview', label: 'Overview (Institute Dashboard)' },
                { id: 'attendance', label: 'Attendance Sheet' },
                { id: 'schedule', label: 'Class Schedule (Timetable)' }
              ].map(opt => (
                <label
                  key={opt.id}
                  className="flex items-center gap-[10px] py-[9px] px-3 rounded-[var(--radius-md)] border border-[var(--border-light)] bg-[var(--slate-50)] cursor-pointer transition-all duration-150 ease-in-out hover:bg-[var(--bg-surface)] hover:border-[var(--border-hover)]"
                >
                  <input
                    type="radio"
                    name="defaultNav"
                    checked={defaultNav === opt.id}
                    onChange={() => onChangeDefaultNav(opt.id)}
                  />
                  <span className="text-[12.5px] font-medium text-[var(--slate-800)]">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Section 5: Backup & Master Default Actions */}
          <div className="flex flex-col gap-3 pb-5 border-b border-[var(--border-light)] last:border-b-0">
            <div className="flex items-center gap-2 text-[13.5px] font-bold text-[var(--slate-800)]">
              <Save size={16} />
              <span>Master Default & Backup</span>
            </div>

            <p className="text-[12px] text-[var(--slate-500)] leading-[1.45]">
              Save everything currently configured across all screens (courses, students, marks, timetable, branding) as the permanent starting state.
            </p>

            <div className="flex flex-col gap-2 mt-1">
              <button className="btn btn-primary" onClick={onSaveAsDefault}>
                <Save size={15} />
                <span>Save as Permanent Default</span>
              </button>

              <button className="btn btn-secondary" onClick={handleExportJSON}>
                <Download size={15} />
                <span>Export JSON</span>
              </button>

              <button className="btn btn-danger btn-sm" onClick={onResetDefaults}>
                <RotateCcw size={14} />
                <span>Reset to Factory</span>
              </button>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

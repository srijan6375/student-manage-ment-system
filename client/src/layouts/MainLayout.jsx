import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

export default function MainLayout({
  children,
  workspace,
  userRole,
  onWorkspaceChange,
  activeNav,
  onNavChange,
  theme,
  onToggleTheme,
  branding,
  onUpdateBranding,
  academicTerm,
  onSelectTerm,
  termWidget,
  onOpenEditTermWidget,
  onOpenCustomizer,
  adminUser,
  teacherUser,
  studentUser,
  onOpenEditProfile,
  onOpenMonumentsTour,
  isColorFlowActive,
  onToggleColorFlow,
  onOpenAppWindow,
  onOpenSearch,
  onLogout,
  mobileSidebarOpen,
  setMobileSidebarOpen
}) {
  return (
    <div className="flex min-h-screen w-full bg-[var(--bg-app)] relative overflow-x-hidden transition-colors duration-[400ms] ease-in-out">
      <div
        className="fixed inset-0 w-screen h-screen pointer-events-none z-0 opacity-[0.16] dark:opacity-[0.26] blur-[85px] animate-[smoothFullMeshBreathe_18s_ease-in-out_infinite_alternate]"
        style={{
          background:
            'radial-gradient(circle at 10% 15%, var(--flow-color-1, #6366f1) 0%, transparent 45%), radial-gradient(circle at 90% 20%, var(--flow-color-2, #ec4899) 0%, transparent 45%), radial-gradient(circle at 85% 85%, var(--flow-color-1, #8b5cf6) 0%, transparent 45%), radial-gradient(circle at 15% 85%, var(--flow-color-2, #10b981) 0%, transparent 45%)',
          transition: 'background 3.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.6s ease',
        }}
      />

      {/* Sidebar Navigation */}
      <Sidebar
        workspace={workspace}
        userRole={userRole}
        onWorkspaceChange={onWorkspaceChange}
        activeNav={activeNav}
        onNavChange={onNavChange}
        isOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
        branding={branding}
        onUpdateBranding={onUpdateBranding}
        isEditSession={workspace === 'admin'}
        termWidget={termWidget}
        onOpenEditTermWidget={onOpenEditTermWidget}
        onOpenCustomizer={onOpenCustomizer}
        adminUser={adminUser}
        teacherUser={teacherUser}
        studentUser={studentUser}
        onOpenEditProfile={onOpenEditProfile}
        onLogout={onLogout}
      />

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen relative z-[1]">
        <Header
          workspace={workspace}
          userRole={userRole}
          onWorkspaceChange={onWorkspaceChange}
          activeNav={activeNav}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          onOpenSearch={onOpenSearch}
          theme={theme}
          onToggleTheme={onToggleTheme}
          academicTerm={academicTerm}
          onSelectTerm={onSelectTerm}
          onOpenCustomizer={onOpenCustomizer}
          adminUser={adminUser}
          teacherUser={teacherUser}
          studentUser={studentUser}
          onOpenEditProfile={onOpenEditProfile}
          onOpenMonumentsTour={onOpenMonumentsTour}
          isColorFlowActive={isColorFlowActive}
          onToggleColorFlow={onToggleColorFlow}
          diskSyncStatus="synced"
          lastSavedTime="Live DB"
          onOpenAppWindow={onOpenAppWindow}
          onLogout={onLogout}
        />

        <main className="flex-1 overflow-y-auto px-[14px] pt-4 pb-7 sm:px-5 sm:pt-5 sm:pb-9 lg:px-8 lg:pt-6 lg:pb-12">
          {children}
        </main>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { LogIn, Eye, EyeOff, AlertCircle, GraduationCap, ShieldCheck, BookOpen, ArrowLeft } from 'lucide-react';

export default function LoginForm({
  onLogin,
  branding,
  selectedRole = 'Student',
  onBackToHome,
  onSwitchToSignUp
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const normalizedRole = (selectedRole || 'Student').toLowerCase();

  useEffect(() => {
    setEmail('');
    setPassword('');
    setError('');
  }, [selectedRole]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please provide both email address and password.');
      return;
    }

    setLoading(true);
    try {
      await onLogin(email.trim(), password, normalizedRole);
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const fillQuick = (demoEmail, demoPw) => {
    setEmail(demoEmail);
    setPassword(demoPw);
    setError('');
  };

  const wrapperInline = branding?.heroImageUrl
    ? {
        backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.72), rgba(30, 27, 75, 0.8)), url("${branding.heroImageUrl}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }
    : {
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #334155 100%)'
      };

  const brandDisplayName = branding?.name || 'Aster';
  const brandDisplayTagline = branding?.tagline || 'Institute';

  return (
    <div
      style={wrapperInline}
      className="flex min-h-screen items-center justify-center p-5"
    >
      <div className="w-full max-w-[440px] rounded-2xl bg-[var(--bg-surface)] p-8 shadow-2xl border border-[var(--border-light)]">
        {onBackToHome && (
          <button
            type="button"
            onClick={onBackToHome}
            className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-light)] bg-[var(--slate-50)] px-3 py-1.5 text-xs font-semibold text-[var(--slate-600)] transition hover:border-[var(--primary-400)] hover:text-[var(--slate-900)]"
          >
            <ArrowLeft size={14} />
            <span>Back to Portal Home</span>
          </button>
        )}

        {/* Brand header */}
        <div className="mb-6 flex items-center gap-3">
          <div
            className="flex h-11.5 w-11.5 items-center justify-center rounded-xl"
            style={{ background: 'linear-gradient(135deg, #3730a3 0%, #1e1b4b 100%)' }}
          >
            {branding?.logoUrl ? (
              <img
                src={branding.logoUrl}
                alt="Logo"
                className="h-full w-full rounded-xl object-cover"
              />
            ) : (
              <GraduationCap size={28} color="#ffffff" />
            )}
          </div>
          <div>
            <h1 className="font-[var(--font-heading)] text-xl font-bold tracking-tight text-[var(--slate-900)]">
              {brandDisplayName}
            </h1>
            <p className="text-xs font-medium text-[var(--slate-500)]">
              {brandDisplayTagline} · {selectedRole} Portal
            </p>
          </div>
        </div>

        <h2 className="mb-1.5 font-[var(--font-heading)] text-[22px] font-bold text-[var(--slate-900)]">
          {selectedRole} Portal · Sign in
        </h2>
        <p className="mb-5 text-[13px] text-[var(--slate-500)]">
          Restricted to {selectedRole.toLowerCase()} accounts only
        </p>

        {error && (
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] text-red-800 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-300">
            <AlertCircle size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-semibold text-[var(--slate-700)]">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. admin@aster.edu"
              className="text-input w-full px-3.5 py-2.5 text-sm"
              autoComplete="email"
              autoFocus
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-semibold text-[var(--slate-700)]">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="text-input w-full px-3.5 py-2.5 pr-10 text-sm"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 right-2.5 flex -translate-y-1/2 items-center p-1 text-[var(--slate-400)] hover:text-[var(--slate-700)]"
                tabIndex={-1}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`mt-1.5 flex items-center justify-center gap-2 rounded-lg py-3 text-[15px] font-semibold text-white shadow-md transition ${
              loading ? 'cursor-not-allowed opacity-70' : 'cursor-pointer hover:brightness-110'
            }`}
            style={{ background: 'linear-gradient(135deg, #3730a3 0%, #1e1b4b 100%)' }}
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <LogIn size={18} />
                <span>Sign In to Portal</span>
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Logins (scoped strictly to selected portal role) */}
        <div className="mt-5.5 border-t border-[var(--border-light)] pt-4.5">
          <p className="mb-2.5 text-xs font-semibold text-[var(--slate-500)]">
            Quick {selectedRole} Demo Login (Click to autofill):
          </p>
          <div className="flex flex-col gap-1.5">
            {normalizedRole === 'admin' && (
              <button
                type="button"
                onClick={() => fillQuick('admin@aster.edu', 'Password123!')}
                className="flex items-center gap-2 rounded-md border border-[var(--border-light)] bg-[var(--slate-50)] px-3 py-2 text-left text-xs font-medium text-[var(--slate-700)] transition hover:border-[var(--primary-400)]"
              >
                <ShieldCheck size={14} color="#7c3aed" />
                <span>Admin Portal (admin@aster.edu)</span>
              </button>
            )}
            {normalizedRole === 'teacher' && (
              <>
                <button
                  type="button"
                  onClick={() => fillQuick('sarah.jenkins@aster.edu', 'Password123!')}
                  className="flex items-center gap-2 rounded-md border border-[var(--border-light)] bg-[var(--slate-50)] px-3 py-2 text-left text-xs font-medium text-[var(--slate-700)] transition hover:border-[var(--primary-400)]"
                >
                  <GraduationCap size={14} color="#059669" />
                  <span>Teacher (Sarah Jenkins)</span>
                </button>
                <button
                  type="button"
                  onClick={() => fillQuick('marcus.vance@aster.edu', 'Password123!')}
                  className="flex items-center gap-2 rounded-md border border-[var(--border-light)] bg-[var(--slate-50)] px-3 py-2 text-left text-xs font-medium text-[var(--slate-700)] transition hover:border-[var(--primary-400)]"
                >
                  <GraduationCap size={14} color="#059669" />
                  <span>Teacher (Marcus Vance)</span>
                </button>
              </>
            )}
            {normalizedRole === 'student' && (
              <>
                <button
                  type="button"
                  onClick={() => fillQuick('maya.lin@student.aster.edu', 'Password123!')}
                  className="flex items-center gap-2 rounded-md border border-[var(--border-light)] bg-[var(--slate-50)] px-3 py-2 text-left text-xs font-medium text-[var(--slate-700)] transition hover:border-[var(--primary-400)]"
                >
                  <BookOpen size={14} color="#4f46e5" />
                  <span>Student (Maya Lin · STU-1002)</span>
                </button>
                <button
                  type="button"
                  onClick={() => fillQuick('alex.mercer@student.aster.edu', 'Password123!')}
                  className="flex items-center gap-2 rounded-md border border-[var(--border-light)] bg-[var(--slate-50)] px-3 py-2 text-left text-xs font-medium text-[var(--slate-700)] transition hover:border-[var(--primary-400)]"
                >
                  <BookOpen size={14} color="#4f46e5" />
                  <span>Student (Alex Mercer · STU-1001)</span>
                </button>
              </>
            )}
          </div>
        </div>

        {onSwitchToSignUp && (
          <div className="mt-4 border-t border-[var(--border-light)] pt-3.5 text-center text-[13px] text-[var(--slate-600)]">
            New to {selectedRole} Portal?{' '}
            <button
              type="button"
              onClick={onSwitchToSignUp}
              className="font-semibold text-[var(--primary-600)] hover:underline"
            >
              Create {selectedRole} account
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

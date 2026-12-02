import React, { useState, useEffect } from 'react';
import {
  UserPlus,
  Eye,
  EyeOff,
  AlertCircle,
  GraduationCap,
  ShieldCheck,
  BookOpen,
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';
import { authAPI } from '../../../services/api';

function getPasswordStrength(pwd) {
  const val = String(pwd || '');
  if (!val) return { level: 0, label: '', color: 'bg-[var(--slate-200)]' };
  if (val.length < 6) return { level: 1, label: 'Too short (min 6 characters)', color: 'bg-rose-500' };
  const hasLetter = /[A-Za-z]/.test(val);
  const hasDigit = /[0-9]/.test(val);
  const hasSpecial = /[^A-Za-z0-9]/.test(val);
  if (val.length >= 10 && hasLetter && hasDigit && hasSpecial) {
    return { level: 4, label: 'Strong password', color: 'bg-emerald-500' };
  }
  if (val.length >= 8 && hasLetter && hasDigit) {
    return { level: 3, label: 'Good password', color: 'bg-indigo-500' };
  }
  return { level: 2, label: 'Fair password', color: 'bg-amber-500' };
}

export default function SignUpForm({
  onRegister,
  branding,
  selectedRole = 'Student',
  onBackToHome,
  onSwitchToLogin
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Role-specific states
  const [studentCode, setStudentCode] = useState('');
  const [selectedClassId, setSelectedClassId] = useState('');
  const [teacherSubjects, setTeacherSubjects] = useState('');
  const [teacherClassIds, setTeacherClassIds] = useState([]);
  const [adminDepartment, setAdminDepartment] = useState('Administration');

  const [availableClasses, setAvailableClasses] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const normalizedRole = (selectedRole || 'Student').toLowerCase();

  useEffect(() => {
    setError('');
    setPassword('');
    setConfirmPassword('');
  }, [selectedRole]);

  // Fetch public class sections for Student / Teacher dropdowns
  useEffect(() => {
    if (normalizedRole === 'admin') return;
    authAPI
      .getPublicClasses()
      .then((res) => {
        const list = res?.classes || [];
        setAvailableClasses(list);
        if (list.length > 0 && !selectedClassId) {
          setSelectedClassId(list[0]._id);
        }
      })
      .catch(() => {});
  }, [normalizedRole]);

  const toggleTeacherClass = (clsId) => {
    setTeacherClassIds((prev) =>
      prev.includes(clsId) ? prev.filter((id) => id !== clsId) : [...prev, clsId]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || name.trim().length < 2) {
      setError('Full name must be at least 2 characters.');
      return;
    }
    if (!email.trim()) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password || password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const payload = {
      name: name.trim(),
      email: email.trim(),
      password,
      role: normalizedRole
    };

    if (normalizedRole === 'student') {
      if (studentCode.trim()) payload.studentCode = studentCode.trim().toUpperCase();
      if (selectedClassId) payload.classId = selectedClassId;
    } else if (normalizedRole === 'teacher') {
      const parsedSubjects = teacherSubjects
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      payload.subjects = parsedSubjects;
      payload.assignedClassIds = teacherClassIds;
    } else if (normalizedRole === 'admin') {
      payload.department = adminDepartment.trim() || 'Administration';
    }

    setLoading(true);
    try {
      await onRegister(payload);
    } catch (err) {
      setError(err.message || 'Registration failed. Please check your details.');
    } finally {
      setLoading(false);
    }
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
  const strength = getPasswordStrength(password);

  const RoleIcon =
    normalizedRole === 'admin'
      ? ShieldCheck
      : normalizedRole === 'teacher'
      ? GraduationCap
      : BookOpen;

  return (
    <div style={wrapperInline} className="flex min-h-screen items-center justify-center p-5">
      <div className="w-full max-w-[480px] rounded-2xl border border-[var(--border-light)] bg-[var(--bg-surface)] p-8 shadow-2xl">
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

        {/* Brand Header */}
        <div className="mb-5 flex items-center gap-3">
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
              <RoleIcon size={26} color="#ffffff" />
            )}
          </div>
          <div>
            <h1 className="font-[var(--font-heading)] text-xl font-bold tracking-tight text-[var(--slate-900)]">
              {brandDisplayName}
            </h1>
            <p className="text-xs font-medium text-[var(--slate-500)]">
              {brandDisplayTagline} · {selectedRole} Registration
            </p>
          </div>
        </div>

        <h2 className="mb-1 font-[var(--font-heading)] text-[22px] font-bold text-[var(--slate-900)]">
          Create {selectedRole} Account
        </h2>
        <p className="mb-5 text-[13px] text-[var(--slate-500)]">
          Register for dedicated {selectedRole.toLowerCase()} portal access
        </p>

        {error && (
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] text-red-800 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-300">
            <AlertCircle size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-semibold text-[var(--slate-700)]">Full Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={normalizedRole === 'student' ? 'e.g. Priya Sharma' : normalizedRole === 'teacher' ? 'e.g. Dr. Alan Grant' : 'e.g. Olivia Chen'}
              className="text-input w-full px-3.5 py-2.5 text-sm"
              autoComplete="name"
              autoFocus
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-semibold text-[var(--slate-700)]">Email Address *</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={normalizedRole === 'student' ? 'e.g. name@student.aster.edu' : 'e.g. name@aster.edu'}
              className="text-input w-full px-3.5 py-2.5 text-sm"
              autoComplete="email"
              required
            />
          </div>

          {/* Role-specific fields */}
          {normalizedRole === 'student' && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-[var(--slate-700)]">Student ID (Optional)</label>
                <input
                  type="text"
                  value={studentCode}
                  onChange={(e) => setStudentCode(e.target.value)}
                  placeholder="Auto (e.g. STU-2045)"
                  className="text-input w-full px-3 py-2 text-sm"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-[var(--slate-700)]">Class Section</label>
                <select
                  value={selectedClassId}
                  onChange={(e) => setSelectedClassId(e.target.value)}
                  className="select-input w-full px-3 py-2 text-sm"
                >
                  <option value="">Select class later</option>
                  {availableClasses.map((cls) => (
                    <option key={cls._id} value={cls._id}>
                      {cls.name} {cls.term ? `(${cls.term})` : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {normalizedRole === 'teacher' && (
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-[var(--slate-700)]">Subjects Taught</label>
                <input
                  type="text"
                  value={teacherSubjects}
                  onChange={(e) => setTeacherSubjects(e.target.value)}
                  placeholder="e.g. Mathematics, Physics"
                  className="text-input w-full px-3.5 py-2 text-sm"
                />
              </div>
              {availableClasses.length > 0 && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-semibold text-[var(--slate-700)]">Assigned Classes</label>
                  <div className="flex flex-wrap gap-2">
                    {availableClasses.map((cls) => {
                      const active = teacherClassIds.includes(cls._id);
                      return (
                        <button
                          key={cls._id}
                          type="button"
                          onClick={() => toggleTeacherClass(cls._id)}
                          className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                            active
                              ? 'border-[var(--primary-500)] bg-[var(--primary-50)] text-[var(--primary-700)]'
                              : 'border-[var(--border-light)] bg-[var(--slate-50)] text-[var(--slate-600)]'
                          }`}
                        >
                          {active && <CheckCircle2 size={12} />}
                          <span>{cls.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {normalizedRole === 'admin' && (
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-semibold text-[var(--slate-700)]">Department / Unit</label>
              <input
                type="text"
                value={adminDepartment}
                onChange={(e) => setAdminDepartment(e.target.value)}
                placeholder="e.g. Administration"
                className="text-input w-full px-3.5 py-2 text-sm"
              />
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-semibold text-[var(--slate-700)]">Password *</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="text-input w-full px-3.5 py-2.5 pr-10 text-sm"
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-1/2 right-2.5 flex -translate-y-1/2 items-center p-1 text-[var(--slate-400)] hover:text-[var(--slate-700)]"
                  tabIndex={-1}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-semibold text-[var(--slate-700)]">Confirm Password *</label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat password"
                className="text-input w-full px-3.5 py-2.5 text-sm"
                autoComplete="new-password"
                required
              />
            </div>
          </div>

          {password && (
            <div className="flex flex-col gap-1">
              <div className="grid grid-cols-4 gap-1.5">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`h-1.5 rounded-full transition-colors ${
                      strength.level >= step ? strength.color : 'bg-[var(--slate-200)]'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] font-medium text-[var(--slate-500)]">{strength.label}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`mt-1.5 flex items-center justify-center gap-2 rounded-lg py-3 text-[15px] font-semibold text-white shadow-md transition ${
              loading ? 'cursor-not-allowed opacity-70' : 'cursor-pointer hover:brightness-110'
            }`}
            style={{ background: 'linear-gradient(135deg, #3730a3 0%, #1e1b4b 100%)' }}
          >
            {loading ? (
              <span>Creating account...</span>
            ) : (
              <>
                <UserPlus size={18} />
                <span>Create {selectedRole} Account</span>
              </>
            )}
          </button>
        </form>

        {onSwitchToLogin && (
          <div className="mt-5 border-t border-[var(--border-light)] pt-4 text-center text-[13px] text-[var(--slate-600)]">
            Already have a {selectedRole.toLowerCase()} account?{' '}
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="font-semibold text-[var(--primary-600)] hover:underline"
            >
              Sign in instead
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

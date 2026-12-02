import React from 'react';
import LoginForm from '../features/auth/components/LoginForm';

export default function LoginPage({
  onLogin,
  branding,
  selectedRole = 'Student',
  onBackToHome,
  onSwitchToSignUp
}) {
  return (
    <LoginForm
      onLogin={onLogin}
      branding={branding}
      selectedRole={selectedRole}
      onBackToHome={onBackToHome}
      onSwitchToSignUp={onSwitchToSignUp}
    />
  );
}

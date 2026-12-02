import React from 'react';
import SignUpForm from '../features/auth/components/SignUpForm';

export default function SignUpPage({
  onRegister,
  branding,
  selectedRole = 'Student',
  onBackToHome,
  onSwitchToLogin
}) {
  return (
    <SignUpForm
      onRegister={onRegister}
      branding={branding}
      selectedRole={selectedRole}
      onBackToHome={onBackToHome}
      onSwitchToLogin={onSwitchToLogin}
    />
  );
}

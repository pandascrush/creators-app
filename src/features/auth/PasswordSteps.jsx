import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useApp } from '../../state/AppState.jsx';
import { AuthLayout, BackButton, EmailChip, ErrorLine, TextField } from './AuthLayout.jsx';
import { strongPassword } from './validation.js';

function useEmail() {
  const { state } = useApp();
  return state.pending.email;
}

// 3b — Continue with Email (Existing Account)
export function EnterPassword() {
  const nav = useNavigate();
  const { update } = useApp();
  const email = useEmail();
  const [pw, setPw] = useState('');
  const [error, setError] = useState('');
  if (!email) return <Navigate to="/signin" replace />;

  const submit = (e) => {
    e.preventDefault();
    // Demo rule: any password of 8+ characters signs in.
    if (pw.length < 8) { setError('Incorrect password. Try again or reset it.'); return; }
    update((s) => ({
      signedIn: true,
      user: { ...s.user, email, firstName: s.user.firstName || 'Aanya', lastName: s.user.lastName || 'Kapoor', username: s.user.username || 'aanya' },
    }));
    nav('/bookings');
  };

  return (
    <AuthLayout>
      <form className="auth-card" onSubmit={submit} noValidate>
        <BackButton onClick={() => nav('/signin')} />
        <EmailChip value={email} onEdit={() => nav('/signin')} />
        <div className="a-heading">
          <h1 className="a-step-title">Enter your password</h1>
          <p className="a-sub">Welcome back! Enter your password to continue.</p>
        </div>
        <div className="a-field-group">
          <TextField reveal autoFocus autoComplete="current-password" placeholder="Enter your password" value={pw}
            error={!!error} onChange={(e) => { setPw(e.target.value); setError(''); }} aria-label="Password" />
          {error && <ErrorLine>{error}</ErrorLine>}
          <button type="button" className="a-link" onClick={() => nav('/signin/reset')}>Forgot password?</button>
        </div>
        <button type="submit" className="a-btn" disabled={!pw}>Log In</button>
      </form>
    </AuthLayout>
  );
}

// 3c — Continue with Email (New Account)
export function CreatePassword() {
  const nav = useNavigate();
  const { update } = useApp();
  const email = useEmail();
  const [pw, setPw] = useState('');
  const [error, setError] = useState(false);
  if (!email) return <Navigate to="/signin" replace />;

  const submit = (e) => {
    e.preventDefault();
    if (!strongPassword(pw)) { setError(true); return; }
    update((s) => ({ user: { ...s.user, email } }));
    nav('/onboarding/profile');
  };

  return (
    <AuthLayout>
      <form className="auth-card" onSubmit={submit} noValidate>
        <BackButton onClick={() => nav('/signin')} />
        <EmailChip value={email} onEdit={() => nav('/signin')} />
        <div className="a-heading">
          <h1 className="a-step-title">Create a password</h1>
          <p className="a-sub">You&apos;re creating a new Creators.app account.</p>
        </div>
        <div className="a-field-group" style={{ gap: 12 }}>
          <TextField reveal autoFocus autoComplete="new-password" placeholder="Create a password" value={pw}
            error={error} onChange={(e) => { setPw(e.target.value); setError(false); }} aria-label="New password" />
          {error
            ? <ErrorLine inter>Password must be 8+ characters and include a letter, a number, and a symbol.</ErrorLine>
            : <p className="a-hint">Use 8+ characters with a mix of letters, numbers &amp; symbols.</p>}
        </div>
        <button type="submit" className="a-btn" disabled={!pw}>Create Account</button>
      </form>
    </AuthLayout>
  );
}

// 3b-recovery-1 — Reset Password (Request)
export function ResetPassword() {
  const nav = useNavigate();
  const email = useEmail();
  const [sending, setSending] = useState(false);
  if (!email) return <Navigate to="/signin" replace />;
  const send = () => { setSending(true); setTimeout(() => nav('/signin/check-inbox'), 700); };
  return (
    <AuthLayout>
      <div className="auth-card">
        <BackButton onClick={() => nav('/signin/password')} />
        <EmailChip value={email} onEdit={() => nav('/signin')} />
        <div className="a-heading">
          <h1 className="a-step-title">Reset your password</h1>
          <p className="a-sub">We&apos;ll send a reset link to the email above.</p>
        </div>
        <button type="button" className="a-btn" onClick={send} disabled={sending}>{sending ? 'Sending…' : 'Send Reset Link'}</button>
      </div>
    </AuthLayout>
  );
}

// 3b-recovery-2 — Check Your Inbox
export function CheckInbox() {
  const nav = useNavigate();
  const email = useEmail();
  const [resent, setResent] = useState(false);
  if (!email) return <Navigate to="/signin" replace />;
  return (
    <AuthLayout>
      <div className="auth-card">
        <BackButton onClick={() => nav('/signin/reset')} />
        <EmailChip value={email} onEdit={() => nav('/signin')} />
        <div className="a-heading">
          <h1 className="a-step-title">Check your inbox</h1>
          <p className="a-sub">We&apos;ve sent a password reset link to {email}.</p>
        </div>
        <button type="button" className="a-btn" onClick={() => nav('/signin/password')}>Back to Log In</button>
        <p className="center-note">
          {resent ? 'Link sent again — check your inbox.' : <>Didn&apos;t get it? <button type="button" onClick={() => setResent(true)}>Resend link</button></>}
        </p>
      </div>
    </AuthLayout>
  );
}

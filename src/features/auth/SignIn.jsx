import { DeviceMobile, Envelope } from '@phosphor-icons/react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppleMark, GoogleG } from '../../components/Logos.jsx';
import { useApp } from '../../state/AppState.jsx';
import { EXISTING_ACCOUNTS } from '../../state/data.js';
import { AuthLayout, ErrorLine, TextField } from './AuthLayout.jsx';
import { isEmail } from './validation.js';

// "+91 98765 43210" formatting for the mobile field.
const formatPhone = (raw) => {
  const d = raw.replace(/\D/g, '').replace(/^91(?=\d{10})/, '').slice(0, 10);
  if (!d) return '';
  return `+91 ${d.slice(0, 5)}${d.length > 5 ? ` ${d.slice(5)}` : ''}`;
};
const phoneDigits = (v) => v.replace(/\D/g, '').replace(/^91/, '');

// 3a — Sign In or Sign Up (email) / 3a — via Phone
export default function SignIn() {
  const nav = useNavigate();
  const { state, update } = useApp();
  const [mode, setMode] = useState(state.pending.mode || 'email');
  const [email, setEmail] = useState(state.pending.email || '');
  const [phone, setPhone] = useState(state.pending.phone || '');
  const [error, setError] = useState('');

  const value = mode === 'email' ? email : phone;
  const ready = mode === 'email' ? email.trim().length > 0 : phoneDigits(phone).length === 10;

  const submit = (e) => {
    e.preventDefault();
    if (mode === 'email') {
      if (!isEmail(email)) { setError('Please enter a valid email address.'); return; }
      const addr = email.trim().toLowerCase();
      const isNew = !EXISTING_ACCOUNTS.includes(addr);
      update({ pending: { mode, email: addr, phone: '', isNew } });
      nav(isNew ? '/signin/create-password' : '/signin/password');
    } else {
      if (phoneDigits(phone).length !== 10) { setError('Please enter a valid 10-digit mobile number.'); return; }
      update({ pending: { mode, phone, email: '', isNew: true } });
      nav('/signin/verify');
    }
  };

  const social = (provider) => {
    const addr = provider === 'google' ? 'aanya.kapoor@gmail.com' : 'aanya@icloud.com';
    update((s) => ({ pending: { mode: 'email', email: addr, phone: '', isNew: true }, user: { ...s.user, email: addr } }));
    nav('/onboarding/profile');
  };

  const switchMode = () => { setMode((m) => (m === 'email' ? 'phone' : 'email')); setError(''); };

  return (
    <AuthLayout soft>
      <form className="auth-card split" onSubmit={submit} noValidate>
        <div className="auth-sec-a">
          <div className="brand-mark" aria-hidden="true" />
          <div className="a-heading center">
            <h1 className="a-title">Welcome to Creators.app</h1>
            <p className="a-sub">Please sign in or sign up below.</p>
          </div>

          <div className="a-label-row">
            <label className="a-label" htmlFor="id-field">{mode === 'email' ? 'Email' : 'Mobile number'}</label>
            <button type="button" className="a-toggle" onClick={switchMode}>
              {mode === 'email' ? <DeviceMobile size={16} color="var(--icon-primary)" /> : <Envelope size={16} color="var(--icon-primary)" />}
              {mode === 'email' ? 'Use Mobile Number' : 'Use Email'}
            </button>
          </div>

          <TextField
            id="id-field"
            key={mode}
            autoFocus
            type={mode === 'email' ? 'email' : 'tel'}
            inputMode={mode === 'email' ? 'email' : 'tel'}
            autoComplete={mode === 'email' ? 'email' : 'tel'}
            placeholder={mode === 'email' ? 'you@email.com' : '+91 00000 00000'}
            value={value}
            error={!!error}
            aria-describedby={error ? 'id-error' : undefined}
            onChange={(e) => {
              setError('');
              if (mode === 'email') setEmail(e.target.value); else setPhone(formatPhone(e.target.value));
            }}
          />
          {error && <ErrorLine id="id-error">{error}</ErrorLine>}

          <button type="submit" className="a-btn" disabled={!ready}>
            {mode === 'email' ? 'Continue with Email' : 'Send Code'}
          </button>
        </div>

        <div className="auth-divider" />

        {mode === 'email' && (
          <div className="auth-sec-b">
            <button type="button" className="a-social" onClick={() => social('google')}>
              <GoogleG size={20} /> Sign in with Google
            </button>
            <button type="button" className="a-social" onClick={() => social('apple')}>
              <AppleMark size={20} /> Sign in with Apple
            </button>
          </div>
        )}
      </form>
    </AuthLayout>
  );
}

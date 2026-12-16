import { useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useApp } from '../../state/AppState.jsx';
import { AuthLayout, BackButton, ErrorLine } from './AuthLayout.jsx';

const LEN = 6;
// Demo rule: any 6-digit code verifies except 000000 (shows the error state).
const WRONG_CODE = '000000';

// 3e — OTP Verification
export default function VerifyCode() {
  const nav = useNavigate();
  const { state, update } = useApp();
  const phone = state.pending.phone;
  const [digits, setDigits] = useState(Array(LEN).fill(''));
  const [error, setError] = useState(false);
  const [left, setLeft] = useState(30);
  const refs = useRef([]);

  useEffect(() => {
    if (left <= 0) return undefined;
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  if (!phone) return <Navigate to="/signin" replace />;

  const code = digits.join('');
  const setAt = (i, v) => {
    const next = [...digits];
    next[i] = v;
    setDigits(next);
    setError(false);
  };

  const onChange = (i, e) => {
    const v = e.target.value.replace(/\D/g, '');
    if (!v) { setAt(i, ''); return; }
    if (v.length > 1) { // paste / autofill
      const chars = v.slice(0, LEN - i).split('');
      const next = [...digits];
      chars.forEach((c, k) => { next[i + k] = c; });
      setDigits(next);
      setError(false);
      refs.current[Math.min(i + chars.length, LEN - 1)]?.focus();
      return;
    }
    setAt(i, v);
    if (i < LEN - 1) refs.current[i + 1]?.focus();
  };

  const onKey = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) refs.current[i - 1]?.focus();
    if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1]?.focus();
    if (e.key === 'ArrowRight' && i < LEN - 1) refs.current[i + 1]?.focus();
  };

  const submit = (e) => {
    e.preventDefault();
    if (code.length < LEN) return;
    if (code === WRONG_CODE) { setError(true); return; }
    update((s) => ({ user: { ...s.user, phone } }));
    nav('/onboarding/profile');
  };

  const mmss = `00:${String(Math.max(left, 0)).padStart(2, '0')}`;

  return (
    <AuthLayout>
      <form className="auth-card" onSubmit={submit} noValidate>
        <BackButton onClick={() => nav('/signin')} />
        <div className="a-heading">
          <h1 className="a-step-title">Enter verification code</h1>
          <p className="a-sub">We sent a 6-digit code to {phone}.</p>
        </div>
        <div className={`otp-row ${error ? 'error' : ''}`} role="group" aria-label="Verification code">
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => { refs.current[i] = el; }}
              value={d}
              inputMode="numeric"
              autoComplete={i === 0 ? 'one-time-code' : 'off'}
              maxLength={LEN}
              autoFocus={i === 0}
              aria-label={`Digit ${i + 1}`}
              onChange={(e) => onChange(i, e)}
              onKeyDown={(e) => onKey(i, e)}
              onFocus={(e) => e.target.select()}
            />
          ))}
        </div>
        {error && <ErrorLine inter>That code didn&apos;t match. Try again.</ErrorLine>}
        <p className="resend">
          Didn&apos;t get a code?{' '}
          {left > 0
            ? <b>Resend in {mmss}</b>
            : <button type="button" onClick={() => { setLeft(30); setDigits(Array(LEN).fill('')); setError(false); refs.current[0]?.focus(); }}>Resend code</button>}
        </p>
        <button type="submit" className="a-btn" disabled={code.length < LEN}>Verify</button>
      </form>
    </AuthLayout>
  );
}

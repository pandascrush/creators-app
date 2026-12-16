import { ArrowLeft, Eye, EyeSlash, Warning } from '@phosphor-icons/react';
import { useState } from 'react';
import LandingBackdrop from './LandingBackdrop.jsx';
import './auth.css';

// Full-screen auth backdrop: the lo-fi landing page washed out + blurred, card centred.
export function AuthLayout({ soft = false, children }) {
  return (
    <main className="auth-page">
      <div className="auth-backdrop" aria-hidden="true"><LandingBackdrop /></div>
      <div className={`auth-wash ${soft ? 'soft' : ''}`} aria-hidden="true" />
      <div className="auth-stage">{children}</div>
    </main>
  );
}

export function BackButton({ onClick, label = 'Back' }) {
  return (
    <button type="button" className="a-back" onClick={onClick} aria-label={label}>
      <ArrowLeft size={16} />
    </button>
  );
}

export function TextField({ error, type = 'text', reveal = false, prefix, inputRef, ...props }) {
  const [show, setShow] = useState(false);
  const t = reveal ? (show ? 'text' : 'password') : type;
  return (
    <div className={`a-field ${error ? 'error' : ''}`}>
      {prefix && <span className="prefix">{prefix}</span>}
      <input ref={inputRef} type={t} aria-invalid={!!error} {...props} />
      {reveal && (
        <button type="button" className="eye" onClick={() => setShow((v) => !v)} aria-label={show ? 'Hide password' : 'Show password'}>
          {show ? <EyeSlash size={20} /> : <Eye size={20} />}
        </button>
      )}
    </div>
  );
}

export function ErrorLine({ children, inter = false, id }) {
  return (
    <p className={`a-error ${inter ? 'inter' : ''}`} id={id} role="alert">
      <Warning size={14} color="var(--icon-primary)" /> {children}
    </p>
  );
}

export function EmailChip({ value, onEdit }) {
  return (
    <div className="a-chip">
      <span>{value}</span>
      <button type="button" onClick={onEdit}>Edit</button>
    </div>
  );
}

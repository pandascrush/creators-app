import { Check } from '@phosphor-icons/react';
import { useApp } from '../state/AppState.jsx';

// Bottom-centre status toast (Figma: C32 "Request declined", C40b "Availability saved").
export default function Toast() {
  const { toast, hideToast } = useApp();
  if (!toast) return null;
  return (
    <div className={`toast ${toast.tone === 'alt' ? 'toast-alt' : ''} ${toast.tone === 'dark' ? 'toast-dark' : ''}`} role="status" aria-live="polite">
      <Check size={16} weight="bold" />
      <span>{toast.text}</span>
      {toast.action && (
        <button type="button" onClick={() => { toast.action.onClick(); hideToast(); }}>{toast.action.label}</button>
      )}
    </div>
  );
}

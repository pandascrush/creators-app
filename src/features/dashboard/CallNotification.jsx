import { VideoCamera } from '@phosphor-icons/react';

// C51 / C51b — "Any page" call notification, pinned top-right.
export default function CallNotification({ kind, onClose, onPrimary, onSecondary }) {
  const live = kind === 'live';
  return (
    <div className="notif" role="alertdialog" aria-live="assertive" aria-label={live ? 'Call started' : 'Upcoming call'}>
      <div className="h">
        <span className="av">K</span>
        <div className="v">
          <p className={`tl ${live ? 'live' : ''}`}>{live && <span className="dot" />}{live ? 'LIVE NOW' : 'STARTS IN 10 MIN'}</p>
          <p className="t">{live ? 'Kabir is waiting — your call has started' : 'Your call with Kabir is coming up'}</p>
          <p className="m">Kabir Singh · Video · 30 min</p>
        </div>
        <button type="button" className="x" onClick={onClose} aria-label="Close">✕</button>
      </div>
      <div className="actions">
        <button type="button" className="btn btn-sm btn-light" onClick={onSecondary}>{live ? 'Dismiss' : 'Remind me in 5 min'}</button>
        <button type="button" className={`btn btn-sm ${live ? 'btn-danger' : 'btn-dark'}`} onClick={onPrimary}>
          <VideoCamera size={14} /> {live ? 'Join now' : 'Open lobby'}
        </button>
      </div>
    </div>
  );
}

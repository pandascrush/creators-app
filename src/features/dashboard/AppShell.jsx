import { List } from '@phosphor-icons/react';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import { useApp } from '../../state/AppState.jsx';
import CallNotification from './CallNotification.jsx';
import Sidebar from './Sidebar.jsx';
import './dashboard.css';

const ShellCtx = createContext({ setGuard: () => {} });
export const useShell = () => useContext(ShellCtx);

// Demo timings (the real product would use the call's start time).
const FIRST_NOTICE_MS = 8000;   // "starts in 10 min" nudge after landing on the dashboard
const SNOOZE_MS = 15000;        // "Remind me in 5 min"
const GO_LIVE_MS = 25000;       // lobby opens → call starts

export default function AppShell() {
  const { state, update, showToast } = useApp();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const [notice, setNotice] = useState(null); // 'upcoming' | 'live' | null
  const guardRef = useRef(null);
  const timers = useRef([]);

  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.current.push(t); };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Upcoming-call notification appears on any dashboard page (UX note in Figma).
  useEffect(() => {
    if (!state.signedIn || state.callPhase !== 'scheduled') return;
    if (sessionStorage.getItem('notified')) return;
    later(() => { sessionStorage.setItem('notified', '1'); setNotice('upcoming'); }, FIRST_NOTICE_MS);
  }, [state.signedIn]); 

  useEffect(() => {
    if (state.callPhase !== 'window') return;
    later(() => { update({ callPhase: 'live' }); setNotice('live'); }, GO_LIVE_MS);
  }, [state.callPhase]); 

  const setGuard = useCallback((fn) => { guardRef.current = fn; }, []);

  if (!state.signedIn) return <Navigate to="/signin" replace />;

  const openLobby = () => {
    setNotice(null);
    if (state.callPhase === 'scheduled') update({ callPhase: 'window' });
    nav('/bookings');
  };
  const joinNow = () => {
    setNotice(null);
    showToast({ text: 'Connecting you to Kabir…', tone: 'dark', duration: 3000 });
  };

  return (
    <ShellCtx.Provider value={{ setGuard, openLobby, joinNow }}>
      <div className="shell">
        <div className="topbar">
          <button type="button" onClick={() => setOpen(true)} aria-label="Open menu"><List size={22} /></button>
          <div className="sb-logo"><i aria-hidden="true" /> Creators.app</div>
        </div>
        {open && <div className="sb-backdrop" onClick={() => setOpen(false)} aria-hidden="true" />}
        <Sidebar open={open} onNavigate={() => setOpen(false)} guard={(to) => guardRef.current?.(to)} />
        <div className="main"><Outlet /></div>
      </div>

      {notice === 'upcoming' && (
        <CallNotification
          kind="upcoming"
          onClose={() => setNotice(null)}
          onSecondary={() => { setNotice(null); later(() => setNotice('upcoming'), SNOOZE_MS); }}
          onPrimary={openLobby}
        />
      )}
      {notice === 'live' && (
        <CallNotification kind="live" onClose={() => setNotice(null)} onSecondary={() => setNotice(null)} onPrimary={joinNow} />
      )}
    </ShellCtx.Provider>
  );
}

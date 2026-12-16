import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { initialAvailability, initialRequests, initialUpcoming } from './data.js';

const KEY = 'creators-app-state-v1';

const defaults = {
  // auth / onboarding
  signedIn: false,
  pending: { email: '', phone: '', mode: 'email', isNew: false }, // in-progress sign-in
  user: { email: '', phone: '', firstName: '', lastName: '', username: '', photo: '' },
  site: { accent: '#592EFF', font: 'Geist' },
  // bookings
  bookingsSetup: false,
  requests: initialRequests,
  upcoming: initialUpcoming,
  availability: initialAvailability,
  callPhase: 'scheduled', // scheduled → window (10 min before) → live
};

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch {
    return defaults;
  }
}

const Ctx = createContext(null);

export function AppStateProvider({ children }) {
  const [state, setState] = useState(load);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage unavailable */ }
  }, [state]);

  const update = useCallback((patch) => {
    setState((s) => ({ ...s, ...(typeof patch === 'function' ? patch(s) : patch) }));
  }, []);

  const showToast = useCallback((t) => {
    clearTimeout(toastTimer.current);
    setToast(t);
    toastTimer.current = setTimeout(() => setToast(null), t.duration || 4500);
  }, []);
  const hideToast = useCallback(() => setToast(null), []);

  const reset = useCallback(() => {
    try { localStorage.removeItem(KEY); } catch { /* ignore */ }
    setState(defaults);
  }, []);

  const value = useMemo(
    () => ({ state, update, toast, showToast, hideToast, reset }),
    [state, update, toast, showToast, hideToast, reset],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useApp = () => useContext(Ctx);

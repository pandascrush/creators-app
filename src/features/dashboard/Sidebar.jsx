import {
  ArrowSquareOut, ArrowCounterClockwise, BookOpen, Calendar, CaretDown, CaretUp, ChartBar, ChatCircleDots, Copy, Handshake,
  House, Images, Lightning, SignOut, Wallet,
} from '@phosphor-icons/react';
import { useCallback, useRef, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import useOutside from '../../components/useOutside.js';
import { useApp } from '../../state/AppState.jsx';

const NAV = [
  { caption: 'OVERVIEW', items: [
    { to: '/home', label: 'Home', Icon: House },
    { to: '/bookings', label: 'Bookings', Icon: Calendar },
    { to: '/messages', label: 'Messages', Icon: ChatCircleDots },
    { to: '/analytics', label: 'Analytics', Icon: ChartBar },
  ] },
  { caption: 'MAIN', items: [
    { to: '/brands', label: 'Brands & Work', Icon: Handshake, badge: 3 },
    { to: '/dm-automation', label: 'DM Automation', Icon: Lightning },
    { to: '/scheduling', label: 'Scheduling Posts', Icon: Images },
  ] },
  { caption: 'MORE', items: [
    { to: '/wallet', label: 'Wallet & Earnings', Icon: Wallet },
    { to: '/learn', label: 'Learn & Earn', Icon: BookOpen },
  ] },
];

const initials = (u) => ((u.firstName?.[0] || 'A') + (u.lastName?.[0] || 'K')).toUpperCase();

export default function Sidebar({ open, onNavigate, guard }) {
  const nav = useNavigate();
  const { state, update, reset, showToast } = useApp();
  const u = state.user;
  const [menu, setMenu] = useState(null); // 'site' | 'account'
  const siteRef = useRef(null);
  const accRef = useRef(null);
  const close = useCallback(() => setMenu(null), []);
  useOutside(menu === 'site' ? siteRef : accRef, close, !!menu);

  const url = `creators.app/${u.username || 'aanya'}`;
  const name = [u.firstName, u.lastName].filter(Boolean).join(' ') || 'Karina Dang';

  // Lets pages with unsaved work intercept navigation (Availability → "Save changes?").
  const go = (e, to) => {
    if (guard && guard(to)) { e.preventDefault(); return; }
    onNavigate?.();
  };

  return (
    <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Main navigation">
      <div className="sb-logo"><i aria-hidden="true" /> Creators.app</div>

      <div className="sb-web" ref={siteRef}>
        <p className="sb-caption flush">YOUR WEBSITE</p>
        <button type="button" className="sb-pill" onClick={() => setMenu(menu === 'site' ? null : 'site')} aria-expanded={menu === 'site'}>
          <span className="sb-av">{u.photo ? <img src={u.photo} alt="" /> : initials(u)}</span>
          <span className="sb-url">{url}</span>
          <CaretDown size={16} color="var(--icon-secondary)" />
        </button>
        {menu === 'site' && (
          <div className="sb-menu down" role="menu">
            <button type="button" role="menuitem" onClick={() => { close(); nav('/onboarding/website'); }}><ArrowSquareOut size={16} /> Customize website</button>
            <button type="button" role="menuitem" onClick={() => { close(); navigator.clipboard?.writeText(`https://${url}`).catch(() => {}); showToast({ text: 'Link copied', tone: 'dark', duration: 2000 }); }}><Copy size={16} /> Copy link</button>
          </div>
        )}
      </div>

      {NAV.map((g) => (
        <nav className="sb-group" key={g.caption} aria-label={g.caption.toLowerCase()}>
          <p className="sb-caption">{g.caption}</p>
          {g.items.map(({ to, label, Icon, badge }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `sb-item ${isActive ? 'active' : ''}`} onClick={(e) => go(e, to)}>
              <span className="l"><Icon size={16} /> {label}</span>
              {badge ? <span className="sb-badge">{badge}</span> : null}
            </NavLink>
          ))}
        </nav>
      ))}

      <div className="sb-spacer" />

      <div style={{ position: 'relative' }} ref={accRef}>
        {menu === 'account' && (
          <div className="sb-menu up" role="menu">
            <button type="button" role="menuitem" onClick={() => { close(); update({ signedIn: false }); nav('/signin'); }}><SignOut size={16} /> Sign out</button>
            <button type="button" role="menuitem" onClick={() => { close(); reset(); nav('/signin'); }}><ArrowCounterClockwise size={16} /> Reset demo data</button>
          </div>
        )}
        <button type="button" className="sb-account" onClick={() => setMenu(menu === 'account' ? null : 'account')} aria-expanded={menu === 'account'}>
          <span className="sb-av">{u.photo ? <img src={u.photo} alt="" /> : initials(u)}</span>
          <span className="who"><b>{name}</b><span>{u.email || u.phone || 'karinadang.design@gmail.com'}</span></span>
          <span className="carets" aria-hidden="true"><CaretUp size={16} /><CaretDown size={16} style={{ marginTop: -7 }} /></span>
        </button>
      </div>
    </aside>
  );
}

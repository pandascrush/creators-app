import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../state/AppState.jsx';

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
};

// C51 "placeholder dashboard" — Home and the other sections that aren't part of this assignment.
export default function Home() {
  const { state } = useApp();
  const loc = useLocation();
  const isHome = loc.pathname === '/home';
  const title = isHome
    ? `${greeting()}, ${state.user.firstName || 'Aanya'}`
    : loc.pathname.slice(1).replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div className="home">
      <h1>{title}</h1>
      <p className="sub">{isHome ? 'Here’s what’s happening with your page today.' : 'This section isn’t part of the bookings assignment yet.'}</p>
      <div className="home-stats">
        {[0, 1, 2, 3].map((i) => (
          <div className="ph" key={i}><span className="skel skel-strong" style={{ width: 90, height: 10 }} /><span className="skel" style={{ width: 60, height: 22, borderRadius: 6 }} /></div>
        ))}
      </div>
      {isHome && (
        <div className="home-cta">
          <Link className="btn btn-md btn-dark" to="/bookings">Go to Bookings</Link>
          <Link className="btn btn-md btn-light" to="/bookings/availability">Manage availability</Link>
        </div>
      )}
      <div className="home-row">
        {[0, 1].map((i) => (
          <div className="ph" key={i}>
            {[320, 220, 320, 220, 320, 220].map((w, k) => <span key={k} className={`skel ${k === 0 ? 'skel-strong' : ''}`} style={{ width: w, maxWidth: '100%', height: 10 }} />)}
          </div>
        ))}
      </div>
    </div>
  );
}

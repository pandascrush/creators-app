import { ArrowUpRight, Calendar, Handshake } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';

// C0 (alt) — Bookings: First-time intro (Hero + Get started)
export default function BookingsIntro() {
  const nav = useNavigate();
  const setup = () => nav('/bookings/availability');
  return (
    <div className="intro">
      <header className="intro-head">
        <h1>Bookings</h1>
        <p>Get booked for 1:1 calls by fans and brands.</p>
      </header>

      <section className="hero" aria-labelledby="hero-t">
        <div className="hero-copy">
          <p className="eyebrow">BOOKINGS · 1:1 CALLS</p>
          <h2 id="hero-t">Get paid for your time, and let brands come to you</h2>
          <p className="desc">Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and prices — and approve every request.</p>
          <button type="button" className="hero-cta" onClick={setup}>Set up bookings <ArrowUpRight size={16} /></button>
          <p className="small">Takes about 3 minutes. Nothing goes live until you share your link.</p>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <span className="ring" style={{ width: 420, height: 420, top: -60, left: 20, border: '1.5px solid rgba(255,255,255,.07)' }} />
          <span className="ring" style={{ width: 300, height: 300, top: 0, left: 80, border: '1.5px solid rgba(255,255,255,.09)' }} />
          <span className="ring" style={{ width: 180, height: 180, top: 60, left: 140, border: '1.5px solid rgba(255,255,255,.12)' }} />
          <div className="prev-card">
            <div className="t">
              <span className="avs">P</span>
              <span className="v"><b>Priya Sharma</b><span>Video · 30 min · Thu 4:00 PM</span></span>
              <span className="p">₹1,500</span>
            </div>
            <div className="b">
              <span className="btn btn-sm btn-light">Decline</span>
              <span className="btn btn-sm btn-dark">Accept</span>
            </div>
          </div>
          <span className="prev-tag"><Handshake size={12} /> Nike wants a collab call</span>
        </div>
      </section>

      <section className="gs" aria-label="Get started">
        <div className="gs-head">
          <span className="cap">GET STARTED · 2 STEPS</span>
          <span className="bars" aria-hidden="true"><i /><i /></span>
          <span className="done">0 of 2 done</span>
        </div>
        <div className="gs-steps">
          <div className="gs-step">
            <span className="num">1</span>
            <h3>Set your hours &amp; prices</h3>
            <p>Pick when people can book you and what each call costs — all on one page.</p>
            <button type="button" className="btn btn-sm btn-dark" onClick={setup}><Calendar size={14} /> Set hours &amp; prices</button>
          </div>
          <div className="gs-step">
            <span className="num">2</span>
            <h3>Let AI take brand calls <span className="chip chip-tint">Optional</span></h3>
            <p>Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

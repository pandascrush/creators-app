import {
  Bell, Broadcast, Calendar, CaretRight, Clock, Handshake, Phone, Sparkle, TrendUp, VideoCamera, Wallet,
} from '@phosphor-icons/react';
import { useCallback, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useOutside from '../../components/useOutside.js';
import { useApp } from '../../state/AppState.jsx';
import { inr } from '../../state/time.js';
import { useShell } from '../dashboard/AppShell.jsx';
import BookingsIntro from './BookingsIntro.jsx';
import DeclineModal from './DeclineModal.jsx';
import RequestPanel from './RequestPanel.jsx';
import ScheduleCallModal from './ScheduleCallModal.jsx';
import './bookings.css';

const STATS = ['Total live streams', 'Total video calls', 'Total audio calls', 'Total bookings'];
const TypeIcon = ({ type, size }) => (type === 'Video' ? <VideoCamera size={size} /> : <Phone size={size} />);

export default function BookingsPage() {
  const { state } = useApp();
  if (!state.bookingsSetup) return <BookingsIntro />;
  return <BookingsHome />;
}

// C1 / C48 / C50 — Bookings landing with requests, upcoming calls and the next-call card.
function BookingsHome() {
  const nav = useNavigate();
  const { state, update, showToast } = useApp();
  const { openLobby, joinNow } = useShell();
  const [panel, setPanel] = useState(null);     // request id
  const [declining, setDeclining] = useState(null); // request id
  const [leaving, setLeaving] = useState(null);
  const [tab, setTab] = useState('fan');          // 'fan' | 'brand'
  const [scheduling, setScheduling] = useState(false);
  const { requests, upcoming, callPhase } = state;

  const byId = (id) => requests.find((r) => r.id === id);
  const fanCount = requests.filter((r) => r.audience !== 'brand').length;
  const brandCount = requests.length - fanCount;
  const visible = requests.filter((r) => (r.audience === 'brand' ? 'brand' : 'fan') === tab);
  const pad = (n) => String(n).padStart(2, '0');

  const scheduleCall = (call) => {
    setScheduling(false);
    update((s) => ({ upcoming: [...s.upcoming, call].sort((a, b) => a.day - b.day) }));
    showToast({ text: `Call scheduled · ${call.name} on ${call.dateText}, ${call.startText}` });
  };

  const accept = (id) => {
    const r = byId(id);
    setPanel(null);
    setLeaving(id);
    setTimeout(() => {
      update((s) => ({
        requests: s.requests.filter((x) => x.id !== id),
        upcoming: [...s.upcoming, {
          id: `c-${id}`, name: r.name, dayLabel: r.dateShort.toUpperCase(), day: r.day, time: r.time,
          type: r.type, duration: r.duration, price: r.price, fromRequest: r,
        }].sort((a, b) => a.day - b.day),
      }));
      setLeaving(null);
      showToast({
        text: `Request accepted · ${r.first}’s call is booked`,
        action: { label: 'Undo', onClick: () => update((s) => ({ requests: [r, ...s.requests.filter((x) => x.id !== id)].sort((a, b) => a.day - b.day), upcoming: s.upcoming.filter((u) => u.id !== `c-${id}`) })) },
      });
    }, 180);
  };

  const confirmDecline = (id) => {
    const r = byId(id);
    setDeclining(null);
    setPanel(null);
    update((s) => ({ requests: s.requests.filter((x) => x.id !== id) }));
    showToast({
      tone: 'alt',
      text: r.price > 0 ? `Request declined · ${r.first} is refunded ${inr(r.price)}` : `Request declined · ${r.first} has been notified`,
      action: { label: 'Undo', onClick: () => update((s) => ({ requests: [...s.requests, r].sort((a, b) => a.day - b.day) })) },
    });
  };

  const cancelAll = () => {
    const prev = upcoming;
    update({ upcoming: [] });
    showToast({ tone: 'dark', text: 'All upcoming calls cancelled · Everyone is refunded', action: { label: 'Undo', onClick: () => update({ upcoming: prev }) } });
  };

  const next = upcoming.find((u) => u.today) || upcoming[0];

  return (
    <div className="bk">
      <header className="bk-head">
        <div className="t">
          <h1>Bookings</h1>
          <p>Manage 1:1 call requests from fans and brands, and your upcoming calls</p>
        </div>
        <div className="bk-actions">
          <button type="button" className="btn btn-md btn-light" onClick={() => nav('/bookings/availability')}>
            <Calendar size={16} /> Manage availability &amp; Pricing
          </button>
          <button type="button" className="btn btn-md btn-dark" onClick={() => setScheduling(true)}>
            <Handshake size={16} /> Schedule a brand call
          </button>
        </div>
      </header>

      <section className="bk-stats" aria-label="Stats">
        <div className="bk-stat-row">
          {STATS.map((label) => (
            <div className="bk-stat" key={label}>
              <div className="box">
                <span className="ic"><Broadcast size={15} /></span>
                <div><p className="lbl">{label}</p><p className="val">1,000</p></div>
              </div>
              <p className="trend"><TrendUp size={17} color="var(--success-2)" /> <b>+12</b> from last week</p>
            </div>
          ))}
        </div>
        <div className="bk-rule" />
      </section>

      <div className="bk-body">
        <div className="bk-left">
          <div className="bk-toggle-row">
            <div className="aud-toggle" role="tablist" aria-label="Request source">
              {[['fan', 'Fans'], ['brand', 'Brands']].map(([k, label]) => (
                <button key={k} type="button" role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{label}</button>
              ))}
            </div>
            <button type="button" className="past-link" onClick={() => showToast({ tone: 'dark', text: 'Past calls are coming soon', duration: 2200 })}>
              Past calls <CaretRight size={12} />
            </button>
          </div>

          <section className="bk-sec" aria-labelledby="needs">
            <div className="sec-head">
              <span className="cap" id="needs">NEEDS YOUR RESPONSE</span>
              <span className="count" aria-label="Requests needing a response">{visible.length}</span>
              <span className="note">Unanswered requests expire after 48h, or 2h before the call</span>
            </div>
            {visible.length === 0 && <div className="empty">You’re all caught up — new call requests from {tab === 'brand' ? 'brands' : 'fans'} will show up here.</div>}
            {visible.map((r) => (
              <article key={r.id} className={`req ${panel === r.id || declining === r.id ? 'focus' : ''} ${leaving === r.id ? 'leaving' : ''}`}>
                <div className="req-top">
                  <span className="av24">{r.name[0]}</span>
                  <div className="req-who">
                    <div className="req-name">
                      <b>{r.name}</b>
                      {r.audience === 'brand' && <span className="chip chip-tint">Brand</span>}
                      <span className="chip chip-white"><TypeIcon type={r.type} size={12} /> {r.type} · {r.duration} min</span>
                    </div>
                    <p className="req-handle">{r.handle} · {r.note}</p>
                  </div>
                  <div className="req-price">
                    <b>{r.price > 0 ? inr(r.price) : '₹0'}</b>
                    {r.barter && <span className="chip chip-tint">Barter-eligible</span>}
                    <span className="chip chip-warn"><Clock size={11} /> Respond in {r.respondIn}</span>
                  </div>
                </div>
                <div className="req-meta">
                  <p className="req-when"><Calendar size={14} /> {r.date} · {r.time}</p>
                  {r.conflict && <p className="conflict"><Clock size={11} /> 1 other request for this time · the first one you accept gets the slot</p>}
                  <p className="req-msg">{r.preview}</p>
                </div>
                <div className="req-actions">
                  <button type="button" className="details" onClick={() => setPanel(r.id)}>View details <CaretRight size={12} /></button>
                  <button type="button" className="btn btn-sm btn-light" onClick={() => setDeclining(r.id)}>Decline</button>
                  <button type="button" className="btn btn-sm btn-dark" onClick={() => accept(r.id)}>Accept</button>
                </div>
              </article>
            ))}
          </section>

          <section className="bk-sec" aria-labelledby="upc">
            <div className="sec-head">
              <span className="cap" id="upc">UPCOMING</span>
              <span className="count">{upcoming.length}</span>
            </div>
            {upcoming.length === 0
              ? <div className="empty">No upcoming calls. Accepted requests appear here.</div>
              : (
                <div className="up-list">
                  {upcoming.map((c) => (
                    <UpcomingRow key={c.id} c={c} phase={c.today ? callPhase : null} onJoin={callPhase === 'live' ? joinNow : openLobby}
                      onDetails={() => showToast({ tone: 'dark', text: `${c.name} · ${c.time} · ${c.type} · ${inr(c.price)}`, duration: 2500 })}
                      onCancelAll={cancelAll} />
                  ))}
                </div>
              )}
          </section>
        </div>

        <aside className="bk-right">
          <div className="bk-cards">
            <div className="bk-cards-row">
              <div className="mini-card" data-testid="card-needs">
                <p className="k"><Bell size={16} /> Needs your response</p>
                <p className="v">{pad(requests.length)}</p>
                <p className="s">{fanCount} from fans · {brandCount} from brands</p>
              </div>
              <div className="mini-card" data-testid="card-upcoming">
                <p className="k"><Calendar size={16} /> Upcoming this week</p>
                <p className="v">{pad(upcoming.length)}</p>
                <p className="s">{next ? `Next: ${next.today ? 'Today' : next.dayLabel}, ${startOf(next.time)}` : 'No calls scheduled'}</p>
              </div>
            </div>
            <div className="mini-card wide">
              <p className="k"><Wallet size={16} /> Earned from calls · Oct</p>
              <p className="v">₹24,300</p>
              <p className="s">+18% vs September</p>
            </div>
          </div>
          {next && <NextCallCard c={next} phase={next.today ? callPhase : 'scheduled'} onJoin={callPhase === 'live' ? joinNow : openLobby} />}
          <div className="ai-banner">
            <Sparkle size={16} color="var(--icon-primary)" />
            <p>Your AI agent spoke with 2 brands — Zomato and Lenskart</p>
            <Link to="/brands">View all <CaretRight size={12} /></Link>
          </div>
        </aside>
      </div>

      {panel && byId(panel) && (
        <RequestPanel r={byId(panel)} onClose={() => setPanel(null)} onAccept={() => accept(panel)} onDecline={() => { const id = panel; setPanel(null); setDeclining(id); }} />
      )}
      {scheduling && <ScheduleCallModal onClose={() => setScheduling(false)} onSubmit={scheduleCall} />}
      {declining && byId(declining) && (
        <DeclineModal r={byId(declining)} onClose={() => setDeclining(null)} onConfirm={() => confirmDecline(declining)} />
      )}
    </div>
  );
}

function UpcomingRow({ c, phase, onJoin, onDetails, onCancelAll }) {
  const [menu, setMenu] = useState(false);
  const ref = useRef(null);
  const close = useCallback(() => setMenu(false), []);
  useOutside(ref, close, menu);

  return (
    <div className="up-row">
      <div className={`date-box ${c.today ? 'today' : ''}`}>
        <span className="d">{c.dayLabel}</span>
        <span className="n">{c.day}</span>
      </div>
      <div className="up-who">
        <span className="av24">{c.name[0]}</span>
        <div className="up-info">
          <b>{c.name}</b>
          <p className="m"><TypeIcon type={c.type} size={13} /> {c.time} · {c.type} · {c.duration} min · {inr(c.price)}</p>
        </div>
      </div>
      {phase === 'scheduled' && <span className="starts"><Clock size={12} /> Starts in 2h 15m</span>}
      {phase === 'window' && <><span className="starts soon"><Clock size={12} /> Starts in 8 min</span><button type="button" className="btn btn-sm btn-dark" onClick={onJoin}>Join</button></>}
      {phase === 'live' && <><span className="starts live"><i /> Live</span><button type="button" className="btn btn-sm btn-danger" onClick={onJoin}><VideoCamera size={14} /> Join now</button></>}
      {!phase && <button type="button" className="btn btn-sm btn-light" onClick={onDetails}>Details</button>}
      <div ref={ref}>
        <button type="button" className="more-btn" aria-label={`More actions for ${c.name}`} aria-expanded={menu} onClick={() => setMenu((m) => !m)}>⋯</button>
        {menu && (
          <div className="more-menu" role="menu">
            <button type="button" role="menuitem" onClick={() => { setMenu(false); onCancelAll(); }}>Cancel all upcoming calls</button>
          </div>
        )}
      </div>
    </div>
  );
}

// "4:00 – 4:30 PM" → "4:00 PM"
const startOf = (t) => { const [a, b] = t.split(' – '); return /M$/.test(a) ? a : `${a} ${b.slice(-2)}`; };

function NextCallCard({ c, phase, onJoin }) {
  const first = c.name.split(' ')[0];
  const cfg = {
    scheduled: { chip: 'Next call', when: 'in 2h 15m', btn: <button type="button" className="btn btn-sm btn-locked" disabled>Opens at 3:50 PM</button>, hint: 'You can join 10 minutes before the call.' },
    window: { chip: 'Next call', when: 'in 8 min', btn: <button type="button" className="btn btn-sm btn-white" onClick={onJoin}>Join call</button>, hint: `Check your camera and mic in the lobby before ${first} joins.` },
    live: { chip: 'Live now', when: 'Started 2 min ago', btn: <button type="button" className="btn btn-sm btn-danger" onClick={onJoin}>Join now</button>, hint: `${first} is waiting for you.` },
  }[phase];
  return (
    <section className="next-card" aria-label="Next call">
      <div className="nh"><span className="chip chip-dark">{cfg.chip}</span><span className="when">{cfg.when}</span></div>
      <div className="np">
        <span className="av40">{c.name[0]}</span>
        <div><b>{c.name}</b><span>{c.today ? 'Today' : c.dayLabel} · {startOf(c.time)} · {c.type} · {c.duration} min</span></div>
      </div>
      {cfg.btn}
      <p className="hint">{cfg.hint}</p>
    </section>
  );
}

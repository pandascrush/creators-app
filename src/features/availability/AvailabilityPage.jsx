import { ArrowLeft, ArrowUpRight, Calendar, CurrencyCircleDollar, Globe, Phone, VideoCamera } from '@phosphor-icons/react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from '../../components/Modal.jsx';
import { useApp } from '../../state/AppState.jsx';
import { RECOMMENDED_RULES, RULE_OPTIONS, TIMEZONES } from '../../state/data.js';
import { monShort, parseIso } from '../../state/time.js';
import { useShell } from '../dashboard/AppShell.jsx';
import Dropdown from './Dropdown.jsx';
import UnavailableModal from './UnavailableModal.jsx';
import WeeklyHours from './WeeklyHours.jsx';
import './availability.css';

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const opts = (arr) => arr.map((v) => ({ value: v, label: v }));

// C5 / C25–C27 / C40–C42 — Availability & pricing
export default function AvailabilityPage() {
  const nav = useNavigate();
  const { state, update, showToast } = useApp();
  const { setGuard } = useShell();
  const saved = state.availability;
  const [draft, setDraft] = useState(saved);
  const [tab, setTab] = useState('availability');
  const [saving, setSaving] = useState(false);
  const [leaveTo, setLeaveTo] = useState(null);       // C41 — navigating away with unsaved changes
  const [switchTab, setSwitchTab] = useState(false);  // C42 — switching to Pricing with unsaved hours
  const [addingDays, setAddingDays] = useState(false);

  const dirty = !same(draft, saved);
  const hoursDirty = !same(
    { week: draft.week, unavailable: draft.unavailable, rules: draft.rules, timezone: draft.timezone },
    { week: saved.week, unavailable: saved.unavailable, rules: saved.rules, timezone: saved.timezone },
  );

  // Block sidebar navigation while there are unsaved edits.
  useEffect(() => {
    setGuard(dirty ? (to) => { setLeaveTo(to); return true; } : null);
    return () => setGuard(null);
  }, [dirty, setGuard]);

  useEffect(() => {
    if (!dirty) return undefined;
    const h = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [dirty]);

  const save = (after) => new Promise((resolve) => {
    setSaving(true);
    setTimeout(() => {
      const firstTime = !state.bookingsSetup;
      update({ availability: draft, bookingsSetup: true });
      setSaving(false);
      showToast({ text: 'Availability saved · Your booked calls stay as they are' });
      resolve();
      if (after) after();
      else if (firstTime) setTimeout(() => nav('/bookings'), 600);
    }, 900);
  });

  const goBack = () => (dirty ? setLeaveTo('/bookings') : nav('/bookings'));
  const set = (patch) => setDraft((d) => ({ ...d, ...patch }));
  const handle = state.user.username || 'aisha';
  const link = `creator.link/${handle}`;

  return (
    <div className="av-page">
      <button type="button" className="back" onClick={goBack}><ArrowLeft size={14} /> Bookings</button>

      <header className="av-head">
        <div className="t">
          <h1>Availability &amp; pricing</h1>
          <p>Set when people can book you, and what your calls cost.</p>
        </div>
        <Dropdown value={draft.timezone} options={opts(TIMEZONES)} onChange={(v) => set({ timezone: v })} align="right"
          icon={<Globe size={14} />} label="Timezone" />
        <button type="button" className={`btn btn-md ${saving ? 'save-btn saving' : 'btn-dark'}`} disabled={!dirty || saving} onClick={() => save()}>
          {saving ? 'Saving…' : 'Save availability'}
        </button>
      </header>

      <div className="tabs" role="tablist" aria-label="Settings">
        <button type="button" role="tab" aria-selected={tab === 'availability'} className={`tab ${tab === 'availability' ? 'on' : ''}`} onClick={() => setTab('availability')}>
          <Calendar size={15} /> Availability
        </button>
        <button type="button" role="tab" aria-selected={tab === 'pricing'} className={`tab ${tab === 'pricing' ? 'on' : ''}`}
          onClick={() => (tab !== 'pricing' && hoursDirty ? setSwitchTab(true) : setTab('pricing'))}>
          <CurrencyCircleDollar size={15} /> Pricing
        </button>
      </div>

      {tab === 'availability' ? (
        <div className="av-body">
          <div className="av-left">
            <WeeklyHours week={draft.week} onChange={(week) => set({ week })} />
          </div>

          <aside className="av-right">
            <section className="card" aria-labelledby="ud">
              <h2 id="ud">Unavailable days</h2>
              <p className="d">No one can book you on these days. If your AI agent is on, it still takes brand calls.</p>
              {draft.unavailable.map((u) => {
                const s = parseIso(u.start); const e = parseIso(u.end);
                const range = u.start === u.end ? `${s.getDate()}` : s.getMonth() === e.getMonth() ? `${s.getDate()}–${e.getDate()}` : `${s.getDate()}–${monShort(e)} ${e.getDate()}`;
                return (
                  <div className="override" key={u.id}>
                    <div className="dt"><span>{monShort(s)}</span><b>{range}</b></div>
                    <div className="tx"><b>{u.note || 'Time off'}</b><span>Unavailable all day</span></div>
                    <button type="button" className="x" aria-label={`Remove ${u.note || 'time off'}`} onClick={() => set({ unavailable: draft.unavailable.filter((x) => x.id !== u.id) })}>✕</button>
                  </div>
                );
              })}
              <button type="button" className="btn btn-sm btn-light btn-block" onClick={() => setAddingDays(true)}>Add unavailable days</button>
            </section>

            <section className="card rules" aria-labelledby="br">
              <h2 id="br">Booking rules</h2>
              <p className="d">Recommended settings — most creators keep these.</p>
              <div className="rule"><span>Break between calls</span>
                <Dropdown variant="rule" align="right" label="Break between calls" value={draft.rules.break} options={opts(RULE_OPTIONS.break)} onChange={(v) => set({ rules: { ...draft.rules, break: v } })} /></div>
              <div className="rule"><span>Notice before a booking</span>
                <Dropdown variant="rule" align="right" label="Notice before a booking" value={draft.rules.notice} options={opts(RULE_OPTIONS.notice)} onChange={(v) => set({ rules: { ...draft.rules, notice: v } })} /></div>
              <div className="rule"><span>Book up to</span>
                <Dropdown variant="rule" align="right" label="Book up to" value={draft.rules.ahead} options={opts(RULE_OPTIONS.ahead)} onChange={(v) => set({ rules: { ...draft.rules, ahead: v } })} /></div>
              <button type="button" className="reset" disabled={same(draft.rules, RECOMMENDED_RULES)} onClick={() => set({ rules: { ...RECOMMENDED_RULES } })}>Reset to recommended</button>
            </section>

            <section className="card barter" aria-labelledby="bc">
              <h2 id="bc">Barter collaborations</h2>
              <p className="d">Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower count.</p>
              <p className="status"><i /> Available to you — under 10,000 Instagram followers</p>
              <p className="d">AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.</p>
            </section>
          </aside>
        </div>
      ) : (
        <Pricing pricing={draft.pricing} onChange={(pricing) => set({ pricing })} />
      )}

      <div className="float-link">
        <Globe size={16} color="var(--icon-primary)" />
        <div className="v"><span>Your booking page</span><b>{link}</b></div>
        <button type="button" className="btn btn-sm btn-light" onClick={() => { navigator.clipboard?.writeText(`https://${link}`).catch(() => {}); showToast({ tone: 'dark', text: 'Booking link copied', duration: 2000 }); }}>Copy</button>
        <a className="btn btn-sm btn-dark" href={`https://${link}`} target="_blank" rel="noreferrer"><ArrowUpRight size={14} /> Open</a>
      </div>

      {addingDays && (
        <UnavailableModal existing={draft.unavailable} onClose={() => setAddingDays(false)}
          onAdd={(u) => { set({ unavailable: [...draft.unavailable, u].sort((a, b) => a.start.localeCompare(b.start)) }); setAddingDays(false); }} />
      )}

      {leaveTo && (
        <Modal onClose={() => setLeaveTo(null)} width={440} labelledBy="uc-t">
          <div className="uc">
            <h2 id="uc-t">Save changes to availability?</h2>
            <p>You changed your weekly hours. If you leave now, these changes won’t be saved.</p>
            <div className="row">
              <button type="button" className="btn btn-md btn-light" onClick={() => { const to = leaveTo; setGuard(null); setLeaveTo(null); setDraft(saved); nav(to); }}>Discard</button>
              <button type="button" className="btn btn-md btn-dark" disabled={saving} onClick={() => { const to = leaveTo; save(() => { setLeaveTo(null); nav(to); }); }}>
                {saving ? 'Saving…' : 'Save and leave'}
              </button>
            </div>
            <button type="button" className="keep" onClick={() => setLeaveTo(null)}>Keep editing</button>
          </div>
        </Modal>
      )}

      {switchTab && (
        <Modal onClose={() => setSwitchTab(false)} width={440} labelledBy="st-t">
          <div className="uc">
            <h2 id="st-t">Save changes to availability?</h2>
            <p>You changed your weekly hours. Save them before you switch to Pricing, or they’ll be lost.</p>
            <div className="row">
              <button type="button" className="btn btn-md btn-light" onClick={() => { setDraft((d) => ({ ...saved, pricing: d.pricing })); setSwitchTab(false); setTab('pricing'); }}>Discard</button>
              <button type="button" className="btn btn-md btn-dark" disabled={saving} onClick={() => save(() => { setSwitchTab(false); setTab('pricing'); })}>
                {saving ? 'Saving…' : 'Save availability'}
              </button>
            </div>
            <button type="button" className="keep" onClick={() => setSwitchTab(false)}>Stay on Availability</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

const PRICES = [
  { key: 'video15', label: 'Video call · 15 min', Icon: VideoCamera },
  { key: 'video30', label: 'Video call · 30 min', Icon: VideoCamera },
  { key: 'voice15', label: 'Voice call · 15 min', Icon: Phone },
  { key: 'voice30', label: 'Voice call · 30 min', Icon: Phone },
];

// Pricing tab (not drawn in the Figma file — built with the same card / field styles).
function Pricing({ pricing, onChange }) {
  return (
    <div className="price-grid">
      <section className="card" aria-labelledby="pr">
        <h2 id="pr">Call prices</h2>
        <p className="d">What fans pay to book you. You get paid once you accept a request.</p>
        <div>
          {PRICES.map(({ key, label, Icon }) => (
            <div className="price-row" key={key}>
              <Icon size={16} color="var(--icon-secondary)" />
              <p className="n">{label}<span>Fans and brands</span></p>
              <label className="money">
                <span>₹</span>
                <input inputMode="numeric" aria-label={`${label} price`} value={pricing[key]}
                  onChange={(e) => onChange({ ...pricing, [key]: Number(e.target.value.replace(/\D/g, '').slice(0, 6)) || 0 })} />
              </label>
            </div>
          ))}
        </div>
      </section>
      <section className="card">
        <h2>How payouts work</h2>
        <p className="d">Payments are held safely until you accept a request. If you decline or a request expires, the fan is refunded automatically. Accepted calls are paid out to your wallet after the call ends.</p>
      </section>
    </div>
  );
}

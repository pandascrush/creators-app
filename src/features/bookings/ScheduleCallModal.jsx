import { useState } from 'react';
import Modal from '../../components/Modal.jsx';

const TYPES = ['Video', 'Voice'];
const DURATIONS = [15, 30];
const DOW = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const fmt = (mins) => {
  const h = Math.floor(mins / 60) % 24;
  const m = mins % 60;
  return { h12: h % 12 || 12, m: String(m).padStart(2, '0'), ap: h >= 12 ? 'PM' : 'AM' };
};

// Builds the upcoming-call object used across Bookings ("4:00 – 4:30 PM").
function buildCall({ brand, date, time, type, duration }) {
  const [y, mo, d] = date.split('-').map(Number);
  const [hh, mm] = time.split(':').map(Number);
  const dt = new Date(y, mo - 1, d);
  const a = fmt(hh * 60 + mm);
  const b = fmt(hh * 60 + mm + duration);
  const range = a.ap === b.ap ? `${a.h12}:${a.m} – ${b.h12}:${b.m} ${b.ap}` : `${a.h12}:${a.m} ${a.ap} – ${b.h12}:${b.m} ${b.ap}`;
  return {
    id: `c-brand-${Date.now()}`, name: brand.trim(), audience: 'brand', dayLabel: DOW[dt.getDay()], day: d, month: mo,
    time: range, type, duration, price: 0, dateText: `${DOW[dt.getDay()][0]}${DOW[dt.getDay()].slice(1).toLowerCase()}, ${MON[mo - 1]} ${d}`, startText: `${a.h12}:${a.m} ${a.ap}`,
  };
}

// Schedule a brand call (modal, same shell as DeclineModal — 560 / r18 / p28 / gap 18).
export default function ScheduleCallModal({ onClose, onSubmit }) {
  const [brand, setBrand] = useState('');
  const [date, setDate] = useState('2026-10-06');
  const [time, setTime] = useState('16:00');
  const [type, setType] = useState('Video');
  const [duration, setDuration] = useState(30);
  const [err, setErr] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!brand.trim()) return setErr('Enter the brand name');
    if (!date || !time) return setErr('Pick a date and time');
    onSubmit(buildCall({ brand, date, time, type, duration }));
  };

  return (
    <Modal onClose={onClose} width={560} labelledBy="sc-title">
      <form className="dm sc" onSubmit={submit} noValidate>
        <div className="dm-head">
          <div className="v">
            <h2 id="sc-title">Schedule a brand call</h2>
            <p>Add a call with a brand to your upcoming calls.</p>
          </div>
          <button type="button" className="x-btn" onClick={onClose} aria-label="Close" style={{ fontSize: 15 }}>✕</button>
        </div>

        <div className="dm-field">
          <label className="dm-label" htmlFor="sc-brand">Brand name</label>
          <input id="sc-brand" className={`sc-input ${err && !brand.trim() ? 'err' : ''}`} value={brand} placeholder="e.g. Lenskart"
            onChange={(e) => { setBrand(e.target.value); setErr(''); }} autoFocus />
        </div>

        <div className="sc-two">
          <div className="dm-field">
            <label className="dm-label" htmlFor="sc-date">Date</label>
            <input id="sc-date" type="date" className="sc-input" value={date} min="2026-10-05" onChange={(e) => { setDate(e.target.value); setErr(''); }} />
          </div>
          <div className="dm-field">
            <label className="dm-label" htmlFor="sc-time">Time</label>
            <input id="sc-time" type="time" className="sc-input" value={time} onChange={(e) => { setTime(e.target.value); setErr(''); }} />
          </div>
        </div>

        <div className="dm-reasons">
          <p className="dm-label" id="sc-type-l">Call type</p>
          <div className="dm-chips" role="radiogroup" aria-labelledby="sc-type-l">
            {TYPES.map((x) => (
              <button key={x} type="button" role="radio" aria-checked={type === x} className={`dm-chip ${type === x ? 'on' : ''}`} onClick={() => setType(x)}>{x}</button>
            ))}
          </div>
        </div>

        <div className="dm-reasons">
          <p className="dm-label" id="sc-dur-l">Duration</p>
          <div className="dm-chips" role="radiogroup" aria-labelledby="sc-dur-l">
            {DURATIONS.map((x) => (
              <button key={x} type="button" role="radio" aria-checked={duration === x} className={`dm-chip ${duration === x ? 'on' : ''}`} onClick={() => setDuration(x)}>{x} min</button>
            ))}
          </div>
        </div>

        {err && <p className="sc-err" role="alert">{err}</p>}

        <div className="dm-foot">
          <button type="button" className="btn btn-md btn-light" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-md btn-dark">Schedule call</button>
        </div>
      </form>
    </Modal>
  );
}

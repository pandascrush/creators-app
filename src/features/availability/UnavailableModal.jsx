import { Calendar, CaretLeft, CaretRight, Warning } from '@phosphor-icons/react';
import { useMemo, useState } from 'react';
import Modal from '../../components/Modal.jsx';
import { TODAY, bookedCalls } from '../../state/data.js';
import { MONTH_NAMES, dayLabel, iso, parseIso } from '../../state/time.js';

const WD = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

// C27 — Availability: Add unavailable days (Modal)
export default function UnavailableModal({ existing, onClose, onAdd }) {
  const [month, setMonth] = useState(new Date(TODAY.getFullYear(), TODAY.getMonth(), 1));
  const [start, setStart] = useState(null);
  const [end, setEnd] = useState(null);
  const [note, setNote] = useState('');

  const blocked = useMemo(() => {
    const s = new Set();
    existing.forEach((u) => {
      for (let d = parseIso(u.start); d <= parseIso(u.end); d.setDate(d.getDate() + 1)) s.add(iso(d));
    });
    return s;
  }, [existing]);

  const cells = useMemo(() => {
    const first = (month.getDay() + 6) % 7; // Monday-first
    const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    const out = Array(first).fill(null);
    for (let i = 1; i <= days; i++) out.push(new Date(month.getFullYear(), month.getMonth(), i));
    return out;
  }, [month]);

  const pick = (d) => {
    const k = iso(d);
    if (!start || (start && end)) { setStart(k); setEnd(null); return; }
    if (k < start) { setStart(k); return; }
    // Range can't run across days that are already blocked.
    for (let x = parseIso(start); iso(x) <= k; x.setDate(x.getDate() + 1)) {
      if (blocked.has(iso(x))) { setStart(k); setEnd(null); return; }
    }
    setEnd(k);
  };

  const last = end || start;
  const count = start ? Math.round((parseIso(last) - parseIso(start)) / 86400000) + 1 : 0;
  const clashes = start ? bookedCalls.filter((c) => c.date >= start && c.date <= last) : [];
  const existingNotes = existing.filter((u) => u.start.slice(0, 7) === iso(month).slice(0, 7));
  const canPrev = month > new Date(TODAY.getFullYear(), TODAY.getMonth(), 1);

  return (
    <Modal onClose={onClose} width={560} className="um" labelledBy="um-title">
      <div className="um-head">
        <div className="v">
          <h2 id="um-title">Add unavailable days</h2>
          <p>Pick the days you’re not available. No one can book you on these days.</p>
        </div>
        <button type="button" className="x-btn" onClick={onClose} aria-label="Close" style={{ fontSize: 15, color: 'var(--text-secondary)' }}>✕</button>
      </div>

      <div className="cal">
        <div className="cal-h">
          <button type="button" aria-label="Previous month" disabled={!canPrev} onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}><CaretLeft size={14} /></button>
          <b aria-live="polite">{MONTH_NAMES[month.getMonth()]} {month.getFullYear()}</b>
          <button type="button" aria-label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}><CaretRight size={14} /></button>
        </div>
        <div className="cal-grid" role="grid">
          {WD.map((w) => <span key={w} className="cal-wd">{w}</span>)}
          {cells.map((d, i) => {
            if (!d) return <span key={`e${i}`} />;
            const k = iso(d);
            const disabled = d < TODAY || blocked.has(k);
            const isStart = k === start;
            const isEnd = k === last;
            const inRange = start && k > start && k < last;
            const cls = ['cal-d', (isStart || isEnd) && 'edge', isStart && 'start', isEnd && 'end', inRange && 'in'].filter(Boolean).join(' ');
            return (
              <button key={k} type="button" className={cls} disabled={disabled} aria-pressed={isStart || isEnd || !!inRange}
                aria-label={dayLabel(d)} onClick={() => pick(d)}>{d.getDate()}</button>
            );
          })}
        </div>
        {existingNotes.map((u) => (
          <p className="cal-note" key={u.id}>
            {MONTH_NAMES[parseIso(u.start).getMonth()].slice(0, 3)} {parseIso(u.start).getDate()}–{parseIso(u.end).getDate()} is already unavailable ({u.note || 'Unavailable'})
          </p>
        ))}
      </div>

      <p className={`um-sum ${start ? '' : 'empty'}`}>
        <Calendar size={14} />
        {start
          ? `${dayLabel(parseIso(start))}${end && end !== start ? ` – ${dayLabel(parseIso(end))}` : ''} · ${count} day${count > 1 ? 's' : ''} unavailable`
          : 'Pick a start date, then an end date.'}
      </p>

      <div className="um-note">
        <label htmlFor="um-n">Note for yourself (optional)</label>
        <input id="um-n" value={note} maxLength={60} placeholder="e.g. Goa shoot" onChange={(e) => setNote(e.target.value)} />
      </div>

      {clashes.length > 0 && (
        <div className="um-warn" role="note">
          <p className="h"><Warning size={14} /> {clashes.length} booked call{clashes.length > 1 ? 's' : ''} fall{clashes.length > 1 ? '' : 's'} on these days</p>
          {clashes.map((c) => <p className="row" key={c.date + c.who}><b>{c.who}</b>{c.when}</p>)}
          <p>These calls stay booked. If you can’t make one, cancel it from Upcoming — they’ll get your booking link to pick another time.</p>
        </div>
      )}

      <div className="um-foot">
        <button type="button" className="btn btn-md btn-light" onClick={onClose}>Cancel</button>
        <button type="button" className="btn btn-md btn-dark" disabled={!start}
          onClick={() => onAdd({ id: `u${Date.now()}`, start, end: last, note: note.trim() })}>Add unavailable days</button>
      </div>
    </Modal>
  );
}

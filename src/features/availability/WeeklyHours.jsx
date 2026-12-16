import { Check, Shield, Trash } from '@phosphor-icons/react';
import { useCallback, useRef, useState } from 'react';
import useOutside from '../../components/useOutside.js';
import { DAYS } from '../../state/data.js';
import { SLOTS, fmt, fmtRange, overlaps, sameBlocks, sortBlocks } from '../../state/time.js';
import Dropdown from './Dropdown.jsx';

const DEFAULT_DAY = [[10 * 60, 18 * 60]];

// "Weekly hours" card: toggle days, add / edit / remove time blocks, copy a day's hours.
export default function WeeklyHours({ week, onChange }) {
  const [edit, setEdit] = useState(null); // { day, index, start, end, sel }
  const [copyFrom, setCopyFrom] = useState(null);

  const setDay = (key, patch) => onChange({ ...week, [key]: { ...week[key], ...patch } });

  const toggleDay = (key) => {
    const d = week[key];
    if (d.on) setDay(key, { on: false });
    else setDay(key, { on: true, blocks: d.blocks.length ? d.blocks : DEFAULT_DAY });
    if (edit?.day === key) setEdit(null);
  };

  const startNew = (key) => {
    const blocks = week[key].blocks;
    const lastEnd = blocks.length ? Math.max(...blocks.map((b) => b[1])) : 9 * 60;
    const start = Math.min(lastEnd + 60, 22 * 60);
    setCopyFrom(null);
    setEdit({ day: key, index: -1, start, end: Math.min(start + 120, 23 * 60 + 30), sel: null });
  };

  const startEdit = (key, i) => {
    const [start, end] = week[key].blocks[i];
    setCopyFrom(null);
    setEdit({ day: key, index: i, start, end, sel: null });
  };

  const others = edit ? week[edit.day].blocks.filter((_, i) => i !== edit.index) : [];
  const invalid = edit && (edit.end <= edit.start || overlaps(others, [edit.start, edit.end]));

  const commit = () => {
    if (!edit || invalid) return;
    const blocks = [...others, [edit.start, edit.end]];
    setDay(edit.day, { on: true, blocks: sortBlocks(blocks) });
    setEdit(null);
  };
  const remove = () => {
    const blocks = others;
    setDay(edit.day, { blocks, on: blocks.length > 0 });
    setEdit(null);
  };

  const inUse = (m) => others.some(([a, b]) => m >= a && m < b);
  const startOpts = SLOTS.map((m) => ({ value: m, label: fmt(m), disabled: inUse(m), tag: inUse(m) ? 'In use' : null }));
  const endOpts = SLOTS.concat([24 * 60 - 1]).filter((m) => m > 0).map((m) => {
    const bad = edit && (m <= edit.start || overlaps(others, [edit.start, m]));
    return { value: m, label: m === 24 * 60 - 1 ? '11:59 PM' : fmt(m), disabled: bad, tag: edit && m > edit.start && bad ? 'In use' : null };
  });

  return (
    <section className="card wk" aria-labelledby="wk-title">
      <h2 id="wk-title">Weekly hours</h2>
      <p className="d">Set when you’re free. Fans and brands book from these hours — you approve every request. Brand calls follow your AI agent’s hours while it’s on.</p>

      <div className="days">
        {DAYS.map(({ key, label }) => {
          const d = week[key];
          const editingHere = edit?.day === key;
          return (
            <div className={`day ${d.on ? '' : 'off'}`} key={key}>
              <button type="button" className={`day-cb ${d.on ? 'on' : ''}`} role="checkbox" aria-checked={d.on} aria-label={`${label} available`} onClick={() => toggleDay(key)}>
                {d.on && <Check size={13} weight="bold" />}
              </button>
              <span className="day-name">{label}</span>

              <div className="blocks">
                {!d.on && !editingHere && <span className="unavail">Unavailable</span>}
                {d.on && d.blocks.map((b, i) => (
                  editingHere && edit.index === i ? null : (
                    <button type="button" className="tblock" key={`${b[0]}-${b[1]}`} onClick={() => startEdit(key, i)} title="Edit hours">{fmtRange(b)}</button>
                  )
                ))}
                {editingHere ? (
                  <span className="editing">
                    <Dropdown variant="time" label="Start time" value={edit.start} options={startOpts}
                      open={edit.sel === 'start'} onOpenChange={(o) => setEdit((e) => ({ ...e, sel: o ? 'start' : null }))}
                      footer="Times already in your hours are greyed out."
                      onChange={(v) => setEdit((e) => ({ ...e, start: v, end: e.end > v ? e.end : Math.min(v + 60, 24 * 60 - 1) }))} />
                    <span className="dash">–</span>
                    <Dropdown variant="time" label="End time" value={edit.end} options={endOpts}
                      open={edit.sel === 'end'} onOpenChange={(o) => setEdit((e) => ({ ...e, sel: o ? 'end' : null }))}
                      footer="Times already in your hours are greyed out."
                      onChange={(v) => setEdit((e) => ({ ...e, end: v }))} />
                    <button type="button" className="sq ok" onClick={commit} disabled={invalid} aria-label="Save hours"><Check size={14} weight="bold" /></button>
                    {edit.index >= 0 && <button type="button" className="sq no" onClick={remove} aria-label="Remove these hours"><Trash size={13} /></button>}
                    <button type="button" className="sq no" onClick={() => setEdit(null)} aria-label="Cancel">✕</button>
                  </span>
                ) : (
                  d.on && <button type="button" className="add-btn" onClick={() => startNew(key)} aria-label={`Add hours on ${label}`}>+</button>
                )}
                {editingHere && invalid && <span className="edit-err">These hours overlap or end before they start.</span>}
              </div>

              <CopyMenu
                dayKey={key}
                week={week}
                open={copyFrom === key}
                onOpen={(o) => { setCopyFrom(o ? key : null); if (o) setEdit(null); }}
                onApply={(targets) => {
                  const next = { ...week };
                  targets.forEach((t) => { next[t] = { on: true, blocks: week[key].blocks.map((b) => [...b]) }; });
                  onChange(next);
                  setCopyFrom(null);
                }}
              />
            </div>
          );
        })}
      </div>

      <p className="approval">
        <Shield size={14} />
        Changes to your hours only apply to new bookings — calls already booked won’t change. Every request needs your approval, and unanswered requests expire after 48h or 2h before the call.
      </p>
    </section>
  );
}

// C26 / C26b — "Copy Monday’s hours to" popover
function CopyMenu({ dayKey, week, open, onOpen, onApply }) {
  const ref = useRef(null);
  const close = useCallback(() => onOpen(false), [onOpen]);
  useOutside(ref, close, open);
  const src = week[dayKey];
  const srcLabel = DAYS.find((x) => x.key === dayKey).label;
  const targets = DAYS.filter((x) => x.key !== dayKey);
  const same = (k) => week[k].on && sameBlocks(week[k].blocks, src.blocks);
  const [picked, setPicked] = useState([]);

  const openMenu = () => {
    if (open) { onOpen(false); return; }
    const weekdays = ['mon', 'tue', 'wed', 'thu', 'fri'];
    setPicked(targets.filter((t) => weekdays.includes(t.key) && !same(t.key)).map((t) => t.key));
    onOpen(true);
  };

  const sameDays = targets.filter((t) => same(t.key));
  const toggle = (k) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  const n = picked.length;
  const cta = n === 1 ? `Copy to ${DAYS.find((x) => x.key === picked[0]).label}` : `Copy to ${n} days`;

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button type="button" className="copy-link" onClick={openMenu} disabled={!src.on} aria-expanded={open} aria-haspopup="dialog">Copy</button>
      {open && (
        <div className="pop" role="dialog" aria-label={`Copy ${srcLabel}’s hours`}>
          <h3>Copy {srcLabel}’s hours to</h3>
          <p className="src">{src.blocks.map(fmtRange).join(', ')}</p>
          {sameDays.length > 0 && (
            <p className="note">{listDays(sameDays.map((d) => d.short))} already {sameDays.length === 1 ? 'has' : 'have'} these hours — nothing to copy there</p>
          )}
          {targets.map((t) => {
            const isSame = same(t.key);
            const on = isSame || picked.includes(t.key);
            return (
              <button key={t.key} type="button" className="opt" role="checkbox" aria-checked={on} disabled={isSame} onClick={() => toggle(t.key)}>
                <span className={`cb ${isSame ? 'locked' : on ? 'on' : ''}`}>{on && <Check size={12} weight="bold" />}</span>
                <span className="n">{t.label}</span>
                {isSame && <span className="tag">Same hours</span>}
                {!isSame && !week[t.key].on && <span className="tag">Turns it on</span>}
              </button>
            );
          })}
          <p className="foot">Replaces the hours on the days you pick.</p>
          <div className="acts">
            <button type="button" className="btn btn-sm btn-light" onClick={() => onOpen(false)}>Cancel</button>
            <button type="button" className="btn btn-sm btn-dark" disabled={!n} onClick={() => onApply(picked)}>{n ? cta : 'Pick days'}</button>
          </div>
        </div>
      )}
    </div>
  );
}

const listDays = (arr) => (arr.length <= 1 ? arr.join('') : `${arr.slice(0, -1).join(', ')} and ${arr[arr.length - 1]}`);

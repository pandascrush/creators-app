import { Check, Wallet } from '@phosphor-icons/react';
import { useState } from 'react';
import Modal from '../../components/Modal.jsx';
import { inr } from '../../state/time.js';

const REASONS = ['I’m not available then', 'Not something I offer', 'Fully booked this week', 'Other'];
const MAX = 300;

// C36 — Calls: Decline · Fan (Modal)
export default function DeclineModal({ r, onClose, onConfirm }) {
  const [reason, setReason] = useState(REASONS[0]);
  const [msg, setMsg] = useState('');
  const [sendLink, setSendLink] = useState(true);

  return (
    <Modal onClose={onClose} width={560} labelledBy="dm-title">
      <div className="dm">
        <div className="dm-head">
          <div className="v">
            <h2 id="dm-title">Decline {r.first}’s request?</h2>
            <p>{r.date} · {r.start} · {r.type} · {r.duration} min · {r.price > 0 ? inr(r.price) : '₹0'}</p>
          </div>
          <button type="button" className="x-btn" onClick={onClose} aria-label="Close" style={{ fontSize: 15 }}>✕</button>
        </div>

        <div className="dm-reasons">
          <p className="dm-label" id="reason-l">Reason</p>
          <div className="dm-chips" role="radiogroup" aria-labelledby="reason-l">
            {REASONS.map((x) => (
              <button key={x} type="button" role="radio" aria-checked={reason === x} className={`dm-chip ${reason === x ? 'on' : ''}`} onClick={() => setReason(x)}>{x}</button>
            ))}
          </div>
        </div>

        <div className="dm-field">
          <label className="dm-label" htmlFor="dm-msg">Message for {r.first}<span>(optional)</span></label>
          <p className="dm-help">{r.first} will see this. A short note on why helps.</p>
          <div className="dm-area">
            <textarea id="dm-msg" rows={2} maxLength={MAX} value={msg} onChange={(e) => setMsg(e.target.value)}
              placeholder={`e.g. “So sorry ${r.first}, I’m travelling that day — would love to chat another time!”`} />
            <span className="cnt">{msg.length} / {MAX}</span>
          </div>
        </div>

        <button type="button" className="dm-check" role="checkbox" aria-checked={sendLink} onClick={() => setSendLink((v) => !v)}>
          <span className={`cb ${sendLink ? 'on' : ''}`}>{sendLink && <Check size={12} weight="bold" />}</span>
          <span>
            <b>Send my booking link so {r.first} can pick another time</b>
            <span className="s">They’ll see your open times for the next 30 days.</span>
          </span>
        </button>

        <p className="dm-info"><Wallet size={14} /> {r.price > 0 ? `${r.first} gets ${r.first === 'Priya' ? 'her' : 'their'} ${inr(r.price)} back automatically.` : `${r.first} is notified; nothing to refund.`} The slot opens up for others.</p>

        <div className="dm-foot">
          <button type="button" className="btn btn-md btn-light" onClick={onClose}>Cancel</button>
          <button type="button" className="btn btn-md btn-danger" onClick={onConfirm}>Decline request</button>
        </div>
      </div>
    </Modal>
  );
}

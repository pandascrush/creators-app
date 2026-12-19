import { Calendar, Clock, Phone, VideoCamera, Wallet } from '@phosphor-icons/react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { inr } from '../../state/time.js';

// C23 — View details · Fan request (Side panel)
export default function RequestPanel({ r, onClose, onAccept, onDecline }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [onClose]);

  return createPortal(
    <>
      <div className="panel-scrim" onClick={onClose} aria-hidden="true" />
      <aside className="panel" role="dialog" aria-modal="true" aria-labelledby="panel-name">
        <div className="panel-head">
          <span className="av52">{r.name[0]}</span>
          <div className="v">
            <h2 id="panel-name">{r.name}</h2>
            <p className="h">{r.handle} · {r.since}</p>
            <div className="chips">
              <span className="chip chip-tint">{r.note}</span>
              <span className="chip chip-warn"><Clock size={11} /> Respond in {r.respondIn}</span>
            </div>
          </div>
          <button type="button" className="x-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="hr" />

        <div className="dlist">
          <div className="drow">
            <span className="ic">{r.type === 'Video' ? <VideoCamera size={15} /> : <Phone size={15} />}</span>
            <div className="v"><span className="k">Call</span><b>{r.type} call · {r.duration} min</b></div>
          </div>
          <div className="drow">
            <span className="ic"><Calendar size={15} /></span>
            <div className="v">
              <span className="k">When</span>
              <b>{r.date} · {r.time} IST</b>
              {r.conflict && <span className="s">1 other request for this time — the first one you accept gets the slot</span>}
            </div>
          </div>
          <div className="drow">
            <span className="ic"><Wallet size={15} /></span>
            <div className="v">
              <span className="k">Payment</span>
              <b>{r.price > 0 ? `${inr(r.price)} paid` : '₹0 · Barter / no payment'}</b>
              <span className="s">{r.price > 0 ? `Held safely until you accept. Refunded to ${r.first} automatically if you decline.` : `Nothing to refund. ${r.first} is notified if you decline.`}</span>
            </div>
          </div>
        </div>

        <div className="msg-box">
          <span className="k">Message from {r.first}</span>
          <p>{r.message}</p>
        </div>

        <div className="panel-foot">
          <button type="button" className="btn btn-md btn-danger-outline" onClick={onDecline}>Decline</button>
          <button type="button" className="btn btn-md btn-dark" onClick={onAccept}>Accept</button>
        </div>
      </aside>
    </>,
    document.body,
  );
}

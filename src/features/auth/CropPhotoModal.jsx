import { Image as ImageIcon, Warning } from '@phosphor-icons/react';
import { useLayoutEffect, useRef, useState } from 'react';
import Modal from '../../components/Modal.jsx';

const RING = 280 / 376; // ring size relative to the crop box (Figma: 280 in 376)

// 3f — Crop Photo (After Upload) / Crop Photo (Upload Failed)
export default function CropPhotoModal({ src, failed, onCancel, onRetry, onSave, onFail }) {
  const boxRef = useRef(null);
  const imgRef = useRef(null);
  const [nat, setNat] = useState(null); // natural size
  const [box, setBox] = useState(376);
  const [zoom, setZoom] = useState(1);
  const [off, setOff] = useState({ x: 0, y: 0 });
  const drag = useRef(null);

  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(() => setBox(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const ring = box * RING;
  const scale = nat ? (ring / Math.min(nat.w, nat.h)) * zoom : 1;
  const clamp = (o, s = scale) => {
    if (!nat) return o;
    const mx = Math.max(0, (nat.w * s - ring) / 2);
    const my = Math.max(0, (nat.h * s - ring) / 2);
    return { x: Math.min(mx, Math.max(-mx, o.x)), y: Math.min(my, Math.max(-my, o.y)) };
  };

  const pos = clamp(off); // keep the ring covered when zoom / size change

  const down = (e) => { if (!nat) return; drag.current = { x: e.clientX, y: e.clientY, o: pos }; e.currentTarget.setPointerCapture(e.pointerId); };
  const move = (e) => {
    if (!drag.current) return;
    const d = drag.current;
    setOff(clamp({ x: d.o.x + (e.clientX - d.x), y: d.o.y + (e.clientY - d.y) }));
  };
  const up = () => { drag.current = null; };

  const save = () => {
    if (!nat) return;
    const out = 400;
    const c = document.createElement('canvas');
    c.width = out; c.height = out;
    const ctx = c.getContext('2d');
    const srcSize = ring / scale;
    const sx = nat.w / 2 - pos.x / scale - srcSize / 2;
    const sy = nat.h / 2 - pos.y / scale - srcSize / 2;
    ctx.drawImage(imgRef.current, sx, sy, srcSize, srcSize, 0, 0, out, out);
    onSave(c.toDataURL('image/jpeg', 0.9));
  };

  return (
    <Modal onClose={onCancel} width={440} className="crop-card" light labelledBy="crop-title">
      <h2 id="crop-title">{failed ? 'Upload failed' : 'Crop your photo'}</h2>
      <p className="sub">{failed ? 'Check your connection and try again.' : 'For best results, use a PNG or JPG image at least 300 × 300px.'}</p>

      <div
        className="crop-box"
        ref={boxRef}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onWheel={(e) => !failed && setZoom((z) => Math.min(3, Math.max(1, z - e.deltaY * 0.002)))}
      >
        {failed ? (
          <div className="crop-fail">
            <span className="ring"><Warning size={28} /></span>
            <p>Upload failed</p>
          </div>
        ) : (
          <>
            <img
              ref={imgRef}
              src={src}
              alt="Photo to crop"
              draggable={false}
              onLoad={(e) => setNat({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })}
              onError={onFail}
              style={nat ? {
                width: nat.w * scale, height: nat.h * scale,
                transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`,
              } : { opacity: 0 }}
            />
            <span className="crop-ring" />
          </>
        )}
      </div>

      <div className="zoom">
        <ImageIcon size={16} />
        <input type="range" min="1" max="3" step="0.01" value={zoom} disabled={failed} aria-label="Zoom"
          onChange={(e) => setZoom(Number(e.target.value))} />
        <ImageIcon size={20} />
      </div>

      <div className="crop-actions">
        <button type="button" className="ghost" onClick={onCancel}>Cancel</button>
        {failed
          ? <button type="button" className="a-btn" onClick={onRetry}>Try Again</button>
          : <button type="button" className="a-btn" onClick={save} disabled={!nat}>Save Photo</button>}
      </div>
    </Modal>
  );
}

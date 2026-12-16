import { useEffect } from 'react';

// Calls `handler` when a pointerdown / Escape happens outside `ref`.
export default function useOutside(ref, handler, active = true) {
  useEffect(() => {
    if (!active) return undefined;
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) handler(e); };
    const onKey = (e) => { if (e.key === 'Escape') handler(e); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [ref, handler, active]);
}

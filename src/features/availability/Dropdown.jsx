import { CaretDown, Check } from '@phosphor-icons/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import useOutside from '../../components/useOutside.js';

/**
 * Small listbox dropdown used for timezone, booking rules and time pickers.
 * options: [{ value, label, disabled?, tag? }]
 */
export default function Dropdown({ value, options, onChange, variant = '', icon, align, footer, label, open: ctrlOpen, onOpenChange }) {
  const [inner, setInner] = useState(false);
  const open = ctrlOpen ?? inner;
  const setOpen = (v) => (onOpenChange ? onOpenChange(v) : setInner(v));
  const ref = useRef(null);
  const listRef = useRef(null);
  const close = useCallback(() => (onOpenChange ? onOpenChange(false) : setInner(false)), [onOpenChange]);
  useOutside(ref, close, open);

  useEffect(() => {
    if (open) listRef.current?.querySelector('.sel')?.scrollIntoView({ block: 'center' });
  }, [open]);

  const current = options.find((o) => o.value === value);
  return (
    <div className="dd" ref={ref}>
      <button type="button" className={`dd-trigger ${variant}`} aria-haspopup="listbox" aria-expanded={open} aria-label={label} onClick={() => setOpen(!open)}>
        {icon}
        {current?.label ?? value}
        {variant !== 'time' && <CaretDown size={variant === 'rule' ? 11 : 12} />}
      </button>
      {open && (
        <div className={`dd-list ${align === 'right' ? 'right' : ''}`} role="listbox" ref={listRef}>
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              role="option"
              aria-selected={o.value === value}
              disabled={o.disabled}
              className={`dd-opt ${o.value === value ? 'sel' : ''}`}
              onClick={() => { onChange(o.value); setOpen(false); }}
            >
              <span>{o.label}</span>
              {o.value === value ? <Check size={12} /> : o.tag ? <span className="tag">{o.tag}</span> : null}
            </button>
          ))}
          {footer && <p className="dd-foot">{footer}</p>}
        </div>
      )}
    </div>
  );
}

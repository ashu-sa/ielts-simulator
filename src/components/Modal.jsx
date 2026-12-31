import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { pushBackHandler } from '../lib/backHandlers.js';

export default function Modal({ open, title, children, onClose, footer, size = 'md' }) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKey);
    // Android back closes the dialog instead of leaving the page/exam.
    const removeBackHandler = pushBackHandler(() => closeRef.current?.());
    return () => {
      document.removeEventListener('keydown', onKey);
      removeBackHandler();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
      <div className={`modal-card modal-${size}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-head">
          <h3>{title}</h3>
          {onClose && <button type="button" className="icon-btn" onClick={onClose} aria-label="Close dialog"><X size={18} /></button>}
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  );
}
